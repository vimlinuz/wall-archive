#!/usr/bin/env bash

set -euo pipefail

GREEN="\033[0;32m"
RESET="\033[0m"

command -v identify >/dev/null || {
    echo "ImageMagick identify is required to read wallpaper dimensions." >&2
    exit 1
}

tmp_file=$(mktemp)
trap 'rm -f "$tmp_file"' EXIT
printf '{"files":[' > "$tmp_file"
first=true
for path in wallpapers/*; do
    [[ -f "$path" ]] || continue
    dimensions=$(identify -ping -format '%w %h' "$path"[0])
    read -r width height <<< "$dimensions"
    if [[ "$first" != true ]]; then
        printf ',' >> "$tmp_file"
    fi
    first=false
    jq -cn --arg path "$path" --argjson width "$width" --argjson height "$height" \
        '{path:$path,width:$width,height:$height}' >> "$tmp_file"
done
printf ']}\n' >> "$tmp_file"
mv "$tmp_file" ./docs/generated.json
trap - EXIT


echo -e "${GREEN} Generated wallpaper metadata in ./docs/generated.json. ${RESET}"
