import asyncio, edge_tts, hashlib, json, os, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'dist' / 'audio' / 'tts'
TEXTS = json.loads((Path(__file__).resolve().parent / 'tts_texts.json').read_text(encoding='utf-8'))
VOICES = {'f': 'zh-CN-XiaoxiaoNeural', 'm': 'zh-CN-YunxiNeural'}
RATE = '-5%'
CONCURRENCY = 28

def h(text):
    v = 0x811c9dc5
    for b in text.encode('utf-8'):
        v = ((v ^ b) * 0x01000193) & 0xffffffff
    return f'{v:08x}'

async def one(sem, text, gender, retries=3):
    key = h(text)
    dest = OUT / gender / f'{key}.mp3'
    if dest.exists() and dest.stat().st_size > 500:
        return key, True
    for attempt in range(retries):
        try:
            await edge_tts.Communicate(text, VOICES[gender], rate=RATE).save(str(dest))
            if dest.exists() and dest.stat().st_size > 500:
                return key, True
        except Exception as e:
            if attempt == retries - 1:
                print(f'FAIL {gender} {key} {text}: {e}', flush=True)
            await asyncio.sleep(0.6 * (attempt + 1))
    return key, False

async def main():
    t0 = time.time()
    sem = asyncio.Semaphore(CONCURRENCY)
    jobs = [(item['text'], g) for item in TEXTS for g in ('f', 'm')]
    ok = {'f': [], 'm': []}
    failed = 0

    async def runner(text, gender):
        nonlocal failed
        async with sem:
            key, success = await one(sem, text, gender)
            if success:
                ok[gender].append(key)
            else:
                failed += 1

    # 分批输出进度
    for i in range(0, len(jobs), 120):
        batch = jobs[i:i+120]
        await asyncio.gather(*(runner(t, g) for t, g in batch))
        print(f'progress {min(i+120,len(jobs))}/{len(jobs)}  elapsed {time.time()-t0:.1f}s  failed {failed}', flush=True)

    for g in ('f', 'm'):
        ok[g].sort()
    idx = '/* Auto-generated neural TTS index (offline) */\nwindow.TownTtsFiles=' + json.dumps(ok, separators=(',', ':')) + ';\n'
    (OUT / 'index.js').write_text(idx, encoding='utf-8')
    size = sum(p.stat().st_size for p in OUT.rglob('*.mp3'))
    print(f'DONE files={len(ok["f"])+len(ok["m"])} failed={failed} size={size/1048576:.2f}MB elapsed={time.time()-t0:.1f}s', flush=True)

asyncio.run(main())
