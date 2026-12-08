#!/usr/bin/env python3
"""Test a static Arabic site in a real browser.
Usage: check_site.py SITE_FOLDER [--json OUT]   Exit 0 = all pass, 1 = a check failed, 2 = could not test.
Site rules it relies on: index.html; booking form opens WhatsApp with window.open(url)."""
import functools, html, http.server, json, re, shutil, subprocess, sys, tempfile, threading
from pathlib import Path

LABELS = {"mobile": "شكله على الموبايل", "desktop": "شكله على الكمبيوتر", "whatsapp": "زرار الواتساب", "form": "فورم الحجز",
          "links": "كل اللينكات", "google": "الظهور في Google", "share": "شكل اللينك لما يتبعت", "speed": "سرعة الصور",
          "contrast": "الألوان مقروءة", "touch": "الزراير سهلة اللمس"}
HARNESS = r"""<!doctype html><meta charset=utf-8><body><pre id=r>WAIT</pre><script>
const R={},sleep=m=>new Promise(r=>setTimeout(r,m));
const open_=w=>new Promise(r=>{const f=document.createElement('iframe');f.style.cssText=`width:${w}px;height:900px;border:0`;f.onload=()=>r(f);f.src='/index.html';document.body.append(f)});
const lum=c=>{const a=c.map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]};
const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
(async()=>{try{
 const m=await open_(390),k=await open_(1280);await sleep(1500);const d=m.contentDocument,w=m.contentWindow;
 const wide=f=>{const e=f.contentDocument.documentElement;return e.scrollWidth>e.clientWidth+1?[`page is ${e.scrollWidth}px wide in a ${e.clientWidth}px screen`]:[]};
 R.mobile=wide(m);R.desktop=wide(k);
 for(const f of [m,k])for(const i of f.contentDocument.images){i.loading='eager'}
 await sleep(500);
 const h=d.documentElement;if(h.dir!=='rtl'||!h.lang.startsWith('ar'))R.mobile.push('html needs lang=ar dir=rtl');
 if(!d.querySelector('meta[name=viewport]'))R.mobile.push('no viewport meta');
 const as=[...d.querySelectorAll('a')];const wa=as.filter(a=>a.hostname==='wa.me');
 R.whatsapp=wa.length?wa.filter(a=>!/^\/[1-9]\d{9,14}$/.test(a.pathname)).map(a=>'bad number '+a.pathname):['no WhatsApp link'];
 R.form=[];const fm=d.querySelector('form');
 if(!fm)R.form.push('no booking form');else{let got='';w.open=u=>{got=u;return null};const T='تجربة';
  for(const i of fm.querySelectorAll('input:not([type=hidden])'))if(i.type==='tel')i.value='01000000000';else if(i.type==='date')i.value='2030-01-05';else if(!['checkbox','radio','submit'].includes(i.type))i.value=T;
  for(const s of fm.querySelectorAll('select'))if(!s.options.length)R.form.push('empty list '+s.name);
  fm.requestSubmit();await sleep(400);
  if(!/^https:\/\/wa\.me\/\d+\?text=/.test(got))R.form.push('submit did not open WhatsApp');
  else{const t=decodeURIComponent(got);if(!t.includes(T))R.form.push('the name is not in the message');for(const s of fm.querySelectorAll('select'))if(s.value&&!t.includes(s.value))R.form.push('choice missing from message: '+s.name)}}
 R.links=[];for(const a of as){const r=a.getAttribute('href');if(!r||r==='#')R.links.push('empty link: '+a.textContent.trim());
  else if(r[0]==='#'){if(!d.getElementById(decodeURIComponent(r.slice(1))))R.links.push('missing '+r)}
  else if(a.origin===location.origin){const x=await fetch(a.href);if(!x.ok)R.links.push('broken '+r)}}
 for(const i of d.images)if(!i.naturalWidth)R.links.push('broken image '+i.getAttribute('src'));
 const meta=q=>(d.querySelector(q)||{}).content||'';R.google=[];
 if(!d.title.trim())R.google.push('no title');if(!meta('meta[name=description]'))R.google.push('no description');
 if(d.querySelectorAll('h1').length!==1)R.google.push('need one h1');
 const ld=d.querySelector('script[type="application/ld+json"]');try{const j=JSON.parse(ld.textContent);if(!j['@type']||!j.name)throw 0}catch{R.google.push('no business data (JSON-LD)')}
 for(const i of d.images)if(!i.hasAttribute('alt'))R.google.push('image has no alt text');
 R.share=['title','description','image'].filter(x=>!meta(`meta[property="og:${x}"]`)).map(x=>'no og:'+x);
 R.contrast=[];const seen=new Set;const tw=d.createTreeWalker(d.body,4);
 while(tw.nextNode()){const n=tw.currentNode,e=n.parentElement;if(!n.textContent.trim()||seen.has(e)||['SCRIPT','STYLE'].includes(e.tagName))continue;seen.add(e);const b=e.getBoundingClientRect();if(!b.width)continue;
  let p=e,bg=null;while(p){const s=w.getComputedStyle(p),c=rgb(s.backgroundColor);if(s.backgroundImage!=='none')break;if(c.length===3||c[3]>=.99){bg=c;break}p=p.parentElement}
  if(!p)bg=[255,255,255];if(!bg)continue;const s=w.getComputedStyle(e),a=lum(rgb(s.color).slice(0,3)),c=lum(bg.slice(0,3)),q=(Math.max(a,c)+.05)/(Math.min(a,c)+.05),z=parseFloat(s.fontSize),need=z>=24||(z>=18.7&&+s.fontWeight>=700)?3:4.5;
  if(q<need)R.contrast.push(`${q.toFixed(1)} (need ${need}): ${n.textContent.trim().slice(0,30)}`)}
 R.touch=[...d.querySelectorAll('a,button,input,select')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.height<43.5}).map(e=>`${Math.round(e.getBoundingClientRect().height)}px high: ${(e.textContent||e.name).trim().slice(0,30)}`);
}catch(e){R.error=String(e)}document.getElementById('r').textContent='DONE'+JSON.stringify(R)})();</script>"""


class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/__check":
            b = HARNESS.encode()
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.end_headers(); self.wfile.write(b)
        else:
            super().do_GET()

    def log_message(self, *a):
        pass


def main():
    if len(sys.argv) < 2 or not (Path(sys.argv[1]) / "index.html").is_file():
        print(__doc__); return 2
    root = Path(sys.argv[1]).resolve()
    chrome = next((c for c in ("google-chrome", "chromium", "chromium-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
                               r"C:\Program Files\Google\Chrome\Application\chrome.exe") if shutil.which(c)), None)
    if not chrome:
        print("NOT TESTED: Chrome not found"); return 2
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(root)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as prof:
        out = subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-first-run", f"--user-data-dir={prof}", "--window-size=1400,1000", "--virtual-time-budget=20000",
                              "--dump-dom", f"http://127.0.0.1:{srv.server_port}/__check"], capture_output=True, timeout=90).stdout.decode("utf-8", "replace")
    m = re.search(r'<pre id="r">DONE(.*?)</pre>', out, re.S)
    if not m:
        print("NOT TESTED: the browser test did not finish"); return 2
    r = json.loads(html.unescape(m[1]))
    if "error" in r:
        print("NOT TESTED:", r["error"]); return 2
    files = [f for f in root.rglob("*") if f.is_file()]
    r["speed"] = [f"{f.name} is {f.stat().st_size // 1000} kB (max 300)" for f in files if f.stat().st_size > 300_000]
    total = sum(f.stat().st_size for f in files)
    if total > 2_000_000:
        r["speed"].append(f"site is {total / 1e6:.1f} MB (max 2)")
    bad = 0
    for k, label in LABELS.items():
        p = r[k]; bad += bool(p)
        print(("FAIL " if p else "PASS ") + label, *("\n     - " + x for x in p))
    print(f"{len(LABELS) - bad}/{len(LABELS)}")
    if "--json" in sys.argv:
        Path(sys.argv[sys.argv.index("--json") + 1]).write_text(json.dumps(r, ensure_ascii=False, indent=1))
    return bool(bad)


sys.exit(main())
