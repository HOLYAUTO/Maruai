"""ペンキの飛沫とローラー跡のマスク画像を計算で作る（python3 scripts/make_paint.py、numpy と Pillow だけ使用）。

出力は public/images/paint/*.webp。色は持たず、CSS の mask で読み、色は background-color で付ける（globals.css の .paint）。
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public/images/paint"
SS = 3  # 大きく描いて縮める


def save(alpha, name, size):
    a = Image.fromarray((np.clip(alpha, 0, 1) * 255).astype("uint8")).resize(size, Image.LANCZOS)
    im = Image.new("RGBA", size, (0, 0, 0, 0))
    im.putalpha(a)
    im.save(OUT / f"{name}.webp", lossless=False, quality=60, alpha_quality=70, method=6)


def settle(im, blur, edge=0.10):
    """塗料の表面張力：にじませてから境目を立てると、近い粒どうしがなめらかにつながる"""
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(blur)), dtype=float) / 255
    return np.clip((a - 0.42) / edge, 0, 1)


def drop(d, x, y, r, ang=0.0, stretch=1.0):
    """進む向きに伸びた粒。先が丸く、後ろが細い"""
    n = 28
    t = np.linspace(0, 2 * np.pi, n, endpoint=False)
    px = np.cos(t) * r * np.where(np.cos(t) < 0, stretch * 1.5, stretch)
    py = np.sin(t) * r * np.where(np.cos(t) < 0, 0.8, 1.0)
    c, s = np.cos(ang), np.sin(ang)
    d.polygon([(x + a * c - b * s, y + a * s + b * c) for a, b in zip(px, py)], fill=255)


def blot(d, g, x, y, r):
    """床に落ちた一滴。ほぼ丸く、縁がわずかに波打ち、大きいものだけ短い跳ねが出る"""
    th = np.linspace(0, 2 * np.pi, 120, endpoint=False)
    rad = np.ones(120)
    for k in range(2, 7):
        rad += g.normal(0, 0.05 / k) * np.cos(k * th + g.uniform(0, 6.3))
    d.polygon([(x + r * q * np.cos(t), y + r * q * np.sin(t)) for q, t in zip(rad, th)], fill=255)
    if r < 9 * SS:
        return
    for _ in range(g.integers(5, 12)):
        t, w = g.uniform(0, 6.283), r * g.uniform(0.07, 0.17)
        L = r * (1.0 + g.exponential(0.10))
        d.line((x + r * 0.7 * np.cos(t), y + r * 0.7 * np.sin(t), x + L * np.cos(t), y + L * np.sin(t)), fill=255, width=int(w * 1.7) + 1)
        d.ellipse((x + L * np.cos(t) - w, y + L * np.sin(t) - w, x + L * np.cos(t) + w, y + L * np.sin(t) + w), fill=255)
    for _ in range(g.integers(6, 16)):
        t, L, w = g.uniform(0, 6.283), r * (1.25 + g.exponential(0.45)), r * g.uniform(0.02, 0.07)
        drop(d, x + L * np.cos(t), y + L * np.sin(t), w, t, 1.2)


def spatter(name, seed, size, n, big, where):
    """粒の散り。小さい粒ほど多い。where は (0..1, 0..1) の落ちる位置を返す"""
    g = np.random.default_rng(seed)
    W, H = size[0] * SS, size[1] * SS
    im = Image.new("L", (W, H))
    d = ImageDraw.Draw(im)
    m = big[0] * 1.6 * SS
    for i in range(n):
        x, y = where(g)
        x, y = m + x * (W - 2 * m), m + y * (H - 2 * m)
        r = big[i] if i < len(big) else min(0.55 + g.pareto(1.55) * 0.75, 6.5)
        blot(d, g, x, y, r * SS)
    save(settle(im, 0.45 * SS, 0.3), name, size)


def fling(name, seed, size=(900, 420), n=260, ang=-0.32):
    """ローラーを離したときに一方向へ飛ぶ細かな粒。手前ほど密、先ほどまばら"""
    g = np.random.default_rng(seed)
    W, H = size[0] * SS, size[1] * SS
    im = Image.new("L", (W, H))
    d = ImageDraw.Draw(im)
    for _ in range(n):
        q = g.beta(0.95, 1.9)
        x = (0.02 + 0.96 * q) * W
        y = H * (0.66 - 0.36 * q) + g.normal(0, 0.10 + 0.10 * q) * H
        r = min(0.6 + g.pareto(1.6) * 0.8, 8.5) * SS
        drop(d, x, y, r, ang + g.normal(0, 0.2), g.uniform(1.0, 1.35 + 5 / (r / SS + 4)))
    save(settle(im, 0.45 * SS, 0.3), name, size)


def throw(name, seed, size, origin, aim, spread, ropes, mist, reach=0.95, core=0.0):
    """缶や刷毛を振り抜いた大きなしぶき。塗料は曲がった筋になって飛び、先へ行くほどちぎれて粒になる"""
    g = np.random.default_rng(seed)
    W, H = size[0] * SS, size[1] * SS
    big, small = Image.new("L", (W, H)), Image.new("L", (W, H))
    b, f = ImageDraw.Draw(big), ImageDraw.Draw(small)
    ox, oy = origin[0] * W, origin[1] * H
    if core:
        for _ in range(26):
            r = core * W * g.uniform(0.25, 0.8)
            blot(b, g, ox + g.normal(0, core * W * 0.7), oy + g.normal(0, core * W * 0.55), r)
    for _ in range(ropes):
        t0 = aim + g.normal(0, spread)
        L = W * reach * g.beta(1.7, 2.0)
        w = W * min(0.0022 + g.pareto(2.0) * 0.0022, 0.013)
        bend, sag = g.normal(0, 0.22), g.uniform(0.02, 0.10)
        sx, sy = ox + g.normal(0, 0.02) * W, oy + g.normal(0, 0.03) * H
        n = 900
        wob = smooth_noise(g, n, 31)
        cut = smooth_noise(g, n, 17)
        for i, q in enumerate(np.linspace(0.02, 1, n)):
            t = t0 + bend * q
            x, y = sx + L * q * np.cos(t), sy + L * q * np.sin(t) + sag * H * q * q
            if cut[i] < -1.3 + 2.3 * q:  # 先ほど切れる
                continue
            r = w * (1.15 - 0.75 * q) * np.clip(1 + 0.45 * wob[i], 0.25, 2.2)
            b.ellipse((x - r, y - r, x + r, y + r), fill=255)
        # 筋の先頭は重く、丸い玉になる
        r = w * g.uniform(1.1, 2.4)
        t = t0 + bend
        drop(b, sx + L * np.cos(t), sy + L * np.sin(t) + sag * H, r, t, g.uniform(1.0, 1.6))
        for _ in range(g.integers(3, 12)):
            q = g.uniform(0.35, 1.25)
            t = t0 + bend * q + g.normal(0, 0.035)
            drop(f, sx + L * q * np.cos(t), sy + L * q * np.sin(t) + sag * H * q * q, w * g.uniform(0.15, 0.75), t, g.uniform(1, 2.2))
    for _ in range(mist):
        t, L = aim + g.normal(0, spread * 1.35), W * reach * 1.05 * g.beta(1.3, 1.5)
        r = min(0.5 + g.pareto(1.6) * 0.7, 6) * SS
        drop(f, ox + L * np.cos(t), oy + L * np.sin(t), r, t, g.uniform(1, 2))
    save(np.maximum(settle(big, 0.9 * SS, 0.2), settle(small, 0.45 * SS, 0.3)), name, size)


def smooth_noise(g, n, step):
    k = np.arange(-(-n // step) + 2)
    return np.interp(np.arange(n) / step, k, g.normal(0, 1, len(k)))


def roller_end(name, seed, size=(420, 720)):
    """横に転がしたローラーの右端。塗料が切れて、かすれて終わる"""
    g = np.random.default_rng(seed)
    W, H = size[0] * 2, size[1] * 2
    x = np.arange(W) / W
    end = np.zeros(H)
    passes = 4  # 上から4回転がした。回ごとに止めた位置が違う
    for i, at in enumerate((0.62, 0.40, 0.70, 0.50)):
        end[i * H // passes : (i + 1) * H // passes] = at
    k = np.ones(27) / 27
    end = np.convolve(np.pad(end, 13, "edge"), k, "valid")
    end += 0.035 * smooth_noise(g, H, 46) + 0.03 * smooth_noise(g, H, 13) + 0.045 * smooth_noise(g, H, 4)
    grain = np.stack([smooth_noise(g, W, 26) for _ in range(H // 3 + 1)])
    grain = np.repeat(grain, 3, axis=0)[:H]
    fine = np.asarray(Image.fromarray(g.normal(128, 60, (H // 2, W // 4)).clip(0, 255).astype("uint8")).resize((W, H), Image.BICUBIC), float) / 128 - 1
    # 端に近いほどかすれが効く
    dry = np.clip((x[None, :] - 0.10) / 0.6, 0, 1)
    v = (end[:, None] - x[None, :]) + dry * (0.085 * grain + 0.07 * fine)
    a = np.clip(v / 0.012 + 0.5, 0, 1)
    a[:, x < 0.04] = 1
    save(a, name, size)


def roller_top(name, seed, size=(1440, 72)):
    """縦に転がしたローラーの上端を横に並べた帯。1回ごとに止めた高さが違い、肩が少し丸い。左右がつながる"""
    g = np.random.default_rng(seed)
    W, H = size[0] * 2, size[1] * 2
    edge = np.zeros(W)
    cuts = np.cumsum(g.uniform(0.85, 1.15, 9))
    cuts = np.r_[0, (cuts / cuts[-1] * W).astype(int)]
    lv = 0.36
    for a0, a1 in zip(cuts[:-1], cuts[1:]):
        lv = np.clip(lv + g.choice([-1, 1]) * g.uniform(0.12, 0.26), 0.14, 0.62)
        px = np.minimum(np.arange(a1 - a0), np.arange(a1 - a0)[::-1])
        shoulder = np.clip(1 - px / 22, 0, 1) ** 2 * 0.16
        edge[a0:a1] = lv + shoulder
    fade = np.minimum(1, np.minimum(np.arange(W), np.arange(W)[::-1]) / 40)
    edge += (0.016 * smooth_noise(g, W, 60) + 0.018 * smooth_noise(g, W, 7)) * fade
    y = np.arange(H) / H
    fine = np.asarray(Image.fromarray(g.normal(128, 60, (H // 5, W // 3)).clip(0, 255).astype("uint8")).resize((W, H), Image.BICUBIC), float) / 128 - 1
    v = (y[:, None] - edge[None, :]) + 0.05 * fine
    a = np.clip(v / 0.02 + 0.5, 0, 1)
    a[y > 0.95] = 1
    save(a, name, size)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    # 右上に寄った散り／左下に寄った散り／横長の細かな散り
    spatter("spatter-1", 14, (560, 420), 190, [30, 17, 13, 10], lambda g: (g.beta(2.6, 1.3), g.beta(1.2, 2.2)))
    spatter("spatter-2", 31, (560, 420), 170, [24, 19, 11, 9], lambda g: (g.beta(1.2, 2.4), g.beta(2.4, 1.2)))
    spatter("spatter-3", 9, (900, 260), 210, [15, 12, 9], lambda g: (g.uniform(), g.beta(1.6, 1.6)))
    fling("fling", 8)
    roller_end("roller-end", 3)
    roller_top("roller-top", 21)
    # 右上へ振り抜く／右へ低く払う／叩きつけて四方へ
    throw("throw-1", 4, (1200, 760), (0.03, 0.80), -0.42, 0.24, 78, 420)
    throw("throw-2", 12, (1300, 520), (0.02, 0.60), -0.06, 0.15, 60, 360)
    throw("burst", 7, (900, 900), (0.5, 0.5), 0.0, 2.2, 84, 380, reach=0.50, core=0.05)
