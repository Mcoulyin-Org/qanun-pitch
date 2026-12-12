import subprocess, sys
v, out = sys.argv[1], sys.argv[2]
starts = [float(x) for x in sys.argv[3].split(",")]
args = ['ffmpeg', '-v', 'error', '-y']
filt = ''
for i, s in enumerate(starts):
    args += ['-i', f'{v}/t{i}.wav']
    ms = int(s * 1000)
    filt += f'[{i}]adelay={ms}|{ms}[d{i}];'
filt += ''.join(f'[d{i}]' for i in range(7)) + 'amix=inputs=7:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,apad=whole_dur=26,atrim=0:26'
subprocess.run(args + ['-filter_complex', filt, '-ar', '48000', '-ac', '1', out], check=True)
