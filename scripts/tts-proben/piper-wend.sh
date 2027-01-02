#!/usr/bin/env bash
# Wendungen-Stimmenprobe mit Piper (02.01.2027). Aufruf: piper-wend.sh <wendungen.json> <wav-ordner>
set -uo pipefail
saetze="$1"; aus="$2"; mkdir -p "$aus" stimmen
HF=https://huggingface.co/rhasspy/piper-voices/resolve/main
V=(
 "es|es/es_MX/claude/high/es_MX-claude-high|P-mx-claude"
 "es|es/es_MX/ald/medium/es_MX-ald-medium|P-mx-ald"
 "es|es/es_ES/sharvard/medium/es_ES-sharvard-medium|P-es-sharvard"
 "en|en/en_US/lessac/high/en_US-lessac-high|P-us-lessac"
 "en|en/en_US/amy/medium/en_US-amy-medium|P-us-amy"
 "en|en/en_US/ryan/high/en_US-ryan-high|P-us-ryan"
 "en|en/en_GB/alba/medium/en_GB-alba-medium|P-gb-alba"
 "el|el/el_GR/rapunzelina/low/el_GR-rapunzelina-low|P-gr-rapunzelina"
)
for z in "${V[@]}"; do
  IFS='|' read -r sp p kurz <<< "$z"; n=$(basename "$p")
  [ -f "stimmen/$n.onnx" ] || { curl -sSL "$HF/$p.onnx" -o "stimmen/$n.onnx"; curl -sSL "$HF/$p.onnx.json" -o "stimmen/$n.onnx.json"; }
  for k in 1 2 3; do
    t=$(jq -r ".${sp}[$((k-1))]" "$saetze")
    echo "$t" | piper -m "stimmen/$n.onnx" --length-scale 1.25 -f "$aus/$sp-$k-n-$kurz.wav" && echo "$sp $k n $kurz"
    echo "$t" | piper -m "stimmen/$n.onnx" --length-scale 1.6 -f "$aus/$sp-$k-l-$kurz.wav" && echo "$sp $k l $kurz"
  done
done
