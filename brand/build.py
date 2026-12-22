# Draws every logo file. macOS only (uses sips): python3 build.py <output folder>
import math, os, struct, subprocess, sys, tempfile

OUT = sys.argv[1]
INK, BLUE, WHITE, BLACK = '#212830', '#407EA7', '#FFFFFF', '#000000'

def n(v):
    s = f'{v:.3f}'.rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s

class Path:
    """Closed outline: commands with absolute points, tagged with the colour role it takes."""
    def __init__(self, role, cmds): self.role, self.cmds = role, cmds
    def placed(self, s, dx, dy):
        out = []
        for c in self.cmds:
            if c[0] in 'ML': out.append((c[0], c[1]*s+dx, c[2]*s+dy))
            elif c[0] == 'A': out.append(('A', c[1]*s, c[2], c[3], c[4]*s+dx, c[5]*s+dy))
            else: out.append(c)
        return Path(self.role, out)
    def svg(self, colours):
        d = ''
        for c in self.cmds:
            if c[0] in 'ML': d += f'{c[0]}{n(c[1])} {n(c[2])}'
            elif c[0] == 'A': d += f'A{n(c[1])} {n(c[1])} 0 {c[2]} {c[3]} {n(c[4])} {n(c[5])}'
            else: d += 'Z'
        return f'<path fill="{colours[self.role]}" fill-rule="evenodd" d="{d}"/>'

class Art:
    """Paths plus the box they fill."""
    def __init__(self, paths, x0, y0, x1, y1): self.paths, self.box = paths, (x0, y0, x1, y1)
    w = property(lambda s: s.box[2]-s.box[0]); h = property(lambda s: s.box[3]-s.box[1])
    def at(self, x, y, h):
        s = h/self.h
        return Art([p.placed(s, x-self.box[0]*s, y-self.box[1]*s) for p in self.paths], x, y, x+self.w*s, y+h)
    def __add__(self, o):
        a, b = self.box, o.box
        return Art(self.paths+o.paths, min(a[0],b[0]), min(a[1],b[1]), max(a[2],b[2]), max(a[3],b[3]))

class Mark:
    """The K on a square from 9 to 91: stem, leg, and one arc from corner to corner."""
    LO, HI, W, RO = 9, 91, 17, 103.5
    def __init__(self, gap): self.gap = gap
    def art(self):
        lo, hi, W, RO = self.LO, self.HI, self.W, self.RO
        half = (hi-lo)*math.sqrt(2)/2
        c = 50 + math.sqrt(RO*RO-half*half)/math.sqrt(2)
        RI, GO, GI = RO-W, RO+self.gap, RO-W-self.gap
        near = lambda r, v: c-math.sqrt(r*r-(v-c)**2)
        arc = Path('arc', [('M',near(RO,hi),hi),('A',RO,0,1,hi,near(RO,hi)),('L',hi,near(RI,hi)),('A',RI,0,0,near(RI,hi),hi),('Z',)])
        a, b = 14.5, 14.5+W
        stem = Path('k', [('M',a,lo),('L',b,lo),('L',b,near(GO,b)),('A',GO,0,0,a,near(GO,a)),('Z',)])
        ux, uy = 52/math.hypot(52,56), 56/math.hypot(52,56)
        def back(x):
            px, py = x-c, hi-c
            q = px*ux+py*uy
            t = q-math.sqrt(q*q-(px*px+py*py-GI*GI)) if px*px+py*py > GI*GI else q+math.sqrt(q*q-(px*px+py*py-GI*GI))
            return x-ux*t, hi-uy*t
        r, l = hi, hi-W/uy
        p, q = back(r), back(l)
        leg = Path('k', [('M',r,hi),('L',*p),('A',GI,0,0,*q),('L',l,hi),('Z',)])
        return Art([stem, leg, arc], lo, lo, hi, hi)

class Wordmark:
    """KulmanLab drawn from straight strokes and circular arcs. Caps 100 high, small letters 72."""
    W = 15
    def rect(self, x0, y0, x1, y1): return [('M',x0,y0),('L',x1,y0),('L',x1,y1),('L',x0,y1),('Z',)]
    def poly(self, *pts): return [('M',*pts[0])]+[('L',*p) for p in pts[1:]]+[('Z',)]
    CUT = 7  # curved strokes end inside the stem, so no two edges lie on each other
    def ring(self, cx, cy, r, side):
        i, X = r-self.W, r-self.CUT
        y = math.sqrt(r*r-X*X); turn = 1 if side > 0 else 0
        return [('M',cx+side*X,cy+y),('A',r,1,turn,cx+side*X,cy-y),('Z',),('M',cx-i,cy),('A',i,0,1,cx+i,cy),('A',i,0,1,cx-i,cy),('Z',)]
    def arch(self, x, r):
        i, w, y, c = r-self.W, self.W, 28+r, self.CUT
        top = y-math.sqrt(r*r-(r-c)**2)
        return [('M',x+c,y),('L',x+c,top),('A',r,0,1,x+2*r,y),('L',x+2*r,100),('L',x+2*r-w,100),('L',x+2*r-w,y),('A',i,0,0,x+w,y),('Z',)]
    def cup(self, x, r):
        turned = []
        for c in self.arch(x, r):
            if c[0] in 'ML': c = (c[0], 2*(x+r)-c[1], 128-c[2])
            elif c[0] == 'A': c = c[:4]+(2*(x+r)-c[4], 128-c[5])
            turned.append(c)
        return turned
    def glyph(self, ch):
        R = self.rect
        return {
            'K': (67, [R(0,0,15,100), self.poly((64,0),(45,0),(8,47.7),(8,72.2)), self.poly((67,100),(27.5,36.3),(17.6,49),(49.3,100))]),
            'u': (61, [self.cup(0,30.5), R(46,28,61,100)]),
            'l': (15, [R(0,0,15,100)]),
            'm': (95, [R(0,28,15,100), self.arch(0,27.5), self.arch(40,27.5)]),
            'a': (72, [self.ring(36,64,36,1), R(57,28,72,100)]),
            'n': (61, [R(0,28,15,100), self.arch(0,30.5)]),
            'L': (54, [self.poly((0,0),(15,0),(15,85),(54,85),(54,100),(0,100))]),
            'b': (72, [self.ring(36,64,36,-1), R(0,0,15,100)]),
        }[ch]
    GAPS = {'Ku':9,'ul':17,'lm':17,'ma':12,'an':17,'nL':19,'La':6,'ab':17}
    def art(self):
        x, paths, text = 0, [], 'KulmanLab'
        for i, ch in enumerate(text):
            w, parts = self.glyph(ch)
            role = 'word' if i < 6 else 'lab'
            paths += [Path(role, p).placed(1, x, 0) for p in parts]
            x += w + (self.GAPS[text[i:i+2]] if i+1 < len(text) else 0)
        return Art(paths, 0, 0, x, 100)

def scheme(k, arc): return dict(k=k, word=k, arc=arc, lab=arc)
SCHEMES = {'on-light': scheme(INK,BLUE), 'on-dark': scheme(WHITE,BLUE), 'black': scheme(BLACK,BLACK), 'white': scheme(WHITE,WHITE)}

class Sheet:
    """One SVG file: a canvas, an optional background, and art."""
    def __init__(self, w, h, title='KulmanLab'): self.w, self.h, self.title, self.items = w, h, title, []
    def raw(self, s): self.items.append(s); return self
    def add(self, art, colours): self.items += [p.svg(colours) for p in art.paths]; return self
    def text(self, width=None):
        size = f' width="{n(width)}" height="{n(width*self.h/self.w)}"' if width else ''
        return f'<svg xmlns="http://www.w3.org/2000/svg"{size} viewBox="0 0 {n(self.w)} {n(self.h)}" role="img"><title>{self.title}</title>\n' + '\n'.join(self.items) + '\n</svg>\n'
    def save(self, rel):
        p = os.path.join(OUT, rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p,'w').write(self.text()); return self
    def png(self, rel, width):
        p = os.path.join(OUT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
        tmp = os.path.join(tempfile.gettempdir(), 'kulmanlab-logo.svg'); open(tmp,'w').write(self.text(width))
        subprocess.run(['sips','-s','format','png',tmp,'--out',p], check=True, capture_output=True); return p

mark, small, word = Mark(5).art(), Mark(8).art(), Wordmark().art()

def padded(art, pad, h):
    a = art.at(pad, pad, h); return Sheet(a.w+2*pad, a.h+2*pad), a

# Lockups: caps are 0.58 of the mark's height, set level with its middle.
hor = mark.at(0,0,100); hor = hor + word.at(100+30, 21, 58)
stk_w = word.at(0,0,46); stk = mark.at((stk_w.w-120)/2,0,120) + word.at(0,120+34,46)

for name, col in SCHEMES.items():
    for kind, art, h, px in (('icon',mark,82,1024),('icon-small',small,82,64),('logo-horizontal',hor,100,2000),('logo-stacked',stk,200,1400),('wordmark',word,100,2000)):
        pad = 9 if kind.startswith('icon') else h*.12
        sheet, a = padded(art, pad, h); sheet.add(a, col).save(f'svg/{kind}-{name}.svg'); sheet.png(f'png/{kind}-{name}.png', px)

def tile(art, size, radius):
    bg = f'<rect width="100" height="100" rx="{radius}" fill="{INK}"/>'
    m = (100-size)/2
    return Sheet(100,100).raw(bg).add(art.at(m,m,size), SCHEMES['on-dark'])
app, square, fav, mask = tile(mark,58,22), tile(mark,58,0), tile(small,70,18), tile(mark,50,0)
app.save('svg/app-icon.svg'); app.png('png/app-icon-1024.png',1024)
fav.save('web/favicon.svg')
for s in (16,32,48): fav.png(f'web/favicon-{s}.png', s)
square.png('web/apple-touch-icon.png',180)
app.png('web/icon-192.png',192); app.png('web/icon-512.png',512); mask.png('web/icon-maskable-512.png',512)
imgs = [(s, open(f'{OUT}/web/favicon-{s}.png','rb').read()) for s in (16,32,48)]
off, head, body = 6+16*len(imgs), struct.pack('<HHH',0,1,len(imgs)), b''
for s, d in imgs: head += struct.pack('<BBBBHHII',s,s,0,0,1,32,len(d),off+len(body)); body += d
open(f'{OUT}/web/favicon.ico','wb').write(head+body)

def scene(w, h, art_h, art):
    s = Sheet(w,h).raw(f'<rect width="{w}" height="{h}" fill="{INK}"/>')
    step = h/6
    lines = ''.join(f'M{n(w/2+i*step)} 0V{h}' for i in range(-int(w/2/step), int(w/2/step)+1)) + ''.join(f'M0 {n(i*step)}H{w}' for i in range(1,6))
    s.raw(f'<path d="{lines}" stroke="#FFFFFF" stroke-opacity=".05" stroke-width="2" fill="none"/>')
    a = art.at(0,0,art_h); return s.add(art.at((w-a.w)/2,(h-art_h)/2,art_h), SCHEMES['on-dark'])
for name, w, h, ah, art in (('og-image',1200,630,150,hor),('banner',1500,500,130,hor),('avatar',1024,1024,560,mark)):
    scene(w,h,ah,art).save(f'social/{name}.svg').png(f'social/{name}-{w}x{h}.png', w)
