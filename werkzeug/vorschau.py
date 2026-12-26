# Malt die Motive eines Tages aus bilder.json: python3 werkzeug/vorschau.py 2026-12-26 /tmp/vorschau.png
import asyncio,glob,json,os,re,sys
from playwright.async_api import async_playwright
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ids=re.findall(r"\bid:'([a-z0-9-]+)'",open(f'{W}/motive/{sys.argv[1]}.js').read())
bilder=[b for b in json.load(open(f'{W}/bilder.json'))['bilder'] if b['id'] in ids]
JS='''bs=>{document.body.style='margin:0;display:grid;grid-template-columns:repeat(4,480px);gap:8px';for(const b of bs){const w=b.w||900,h=b.h||1200,c=document.createElement('canvas');c.width=960;c.height=960*h/w;c.style.width='480px';const g=c.getContext('2d');g.scale(960/w,960/w);
const f=o=>{for(const q of o){g.fillStyle=g.strokeStyle=b.pal[q[1]]||'#000';if(q[0]==='p')g.fill(new Path2D(q[2]));else if(q[0]==='l'){g.lineWidth=q[3];g.lineCap=g.lineJoin='round';g.stroke(new Path2D(q[2]))}else if(q[0]==='e'){g.beginPath();g.ellipse(q[2],q[3],q[4],q[5],q[6]*Math.PI/180,0,7);g.fill()}else{g.save();if(q[0]==='at'){g.translate(q[1],q[2]);g.rotate(q[3]*Math.PI/180);g.scale(q[4],q[5]);f(q[6])}else{g.clip(new Path2D(q[1]));f(q[2])}g.restore()}}};f(b.ops);document.body.append(c)}}'''
async def main():
    async with async_playwright() as p:
        b=None
        for exe in [None,'/usr/bin/google-chrome',*glob.glob('/opt/pw-browsers/chromium*/chrome-linux*/chrome')]:
            try:b=await p.chromium.launch(executable_path=exe,args=['--no-sandbox']);break
            except Exception:pass
        pg=await b.new_page(viewport={'width':1944,'height':900});await pg.evaluate(JS,bilder);await pg.screenshot(path=sys.argv[2],full_page=True);await b.close()
asyncio.run(main());print(len(bilder),'Motive gemalt')
