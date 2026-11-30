#!/usr/bin/env python3
import collections
import re
import sys
from pathlib import Path

def coverage(source):
    marker = "---functions---"
    if marker not in source:
        raise ValueError("missing TL functions section")
    by_ns = collections.defaultdict(set)
    for line in source.split(marker, 1)[1].splitlines():
        match = re.match(r"^([A-Za-z0-9_.]+)#[0-9a-fA-F]+\b", line.strip())
        if match:
            name = match.group(1)
            by_ns[name.partition(".")[0] if "." in name else "root"].add(name)
    if not by_ns:
        raise ValueError("no RPC declarations found")
    out = ["# RPC coverage (generated; unchecked is not proof of implementation)"]
    for ns in sorted(by_ns):
        out += ["", f"## {ns} ({len(by_ns[ns])})"]
        out.extend(f"- [ ] {name}" for name in sorted(by_ns[ns]))
    return "\n".join(out) + "\n"

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: tl_coverage.py PINNED_SCHEMA")
    try:
        print(coverage(Path(sys.argv[1]).read_text(encoding="utf-8")), end="")
    except (OSError, ValueError) as exc:
        sys.exit(str(exc))
