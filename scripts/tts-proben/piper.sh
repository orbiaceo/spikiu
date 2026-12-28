#!/usr/bin/env bash
# Nur auf dem Zweig tts/comic-…: statt Piper-Vergleich die Aufnahmen verlustfrei sichern
# und mit Whisper gegenlesen (Text + Wortzeiten), damit falsch gesprochene Takes auffallen.
set -uo pipefail
aus="$2"; ziel="$(dirname "$aus")/audio/proben-supertonic"; mkdir -p "$ziel"
for f in "$aus"/cuento-*.wav; do ffmpeg -loglevel error -y -i "$f" "$ziel/$(basename "${f%.wav}").flac"; done
pip install -q faster-whisper
python - "$aus" "$ziel" <<'PY'
import sys,glob,os,json
from faster_whisper import WhisperModel
m=WhisperModel("small",device="cpu",compute_type="int8");serie={x[0]:x for x in json.load(open("scripts/tts-proben/serie.json"))};o={}
for f in sorted(glob.glob(sys.argv[1]+"/cuento-*.wav")):
    i=os.path.basename(f)[7:-4];s,inf=m.transcribe(f,language=serie[i][1],word_timestamps=True);s=list(s)
    o[i]=dict(soll=serie[i][3],ist=" ".join(x.text.strip() for x in s),lp=round(sum(x.avg_logprob for x in s)/max(1,len(s)),2),w=[[w.word,round(w.start,2),round(w.end,2)] for x in s for w in (x.words or [])])
json.dump(o,open(sys.argv[2]+"/cuento-whisper.json","w"),ensure_ascii=False,indent=1)
PY
