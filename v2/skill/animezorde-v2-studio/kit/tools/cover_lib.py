"""Capa do vídeo: quadro do próprio vídeo ao fundo, topo escurecido, título em Anton (até 5 palavras) com a palavra de impacto em amarelo.

  import sys; sys.path.insert(0, 'tools'); from cover_lib import cover
  cover('final/bg1/f0030.jpg', 'final/Capa principal - Título.png', [('ELE QUEIMOU', 'white'), ('TUDO', 'impact')], 'HISTÓRIA REAL')
  cover(..., centro=True)      opção centralizada
"""
import os
from PIL import Image, ImageDraw, ImageFont
FD = os.environ.get('FONTS', 'fonts')
A = os.path.join(FD, 'Anton-Regular.ttf')
P = os.path.join(FD, 'Poppins-Bold.ttf')
INK = (29, 20, 32); YEL = (255, 212, 59); RED = (226, 69, 60); WHITE = (255, 255, 255)
def base(bg, top_col=(14, 8, 20), veu=1.0):
    im = Image.open(bg).convert('RGB').resize((1080, 1920))
    sh = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(sh)
    for y in range(980):
        a = 0.92 - 0.17 * (y / 539) if y < 539 else 0.75 * (1 - (y - 539) / 441)
        d.line([(0, y), (1080, y)], fill=top_col + (int(a * veu * 255),))
    return Image.alpha_composite(im.convert('RGBA'), sh)
def text(im, xy, s, size, fill, stroke, rot=0, centro=False):
    f = ImageFont.truetype(A, size)
    while f.getbbox(s, stroke_width=stroke)[2] > 860 and size > 60: size -= 4; f = ImageFont.truetype(A, size)
    l, t, r, b = f.getbbox(s, stroke_width=stroke); w, h = r - l + 40, b - t + 60
    layer = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    d.text((20 - l, 20 - t + int(size * 0.07)), s, font=f, fill=INK, stroke_width=stroke, stroke_fill=INK)
    d.text((20 - l, 20 - t), s, font=f, fill=fill, stroke_width=stroke, stroke_fill=INK)
    if rot: layer = layer.rotate(rot, expand=True, resample=Image.BICUBIC)
    im.alpha_composite(layer, ((1080 - layer.width) // 2 if centro else xy[0] - 20, xy[1] - 20)); return h - 60
def tag(im, xy, s, rot=2, centro=False):
    f = ImageFont.truetype(P, 40); l, t, r, b = f.getbbox(s); w, h = r - l + 48, b - t + 26
    layer = Image.new('RGBA', (w + 20, h + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    d.rounded_rectangle([10, 10, 10 + w, 10 + h], 8, fill=RED); d.text((34 - l, 23 - t), s, font=f, fill='white')
    layer = layer.rotate(rot, expand=True, resample=Image.BICUBIC); im.alpha_composite(layer, ((1080 - layer.width) // 2 if centro else xy[0] - 10, xy[1] - 10)); return h
def cover(bg, out, lines, tag_text=None, tag_first=True, top_col=(14, 8, 20), centro=False, topo=268, veu=1.0):
    """lines: lista de (texto, 'white' | 'impact' | 'number'); no máximo 5 palavras somando as linhas.
    veu: força do escurecido do topo (1 = normal; 0.6 deixa aparecer o que explode atrás do título).
    topo: onde a etiqueta começa. Em miniatura 3:4 (grade do perfil) somem 240 px em cima e 240 embaixo: nada importante fora de 250 a 1670."""
    n = sum(len(s.split()) for s, _ in lines); assert n <= 5, f'a capa tem {n} palavras (máximo 5)'
    im = base(bg, top_col, veu); y = topo
    if tag_text and tag_first: y += tag(im, (70, y), tag_text, centro=centro) + 46
    for s, kind in lines:
        if kind == 'white': y += text(im, (70, y), s, 150, WHITE, 10, centro=centro) + 6
        elif kind == 'impact': y += text(im, (60, y + 14), s, 236, YEL, 14, rot=3, centro=centro) + 30
        elif kind == 'number': y += text(im, (70, y), s, 330, YEL, 16, centro=centro) + 16
    if tag_text and not tag_first: tag(im, (70, y + 30), tag_text, centro=centro)
    im.convert('RGB').save(out)
