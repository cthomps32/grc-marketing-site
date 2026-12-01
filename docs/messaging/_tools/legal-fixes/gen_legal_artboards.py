"""Render the legal page copy files as canvas artboards (W-0150).

Usage: python gen_legal_artboards.py ARTBOARD_DIR PAGES_DIR
Uses ARTBOARD_DIR/Contact.dc.html as the template (same header, footer, and phone CSS), keeps the copy file's
sections as heading-left rows, drops [LAUNCH CHECK] and [CONFIRM] tags, and shows [TBD x] as [x], as on other artboards.
"""
import re, html, sys
ART, PAGES = sys.argv[1], sys.argv[2]
TPL=open(f'{ART}/Contact.dc.html',encoding='utf-8').read()
LINKS={'/subprocessors':'Subprocessors.dc.html','/trust':'TrustCenter.dc.html','/starter-pack/terms':'StarterPackTerms.dc.html',
       '/privacy':'Privacy.dc.html','/terms':'Terms.dc.html','/accessibility':'Accessibility.dc.html'}
H2='margin:0;font-size:40px;line-height:1.1;font-weight:500;letter-spacing:-0.035em;color:#541740'
P='margin:0;font-size:17px;line-height:1.6;color:#3d2433'
def canvas_text(s):
    s=re.sub(r'\s*\[(LAUNCH CHECK|CONFIRM)[^\]]*\]','',s)
    s=re.sub(r'\[TBD ([^\]]*)\]',r'[\1]',s); s=s.replace('[TBD]','[to supply]')
    s=s.replace('[TBD: ','[')
    s=re.sub(r'\[TBD, ([^\]]*)\]',r'[\1]',s)
    return s
def inline(s):
    s=canvas_text(s)
    links=[]
    def lk(m):
        links.append((m.group(1),m.group(2))); return f'\x00{len(links)-1}\x00'
    s=re.sub(r'\[([^\]]+)\]\(([^)]+)\)',lk,s)
    s=html.escape(s,quote=False)
    s=re.sub(r'\*\*(.+?)\*\*',r'<strong style="font-weight:600">\1</strong>',s)
    def back(m):
        t,u=links[int(m.group(1))]; return f'<a href="{LINKS.get(u,u)}">{html.escape(t)}</a>'
    return re.sub(r'\x00(\d+)\x00',back,s)
def table(rows):
    cells=[[c.strip() for c in r.strip().strip('|').split('|')] for r in rows if not re.match(r'^\|[\s|:-]+\|$',r.strip())]
    h=cells[0]; body=cells[1:]
    th=''.join(f'<th style="text-align:left;padding:10px 12px;border-bottom:2px solid #541740;font-size:14px;font-weight:600;color:#541740">{inline(c)}</th>' for c in h)
    tr=''.join('<tr>'+''.join(f'<td style="padding:12px;border-bottom:1px solid #d9c2bf;font-size:15px;line-height:1.5;vertical-align:top">{inline(c)}</td>' for c in r)+'</tr>' for r in body)
    return f'<div style="overflow-x:auto;background:#fff;border:1px solid #d9c2bf;border-radius:8px"><table style="width:100%;border-collapse:collapse;min-width:560px"><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>'
def blocks(lines):
    out=[];i=0
    while i<len(lines):
        l=lines[i]
        if not l.strip(): i+=1; continue
        if l.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].startswith('|'): rows.append(lines[i]); i+=1
            out.append(table(rows)); continue
        if l.startswith('- '):
            items=[]
            while i<len(lines) and lines[i].startswith('- '): items.append(lines[i][2:]); i+=1
            out.append('<ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:10px">'+''.join(f'<li style="font-size:17px;line-height:1.6;color:#3d2433">{inline(x)}</li>' for x in items)+'</ul>'); continue
        out.append(f'<p style="{P}">{inline(l)}</p>'); i+=1
    return ''.join(out)
def build(md, title, name):
    md=re.sub(r'```.*?```','',md,flags=re.S)
    parts=re.split(r'^## ',md,flags=re.M)
    secs={}; order=[]
    for p in parts[1:]:
        head,_,body=p.partition('\n'); secs[head.strip()]=body; order.append(head.strip())
    hero=secs['Hero'].strip().split('\n')
    h1=[l[2:] for l in hero if l.startswith('# ')][0]
    hp=[l for l in hero if l.strip() and not l.startswith('# ')]
    hero_html=('<section style="background:linear-gradient(180deg,#1a0820 0%,#2b1033 60%,#541740 100%);color:#fbf1ee">\n'
      '<div style="max-width:1200px;margin:0 auto;padding:96px 32px 80px;display:flex;flex-direction:column;gap:20px;align-items:flex-start">\n'
      f'<h1 style="margin:0;font-size:56px;line-height:1.06;font-weight:500;letter-spacing:-0.04em;max-width:880px">{inline(h1)}</h1>\n'
      + ''.join(f'<p style="margin:0;font-size:19px;line-height:1.5;color:#c4abbb;max-width:660px">{inline(x)}</p>' for x in hp)
      +'\n</div>\n</section>\n')
    rows=[]
    for h in order:
        if h in ('Meta','Hero'): continue
        rows.append(f'<div style="display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:64px;align-items:start;border-top:1px solid #d9c2bf;padding-top:32px"><h2 style="{H2}">{inline(h)}</h2><div style="display:flex;flex-direction:column;gap:16px">{blocks(secs[h].strip().split(chr(10)))}</div></div>')
    body=('<section>\n<div style="max-width:1200px;margin:0 auto;padding:96px 32px;display:flex;flex-direction:column;gap:48px">\n'
          +'\n'.join(rows)+'\n</div>\n</section>\n')
    i=TPL.find('</header>')+len('</header>\n'); j=TPL.find('<footer')
    t=TPL[:i]+hero_html+body+TPL[j:]
    t=t.replace('<title>Countersign contact page</title>',f'<title>Countersign {title.lower()} page</title>',1)
    words=len(re.sub('<[^>]+>',' ',hero_html+body).split()); tables=body.count('<tr>')
    h=900+ len(rows)*150 + words*1.6 + tables*40
    h=int(round(h/100.0)*100)
    t=t.replace('"height":1500}',f'"height":{h}}}',1)
    return t,h
import json
out={}
for md,title,name in [('privacy.md','Privacy Policy','Privacy'),('terms.md','Terms of Use','Terms'),('subprocessors.md','Subprocessors','Subprocessors'),('accessibility.md','Accessibility','Accessibility'),('starter-pack-terms.md','Free Access Risk Check Terms','StarterPackTerms')]:
    t,h=build(open(f'{PAGES}/'+md,encoding='utf-8').read(),title,name)
    open(f'{ART}/{name}.dc.html','w',encoding='utf-8').write(t); out[name]=(title,h)
print(json.dumps(out))
