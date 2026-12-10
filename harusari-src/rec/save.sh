#!/bin/bash
# usage: save.sh /tmp/claude-tool-results/.../file  -> copies to /home/claude/rec/turns/t<N>.txt (N = first <turn n="N"> in the file)
f="$1"
n=$(grep -o -m1 '<turn n=\\\?"[0-9]*' "$f" | grep -o '[0-9]*$' | head -1)
[ -z "$n" ] && { echo "no turn number in $f"; exit 1; }
cp "$f" /home/claude/rec/turns/t$n.txt && echo "saved t$n ($(wc -c < /home/claude/rec/turns/t$n.txt) bytes)"
