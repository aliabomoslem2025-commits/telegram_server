# Opengram source reference

Repository: https://github.com/opengram-server/opengram.git
Pinned main commit: e64a35e9480026ada35c69d3433ec740a45f1ba8
Path: `upstream/opengram` (Git submodule).

The upstream recursive Git tree was not truncated: 7,687 tracked blobs and no nested Git submodules. This is a pinned source checkout, not a copy of all blobs into this repository. Obtain it with:

```sh
git submodule update --init -- upstream/opengram
test "$(git -C upstream/opengram rev-parse HEAD)" = e64a35e9480026ada35c69d3433ec740a45f1ba8
```

The source README identifies .NET 9/C#, MTProto up to Layer 216, MongoDB, Redis, RabbitMQ, MinIO, and a Node.js mediasoup SFU. Claimed features: private/group/channel messaging, secret chats, audio/video calls, bots, stories and administration. None independently tested here. It is not a replacement for the Go core or a Layer 234 codec. Existing OwpenGram submodule and build gates are preserved.

License: upstream repository metadata reports no recognized license, and the complete tracked tree contains no LICENSE/COPYING/NOTICE file. README acknowledges MyTelegram origin and its license; MyTelegram repository declares Apache-2.0, but this does not establish rights over all new Opengram changes. Retain a source reference until licensing is clarified; do not republish, modify/distribute or integrate upstream code on that assumption. No upstream script, container or application executed. Before execution or integration, complete security/license review and audit external dependencies and credentials.
