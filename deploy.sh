#!/bin/bash
set -euo pipefail
PW=$(cat /home/sandbox/.vault/surge-408223/password)
EMAIL=mooooooha682@gmail.com
TOK=$(curl -s -X POST -u "$EMAIL:$PW" https://surge.surge.sh/token | jq -r '.token // empty')
if [ -z "$TOK" ]; then echo "AUTH FAILED"; exit 2; fi
umask 077
printf 'machine surge.surge.sh\n  login %s\n  password %s\n' "$EMAIL" "$TOK" > ~/.netrc
chmod 600 ~/.netrc
S=/tmp/surgecli/node_modules/.bin/surge
$S whoami 2>&1 | tail -2
$S /workspace/nv2/dist novera-studio.surge.sh 2>&1 | grep -Ev '^\s*$' | tail -8
