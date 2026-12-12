import sys, soundfile as sf, numpy as np
from kokoro import KPipeline
voice = sys.argv[1]; speed = float(sys.argv[2]); out = sys.argv[3]
lang = 'b' if voice.startswith('b') else 'a'
pipe = KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M')
lines = [
 "Every day, legal decisions shape businesses... and lives.",
 "But understanding the law isn't always simple.",
 "Information is scattered. Documents are complex.",
 "And finding an answer isn't enough. You need to trust it.",
 "Introducing Kanoon.",
 "Understand. Verify. Create.",
 "The Algerian Legal Workbench. Powered by AI, grounded in the Journal Officiel.",
]
import os; os.makedirs(out, exist_ok=True)
for i, t in enumerate(lines):
    audio = np.concatenate([np.asarray(a) for _, _, a in pipe(t, voice=voice, speed=speed)])
    sf.write(f'{out}/l{i}.wav', audio, 24000)
    print(i, round(len(audio)/24000, 2))
