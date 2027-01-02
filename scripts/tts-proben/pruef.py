import json,sys,subprocess,numpy as np,torch
from faster_whisper import WhisperModel
from transformers import Wav2Vec2ForCTC,Wav2Vec2Processor
liste,wurzel,aus,teil,von=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5])
import os
V=json.load(open(liste));L=[x for x in V if x['id'].startswith('alt-')][teil::von]+[x for x in V if not x['id'].startswith('alt-') and os.path.exists(wurzel+'/wav/nv-'+x['id']+'.wav')]
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8')
n='facebook/wav2vec2-xlsr-53-espeak-cv-ft';pr=Wav2Vec2Processor.from_pretrained(n);ph=Wav2Vec2ForCTC.from_pretrained(n).eval()
R=[]
for x in L:
    pcm=subprocess.run(['ffmpeg','-loglevel','error','-i',wurzel+'/'+x['f'],'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    a=np.frombuffer(pcm,np.float32)
    s,_=m.transcribe(a,language=x['sp'],beam_size=5,condition_on_previous_text=False)
    s=list(s)
    with torch.no_grad():g=ph(pr(a,sampling_rate=16000,return_tensors='pt').input_values).logits.argmax(-1)
    from phonemizer import phonemize
    soll=phonemize(x['t'],language={'el':'el','en':'en-us','de':'de','es':'es-419'}[x['sp']],backend='espeak',strip=True)
    R.append({**x,'soll':soll,'asr':' '.join(q.text.strip() for q in s),'sicher':(s[0].avg_logprob if s else -9),'laut':pr.batch_decode(g)[0],'zeit':[[c,i] for i,c in enumerate(pr.tokenizer.convert_ids_to_tokens(g[0].tolist())) if c!='<pad>'],'nf':int(g.shape[1]),'sek':len(a)/16000});print(R[-1]['id'],'|',x['t'],'|',R[-1]['asr'],'|',R[-1]['laut'],flush=True)
json.dump(R,open(aus,'w'),ensure_ascii=False,indent=0)
