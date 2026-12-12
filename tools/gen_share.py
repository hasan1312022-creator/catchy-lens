#!/usr/bin/env python3
"""يعمل صفحة مشاركة لكل لون منتج (share/<slug>.html) + صورة معاينة 1200x630 (share/img/<slug>.jpg).
واتساب وفيسبوك مبيشغّلوش جافاسكريبت، فالصفحات دي فيها العنوان والصورة والسعر جاهزين في الـ HTML،
والزبونة اللي بتفتح اللينك بتتحوّل لصفحة المنتج الحقيقية فورًا.
متغيّرات: SUPABASE_URL, SUPABASE_KEY, SITE_URL (الاتنين الأولانيين عامّين زي js/config.js)."""
import io, json, os, re, sys, hashlib, html, urllib.request
from PIL import Image, ImageFilter

SB = os.environ['SUPABASE_URL'].rstrip('/')
KEY = os.environ['SUPABASE_KEY']
SITE = os.environ['SITE_URL'].rstrip('/') + '/'
ROOT = os.environ.get('OUT_DIR', '.')
SH = os.path.join(ROOT, 'share'); IMG = os.path.join(SH, 'img')
os.makedirs(IMG, exist_ok=True)
UA = {'User-Agent': 'catchy-lens-share/1.0'}

def get(url, data=None, headers=None):
    h = dict(UA); h.update(headers or {})
    with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=h), timeout=40) as r:
        return r.read()

cat = json.loads(get(SB + '/rest/v1/rpc/store_catalog', b'{}',
                     {'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json'}))
products = cat.get('products') or []
man_path = os.path.join(SH, 'manifest.json')
try: man = json.load(open(man_path, encoding='utf8'))
except Exception: man = {}

def absurl(p):
    if not p: return None
    if re.match(r'^https?://', p): return p
    return SITE + 'assets/' + p.lstrip('/')

def make_card(src_bytes, out):
    im = Image.open(io.BytesIO(src_bytes)).convert('RGB')
    W, H = 1200, 630
    bg = im.copy(); s = max(W / bg.width, H / bg.height)
    bg = bg.resize((int(bg.width * s) + 1, int(bg.height * s) + 1), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H)).filter(ImageFilter.GaussianBlur(28))
    veil = Image.new('RGB', (W, H), (255, 248, 245)); bg = Image.blend(bg, veil, .55)
    fg = im.copy(); fg.thumbnail((W - 80, H - 40), Image.LANCZOS)
    bg.paste(fg, ((W - fg.width) // 2, (H - fg.height) // 2))
    for q in (86, 80, 74, 68, 60, 50):
        buf = io.BytesIO(); bg.save(buf, 'JPEG', quality=q, optimize=True, progressive=True)
        if buf.tell() <= 280_000: break
    open(out, 'wb').write(buf.getvalue())

def esc(s): return html.escape(str(s if s is not None else ''), quote=True)
def money(n):
    try: n = float(n)
    except Exception: return ''
    return str(int(n)) if n == int(n) else ('%.2f' % n)

TPL = """<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="product"><meta property="og:site_name" content="Catchy Lens">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{image}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="product:price:amount" content="{price}"><meta property="product:price:currency" content="EGP">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="{image}">
<meta http-equiv="refresh" content="0;url={target}">
<script>location.replace({target_js});</script>
</head><body style="font-family:sans-serif;text-align:center;padding:40px;background:#fffaf7;color:#381a30">
<p><a href="{target}">افتحي المنتج في Catchy Lens</a></p></body></html>
"""

keep = set(); new_man = {}
for p in products:
    for v in (p.get('variants') or []):
        slug = '%s-%s' % (p.get('slug'), v.get('id'))
        if not re.match(r'^[A-Za-z0-9._-]+$', slug): continue
        imgs = (v.get('images') or p.get('images') or [])
        src = absurl(imgs[0]) if imgs else None
        keep.add(slug)
        out_img = os.path.join(IMG, slug + '.jpg')
        sig = hashlib.sha1((src or 'none').encode()).hexdigest()
        have_img = False
        if src:
            if man.get(slug) == sig and os.path.exists(out_img): have_img = True
            else:
                try: make_card(get(src), out_img); have_img = True
                except Exception as ex: print('image failed', slug, ex, file=sys.stderr)
        if have_img: new_man[slug] = sig
        color = v.get('color') or p.get('name') or ''
        brand = p.get('brand') or ''; pname = p.get('name') or ''
        title = ('%s - %s' % (color, brand) if brand and color and color != brand else (color or pname)) + ' | Catchy Lens'
        price = p.get('price'); old = p.get('oldPrice')
        bits = []
        if old and price and float(old) > float(price):
            bits.append('خصم %d%% - %s ج.م بدل %s' % (round((1 - float(price) / float(old)) * 100), money(price), money(old)))
        elif price: bits.append('%s ج.م' % money(price))
        if v.get('state') == 'out': bits.append('نفد المخزون حاليًا')
        else: bits.append('الدفع عند الاستلام وتوصيل لكل المحافظات')
        desc = (' | '.join(bits))
        url = SITE + 'share/' + slug + '.html'
        target = SITE + 'product.html?slug=' + urllib.request.quote(slug)
        image = (SITE + 'share/img/' + slug + '.jpg') if have_img else SITE + 'assets/img/og-default.jpg'
        open(os.path.join(SH, slug + '.html'), 'w', encoding='utf8').write(TPL.format(
            title=esc(title), desc=esc(desc), url=esc(url), image=esc(image), price=esc(money(price)),
            target=esc(target), target_js=json.dumps(target)))

# امسحي صفحات/صور المنتجات اللي اتشالت
for f in os.listdir(SH):
    if f.endswith('.html') and f[:-5] not in keep: os.remove(os.path.join(SH, f))
for f in os.listdir(IMG):
    if f.endswith('.jpg') and f[:-4] not in keep: os.remove(os.path.join(IMG, f))
json.dump(new_man, open(man_path, 'w', encoding='utf8'), indent=0)
print('share pages:', len(keep))
