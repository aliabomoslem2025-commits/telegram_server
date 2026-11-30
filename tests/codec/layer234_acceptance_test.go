package tlprofile_test

import (
	"bytes"
	"encoding/binary"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"testing"

	"github.com/owpengram/owpengram-td/bin"
	"github.com/owpengram/owpengram-td/tg"
	"github.com/owpengram/owpengram-td/tlprofile"
)

// Read constructor IDs from the exact imported schema, never from handwritten constants.
func projectWireID(t *testing.T, layer int, name string) uint32 {
	t.Helper()
	path := filepath.Join("..", "_schema", "layers", fmt.Sprintf("layer-%d.tl", layer))
	raw, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	pattern := regexp.MustCompile("(?m)^" + regexp.QuoteMeta(name) + "#([0-9a-fA-F]{1,8})\\b")
	found := pattern.FindAllSubmatch(raw, -1)
	if len(found) != 1 {
		t.Fatalf("layer %d %s: expected one declaration, got %d", layer, name, len(found))
	}
	id, err := strconv.ParseUint(string(found[0][1]), 16, 32)
	if err != nil {
		t.Fatal(err)
	}
	return uint32(id)
}

func projectRoundTrip(t *testing.T, layer int, name string, value bin.Object) bin.Object {
	t.Helper()
	profile, ok := tlprofile.ResolveProfile(layer)
	if !ok || int(profile) != layer {
		t.Fatalf("exact profile %d unavailable", layer)
	}
	var wire bin.Buffer
	if err := tlprofile.EncodeObject(profile, value, &wire); err != nil {
		t.Fatalf("encode %s at %d: %v", name, layer, err)
	}
	raw := wire.Copy()
	if len(raw) < 4 || binary.LittleEndian.Uint32(raw) != projectWireID(t, layer, name) {
		t.Fatalf("wrong wire constructor for %s at %d", name, layer)
	}
	in := &bin.Buffer{Buf: append([]byte(nil), raw...)}
	got, err := tlprofile.DecodeObject(profile, in, tlprofile.Limits{})
	if err != nil || in.Len() != 0 {
		t.Fatalf("decode %s at %d: %v; remaining=%d", name, layer, err, in.Len())
	}
	var again bin.Buffer
	if err := tlprofile.EncodeObject(profile, got, &again); err != nil || !bytes.Equal(raw, again.Raw()) {
		t.Fatalf("unstable wire round-trip %s at %d: %v", name, layer, err)
	}
	return got
}

func TestProjectLayer234ExactAdmission(t *testing.T) {
	if tg.Layer != 234 || int(tlprofile.ProfileCanonical) != 234 {
		t.Fatalf("canonical layer = %d/%d, want 234", tg.Layer, tlprofile.ProfileCanonical)
	}
	for layer := 225; layer <= 234; layer++ {
		if p, ok := tlprofile.ResolveProfile(layer); !ok || int(p) != layer {
			t.Fatalf("lost exact historical profile %d", layer)
		}
	}
	if _, ok := tlprofile.ResolveProfile(235); ok {
		t.Fatal("unsupported future profile accepted")
	}
}

func TestProjectLayer234CoreWire(t *testing.T) {
	cases := []struct {
		name string
		value bin.Object
	}{
		{"user", &tg.User{ID: 42}},
		{"channel", &tg.Channel{ID: 43, Title: "گروه", Photo: &tg.ChatPhotoEmpty{}, Date: 1}},
		{"messages.dialogs", &tg.MessagesDialogs{}},
		{"messages.dialogsSlice", &tg.MessagesDialogsSlice{Count: 2}},
		{"updates.difference", &tg.UpdatesDifference{State: tg.UpdatesState{Pts: 9, Qts: 2, Date: 1, Seq: 3}}},
		{"updates.differenceSlice", &tg.UpdatesDifferenceSlice{IntermediateState: tg.UpdatesState{Pts: 10, Date: 1}}},
		{"updates.channelDifference", &tg.UpdatesChannelDifference{Final: true, Pts: 11}},
		{"messages.getForumTopics", &tg.MessagesGetForumTopicsRequest{Peer: &tg.InputPeerSelf{}, Limit: 20}},
	}
	for layer := 232; layer <= 234; layer++ {
		for _, tc := range cases {
			t.Run(fmt.Sprintf("%d/%s", layer, tc.name), func(t *testing.T) {
				projectRoundTrip(t, layer, tc.name, tc.value)
			})
		}
	}
}

func TestProjectLayer234TopicPayload(t *testing.T) {
	topics := []tg.ForumTopicClass{&tg.ForumTopicDeleted{ID: 73}}
	d := &tg.MessagesDialogs{}
	d.SetTopics(topics)
	got := projectRoundTrip(t, 234, "messages.dialogs", d).(*tg.MessagesDialogs)
	actual, present := got.GetTopics()
	if !present || len(actual) != 1 {
		t.Fatal("dialog topics lost")
	}
	if topic, ok := actual[0].(*tg.ForumTopicDeleted); !ok || topic.ID != 73 {
		t.Fatalf("dialog topic changed: %#v", actual[0])
	}

	u := &tg.UpdatesDifference{State: tg.UpdatesState{Pts: 19, Date: 1}}
	u.SetTopics(topics)
	diff := projectRoundTrip(t, 234, "updates.difference", u).(*tg.UpdatesDifference)
	actual, present = diff.GetTopics()
	if !present || len(actual) != 1 || diff.State.Pts != 19 {
		t.Fatal("difference topics or PTS lost")
	}
	if topic, ok := actual[0].(*tg.ForumTopicDeleted); !ok || topic.ID != 73 {
		t.Fatalf("difference topic changed: %#v", actual[0])
	}
}
