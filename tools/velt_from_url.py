"""velt_from_url.py: read a live web app, write a Velt theme.

Usage:  python velt_from_url.py https://example.com [more urls...] > themes.json

It opens each page in a headless browser, reads the computed styles of the
real buttons, body and text, and maps them onto Velt's documented
--velt-light-mode-* / --velt-dark-mode-* tokens. No Figma file needed.
"""
import sys, json, time, asyncio, colorsys
from playwright.async_api import async_playwright

PROBE = r"""() => {
  const rgb = s => { const m = s && s.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(',').map(x => parseFloat(x)); if (p.length > 3 && p[3] < 0.9) return null; return p.slice(0,3); };
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 40 && r.height > 18 && r.top < 2400 ? r : null; };
  const out = { buttons: [], links: [], texts: {}, bgs: {} };
  document.querySelectorAll('a,button,[role=button],input[type=submit]').forEach(e => {
    const r = vis(e); if (!r) return; const s = getComputedStyle(e);
    const bg = rgb(s.backgroundColor);
    if (bg) out.buttons.push({ bg, fg: rgb(s.color), area: r.width * r.height, radius: parseFloat(s.borderTopLeftRadius) || 0,
                               h: r.height, label: (e.innerText || e.value || '').trim().slice(0, 40) });
    const c = rgb(s.color); if (c) out.links.push(c);
  });
  document.querySelectorAll('p,li,h1,h2,h3,span').forEach(e => {
    if (!e.innerText || e.innerText.trim().length < 12 || !vis(e)) return;
    const c = rgb(getComputedStyle(e).color); if (c) { const k = c.join(','); out.texts[k] = (out.texts[k] || 0) + e.innerText.length; }
  });
  document.querySelectorAll('body,main,section,header,div').forEach(e => {
    const r = vis(e); if (!r || r.width < 900) return; const c = rgb(getComputedStyle(e).backgroundColor);
    if (c) { const k = c.join(','); out.bgs[k] = (out.bgs[k] || 0) + r.width * Math.min(r.height, 2400); }
  });
  out.any = {};
  document.querySelectorAll('body *').forEach(e => {
    const r = e.getBoundingClientRect(); if (r.width < 4 || r.top > 2400) return; const s = getComputedStyle(e);
    const b = rgb(s.backgroundColor); if (b) { const k = b.join(','); out.any[k] = (out.any[k] || 0) + Math.min(r.width * r.height, 60000); }
    const f = rgb(s.fill) || null; if (f && e.tagName.toLowerCase() === 'path') { const k = f.join(','); out.any[k] = (out.any[k] || 0) + 400; }
    if (e.childElementCount === 0 && e.innerText) { const c = rgb(s.color); if (c) { const k = c.join(','); out.any[k] = (out.any[k] || 0) + 600 * Math.min(e.innerText.length, 40); } }
  });
  const bs = getComputedStyle(document.body);
  out.font = bs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
  const h = document.querySelector('h1'); out.h1 = h ? h.innerText.trim().slice(0, 90) : '';
  out.title = document.title.slice(0, 80);
  return out;
}"""

def hx(c): return '#%02X%02X%02X' % tuple(max(0, min(255, round(v))) for v in c)
def mix(a, b, t): return [a[i] * (1 - t) + b[i] * t for i in range(3)]
def sat(c):
    h, l, s = colorsys.rgb_to_hls(*(v / 255 for v in c)); return s, l
def lum(c):
    f = lambda v: (v / 255) / 12.92 if v / 255 <= 0.03928 else (((v / 255) + 0.055) / 1.055) ** 2.4
    r, g, b = map(f, c); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def contrast(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True); return (la + 0.05) / (lb + 0.05)
def vivid(c):
    s, l = sat(c); return s > 0.35 and 0.18 < l < 0.82

def build(raw):
    # accent = the biggest colourful button on the page; fall back to the most common colourful link text
    btns = [b for b in raw['buttons'] if vivid(b['bg'])]
    btns.sort(key=lambda b: -b['area'])
    if btns:
        acc, src = btns[0]['bg'], 'button "%s"' % btns[0]['label']
        radius = sorted(b['radius'] for b in btns[:6])[len(btns[:6]) // 2]
        radius = min(radius, btns[0]['h'] / 2)
    else:
        cols = [c for c in raw['links'] if vivid(c)]
        anyv = sorted(((k, v) for k, v in raw['any'].items() if vivid([float(x) for x in k.split(',')])), key=lambda kv: -kv[1])
        if cols:
            acc, src = max(cols, key=cols.count), 'link colour'
        elif anyv:
            acc, src = [float(x) for x in anyv[0][0].split(',')], 'most-used brand colour'
        else:
            acc, src = [98, 93, 245], 'none found, Velt default'
        radius = 8
    bgs = sorted(raw['bgs'].items(), key=lambda kv: -kv[1])
    bg = [float(x) for x in bgs[0][0].split(',')] if bgs else [255, 255, 255]
    if lum(bg) < 0.4:  # dark-first site: light mode gets white, dark mode gets theirs
        light_bg, dark_bg = [255, 255, 255], bg
    else:
        light_bg = bg
        darks = [[float(x) for x in k.split(',')] for k, _ in bgs if lum([float(x) for x in k.split(',')]) < 0.05]
        dark_bg = darks[0] if darks else [15, 15, 15]
    txts = sorted(raw['texts'].items(), key=lambda kv: -kv[1])
    tc = [[float(x) for x in k.split(',')] for k, _ in txts]
    text = next((c for c in tc if contrast(c, light_bg) > 7), [10, 10, 10])
    fg = [255, 255, 255] if contrast(acc, [255] * 3) >= contrast(acc, [0] * 3) else [10, 10, 10]
    acc_text = acc if contrast(acc, light_bg) >= 4.5 else mix(acc, [0, 0, 0], 0.3)
    r = round(radius)
    light = {
        'accent': hx(acc), 'accent-hover': hx(mix(acc, [0, 0, 0], 0.15)), 'accent-light': hx(mix(acc, light_bg, 0.92)),
        'accent-text': hx(acc_text), 'accent-foreground': hx(fg),
        'accent-transparent': 'rgba(%d, %d, %d, 0.08)' % tuple(round(v) for v in acc),
        'background-0': hx(light_bg), 'background-1': hx(mix(light_bg, text, 0.02)), 'background-2': hx(mix(light_bg, text, 0.04)),
        'border-4': hx(mix(light_bg, text, 0.08)), 'border-6': hx(mix(light_bg, text, 0.12)),
        'text-0': hx(text), 'text-4': hx(mix(text, light_bg, 0.25)), 'text-8': hx(mix(text, light_bg, 0.5)),
    }
    dtext = [245, 245, 245]
    dark = {
        'accent': hx(acc), 'accent-hover': hx(mix(acc, [255] * 3, 0.15)), 'accent-text': hx(mix(acc, [255] * 3, 0.35)),
        'accent-foreground': hx(fg), 'accent-light': hx(mix(acc, dark_bg, 0.85)),
        'background-0': hx(dark_bg), 'background-1': hx(mix(dark_bg, dtext, 0.05)), 'background-2': hx(mix(dark_bg, dtext, 0.08)),
        'border-4': hx(mix(dark_bg, dtext, 0.14)), 'border-6': hx(mix(dark_bg, dtext, 0.2)),
        'text-0': hx(dtext), 'text-4': hx(mix(dtext, dark_bg, 0.3)), 'text-8': hx(mix(dtext, dark_bg, 0.55)),
    }
    shared = {'border-radius-md': '%dpx' % min(r, 16), 'border-radius-lg': '%dpx' % min(r + 4, 20),
              'default-font-family': '"%s", system-ui, sans-serif' % raw['font']}
    css = ':root {\n' + ''.join('  --velt-light-mode-%s: %s;\n' % kv for kv in light.items()) \
        + ''.join('  --velt-%s: %s;\n' % kv for kv in shared.items()) + '}\n' \
        + ':root[data-velt-theme="dark"] {\n' + ''.join('  --velt-dark-mode-%s: %s;\n' % kv for kv in dark.items()) + '}\n'
    return {'light': light, 'dark': dark, 'shared': shared, 'css': css,
            'evidence': {'accent_from': src, 'font': raw['font'], 'h1': raw['h1'], 'title': raw['title'],
                         'contrast_fg_on_accent': round(contrast(fg, acc), 2), 'contrast_text_on_bg': round(contrast(text, light_bg), 2)}}

async def main(urls):
    res = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for u in urls:
            t0 = time.time(); pg = await b.new_page(viewport={'width': 1440, 'height': 900})
            try:
                await pg.goto(u, wait_until='domcontentloaded', timeout=70000); await pg.wait_for_timeout(3500)
                raw = await pg.evaluate(PROBE)
                shot = u.split('//')[1].split('/')[0].replace('www.', '').split('.')[0]
                await pg.screenshot(path='shots/%s.png' % shot)
                out = build(raw); out['url'] = u; out['shot'] = shot; out['seconds'] = round(time.time() - t0, 1)
                res.append(out)
            except Exception as e:
                res.append({'url': u, 'error': str(e)[:200]})
            await pg.close()
        await b.close()
    print(json.dumps(res, indent=1))

if __name__ == '__main__':
    asyncio.run(main(sys.argv[1:]))
