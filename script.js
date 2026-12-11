/* 이 파일은 works.js 내용을 화면에 그리고 움직임을 주는 역할이에요. 보통은 고칠 필요 없어요. */
{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n, l = 2) => String(n).padStart(l, "0");
  const lerp = (a, b, t) => a + (b - a) * t;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => innerWidth <= 700;

  /* ---------- 내 정보 채우기 ---------- */
  $("siteName").textContent = SITE.name;
  // 제목을 글자 단위로 쪼개서 하나씩 올라오게
  // 제목 글자를 한 글자씩 나눠요 (하나씩 올라오는 연출용)
  const titleLayer = (cls) => {
    let n = 0;
    return `<span class="layer ${cls}"${cls === "cw" ? "" : ' aria-hidden="true"'}>` + SITE.title.map((line) =>
      `<span class="ln">${[...line].map((ch) =>
        `<span class="ch" style="transition-delay:${0.9 + (n++) * 0.035}s">${ch === " " ? "&nbsp;" : esc(ch)}</span>`
      ).join("")}</span>`
    ).join("") + `</span>`;
  };
  $("heroTitle").innerHTML = titleLayer("cw");
  $("mail").href = "mailto:" + SITE.email;
  // 주소가 있으면 연결하고, 비어 있으면 글자만 보이고 눌러도 아무 데도 안 가요
  const setLink = (id, url) => { const a = $(id); if (url) a.href = url; else { a.removeAttribute("href"); a.removeAttribute("target"); } };
  setLink("ig", SITE.instagram); setLink("mIg", SITE.instagram);
  setLink("yt", SITE.youtube);   setLink("mYt", SITE.youtube);
  $("copy").textContent = "© " + new Date().getFullYear() + " " + SITE.name;

  // 흐르는 띠 문구
  const mqText = `Motion <em>✺</em> <b>Showreel</b> <em>✺</em> 3D <em>✺</em> <b>Interface</b> <em>✺</em> `;
  $("mq").innerHTML = mqText.repeat(6);

  /* ---------- 작품 카드 ---------- */
  const artClass = (cat) => "art-" + String(cat).replace(/[^A-Za-z0-9]/g, "");
  $("track").innerHTML = WORKS.map((w, i) => {
    const pic = w.thumb
      ? `<img src="${esc(w.thumb)}" alt="${esc(w.title)}" loading="lazy">`
      : `<div class="${artClass(w.cat)}"></div>`;
    return `<article class="card" data-i="${i}" tabindex="0">
        <div class="frame">${pic}</div>
        <div class="info"><span class="no">${pad(i + 1)}</span><h3>${esc(w.title)}</h3><span class="meta">${esc(w.cat)} — ${esc(w.year)}</span></div>
      </article>`;
  }).join("");
  $("count").textContent = `(${pad(WORKS.length)})`;

  /* ---------- 로딩: 000 → 100 ---------- */
  const t0 = performance.now(), dur = still ? 10 : 1800;
  (function load() {
    const p = Math.min(1, (performance.now() - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    $("ldNum").textContent = pad(Math.round(e * 100), 3);
    $("ldBar").style.width = e * 100 + "%";
    if (p < 1) return requestAnimationFrame(load);
    $("loader").classList.add("out");
    document.body.classList.remove("loading");
    document.body.classList.add("ready");
  })();

  /* ---------- 빛 (캔버스) ---------- */
  // 작은 캔버스에 빛 덩어리 몇 개를 그리고, CSS blur 로 크게 번지게 해요.
  let mx = 0.5, my = 0.5;
  addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; });
  function makeLight(canvas, palette) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, fx = 0.5, fy = 0.5;
    const size = () => { W = canvas.width = Math.max(1, Math.round(canvas.clientWidth / 6)); H = canvas.height = Math.max(1, Math.round(canvas.clientHeight / 6)); };
    new ResizeObserver(size).observe(canvas);
    return (t) => {
      if (!W) return;
      fx = lerp(fx, mx, 0.04); fy = lerp(fy, my, 0.04);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#050505"; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const orbs = [
        [0.30 + 0.18 * Math.sin(t * 0.00021), 0.45 + 0.20 * Math.cos(t * 0.00017), 0.55, palette[0]],
        [0.72 + 0.15 * Math.cos(t * 0.00019), 0.35 + 0.18 * Math.sin(t * 0.00023), 0.50, palette[1]],
        [0.50 + 0.25 * Math.sin(t * 0.00013), 0.80 + 0.10 * Math.cos(t * 0.00029), 0.40, palette[2]],
        [fx, fy, 0.30, palette[3]], // 마우스를 따라오는 빛
      ];
      for (const [x, y, r, c] of orbs) {
        const R = r * Math.max(W, H);
        const g = ctx.createRadialGradient(x * W, y * H, 0, x * W, y * H, R);
        g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
    };
  }
  const heroLight = makeLight($("light"), ["rgba(255,77,28,.95)", "rgba(47,91,255,.9)", "rgba(232,227,216,.35)", "rgba(255,140,80,.55)"]);
  const menuLight = makeLight($("light3"), ["rgba(255,77,28,.55)", "rgba(47,91,255,.5)", "rgba(232,227,216,.15)", "rgba(255,120,60,.45)"]);
  const endLight = makeLight($("light2"), ["rgba(47,91,255,.7)", "rgba(255,77,28,.6)", "rgba(232,227,216,.2)", "rgba(255,255,255,.35)"]);

  /* ---------- 영상 크게 보기 ---------- */
  const player = $("player"), pv = $("playerVideo");
  // 유튜브 링크면 유튜브 플레이어로, 아니면 mp4 파일로 재생해요
  const ytId = (u) => { const m = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };
  let yt = null;
  const openVideo = (src) => {
    if (!src) return;
    const id = ytId(src);
    if (id) {
      pv.hidden = true;
      yt = document.createElement("iframe");
      yt.className = "yt";
      yt.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      yt.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      yt.allowFullscreen = true;
      yt.title = "쇼릴 영상";
      pv.after(yt);
      player.hidden = false;
      return;
    }
    pv.hidden = false; pv.src = src; player.hidden = false; pv.play().catch(() => {});
  };
  const closeVideo = () => {
    if (yt) { yt.remove(); yt = null; }
    pv.pause(); pv.removeAttribute("src"); pv.load(); player.hidden = true;
  };
  $("closePlayer").addEventListener("click", closeVideo);
  player.addEventListener("click", (e) => { if (e.target === player) closeVideo(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !player.hidden) closeVideo(); });
  $("playReel").addEventListener("click", () => openVideo(SITE.reel));

  const openWork = (i) => {
    const w = WORKS[i]; if (!w) return;
    if (w.video) openVideo(w.video);
    else if (w.link) window.open(w.link, "_blank", "noopener");
  };
  $("track").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openWork(+c.dataset.i); });
  $("track").addEventListener("keydown", (e) => { const c = e.target.closest(".card"); if (c && e.key === "Enter") openWork(+c.dataset.i); });

  /* ---------- 전체 화면 메뉴 ---------- */
  const menu = $("menu"), menuBtn = $("menuBtn");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
    menuBtn.lastChild.textContent = open ? "Close" : "Menu";
  };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  menu.querySelectorAll("[data-close]").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  $("menuReel").addEventListener("click", (e) => { e.preventDefault(); setMenu(false); openVideo(SITE.reel); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- 세로 스크롤 → 가로 이동 ---------- */
  const work = $("work"), track = $("track");
  let maxX = 0;
  const layout = () => {
    if (isMobile()) { work.style.height = ""; return; }
    maxX = Math.max(0, track.scrollWidth - innerWidth);
    work.style.height = innerHeight + maxX + "px";   // 가로로 갈 거리만큼 세로 길이를 늘려요
  };
  new ResizeObserver(layout).observe(track);
  addEventListener("resize", layout);

  /* ---------- 재생 버튼 자석 효과 ---------- */
  const play = $("playReel");
  let px = 0, py = 0, ptx = 0, pty = 0;
  play.parentElement.addEventListener("pointermove", (e) => {
    const b = play.getBoundingClientRect();
    const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
    if (Math.hypot(dx, dy) < 180) { ptx = dx * 0.35; pty = dy * 0.35; } else { ptx = 0; pty = 0; }
  });

  /* ---------- 커서 ---------- */
  const cur = $("cursor");
  let tx = -100, ty = -100, cx = -100, cy = -100;
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    cur.classList.toggle("big", !!e.target.closest(".card, .still"));
  });

  /* ---------- 매 프레임 움직임 ---------- */
  const start = performance.now();
  let x = 0, lastX = 0, mqX = 0, lastY = scrollY, drewOnce = false;
  const mq = $("mq");
  function frame(t) {
    // 빛 (움직임 줄이기 설정이면 한 번만 그려요)
    if (!still || !drewOnce) { heroLight(t); endLight(t); drewOnce = true; }
    if (document.body.classList.contains("menu-open")) menuLight(t);


    // 타임코드 (24fps)
    const f = Math.floor(((t - start) / 1000) * 24);
    $("timecode").textContent = `00:${pad(Math.floor(f / 1440) % 60)}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;

    // 가로 이동 + 속도에 따라 살짝 기울기 + 사진 패럴랙스
    if (!isMobile()) {
      const r = work.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, maxX)));
      x = lerp(x, p * maxX, still ? 1 : 0.1);
      const v = x - lastX; lastX = x;
      const skew = still ? 0 : Math.max(-6, Math.min(6, -v * 0.12));
      track.style.transform = `translate3d(${-x}px,0,0) skewX(${skew}deg)`;
      $("prog").style.width = p * 100 + "%";
      for (const c of track.children) {
        const b = c.getBoundingClientRect();
        const off = (b.left + b.width / 2 - innerWidth / 2) / innerWidth;
        const img = c.querySelector(".frame > *");
        if (img) img.style.transform = `translate3d(${off * -8}%,0,0)`;
      }
    }

    // 띠: 계속 흐르고, 스크롤하면 더 빨라져요
    if (!still) {
      mqX -= 0.6 + Math.abs(scrollY - lastY) * 0.25;
      lastY = scrollY;
      const half = mq.scrollWidth / 2;
      if (half && -mqX > half) mqX += half;
      mq.style.transform = `translate3d(${mqX}px,0,0)`;
    }

    // 재생 버튼, 커서
    px = lerp(px, ptx, 0.12); py = lerp(py, pty, 0.12);
    play.style.transform = `translate(${px}px,${py}px)`;
    cx = lerp(cx, tx, 0.18); cy = lerp(cy, ty, 0.18);
    cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- Index: 작품 목록 ---------- */
  {
    const list = $("idxList");
    list.innerHTML = WORKS.map((w, i) =>
      `<li data-i="${i}" tabindex="0"><span class="no">${pad(i + 1)}</span><h4>${esc(w.title)}</h4><span class="meta">${esc(w.cat)} — ${esc(w.year)}</span></li>`
    ).join("");
    $("idxCount").textContent = `(${pad(WORKS.length)})`;
    list.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) openWork(+li.dataset.i); });
    list.addEventListener("keydown", (e) => { const li = e.target.closest("li"); if (li && e.key === "Enter") openWork(+li.dataset.i); });
  }

  /* ---------- Stills: 망점이 걷히며 드러나고(4), 좌우로 움직이면 장면이 넘어가요(8) ---------- */
  {
    const grid = $("stGrid");
    grid.innerHTML = WORKS.map((w, i) => {
      const pic = w.thumb ? `<img src="${esc(w.thumb)}" alt="${esc(w.title)}" loading="lazy">` : `<div class="${artClass(w.cat)}"></div>`;
      const fr = (Array.isArray(w.frames) ? w.frames.filter(Boolean) : []).map((s) => `<img src="${esc(s)}" alt="" loading="lazy">`).join("");
      return `<article class="still" data-i="${i}" tabindex="0">
        <div class="st-frame"><div class="st-pic">${pic}</div><div class="st-frames">${fr}</div><canvas class="st-ht"></canvas><span class="st-fc"></span></div>
        <div class="info"><h5>${esc(w.title)}</h5><span class="meta">${pad(i + 1)} — ${esc(w.cat)}</span></div>
      </article>`;
    }).join("");
    $("stCount").textContent = `(${pad(WORKS.length)})`;
    grid.addEventListener("click", (e) => { const c = e.target.closest(".still"); if (c) openWork(+c.dataset.i); });
    grid.addEventListener("keydown", (e) => { const c = e.target.closest(".still"); if (c && e.key === "Enter") openWork(+c.dataset.i); });

    if (matchMedia("(hover: hover)").matches) {
      const GAP = 10;                 // 망점 간격
      const tiles = [...grid.querySelectorAll(".st-frame")].map((el) => {
        const cv = el.querySelector(".st-ht");
        return { el, cv, ctx: cv.getContext("2d"), frames: [...el.querySelectorAll(".st-frames img")], fc: el.querySelector(".st-fc"),
                 W: 0, H: 0, v: 0, want: 0, mx: .5, my: .5, fi: -1, dirty: true };
      });
      const size = () => tiles.forEach((t) => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        t.W = t.el.offsetWidth; t.H = t.el.offsetHeight;
        t.cv.width = t.W * dpr; t.cv.height = t.H * dpr; t.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); t.dirty = true;
      });
      size(); addEventListener("resize", size);

      tiles.forEach((t) => {
        t.el.addEventListener("pointerenter", () => { t.want = 1; t.el.parentNode.classList.add("on"); t.dirty = true; });
        t.el.addEventListener("pointerleave", () => {
          t.want = 0; t.el.parentNode.classList.remove("on"); t.dirty = true;
          if (t.fi >= 0) { t.frames[t.fi].classList.remove("on"); t.fi = -1; t.fc.textContent = ""; }
        });
        t.el.addEventListener("pointermove", (e) => {
          const r = t.el.getBoundingClientRect();
          t.mx = (e.clientX - r.left) / r.width; t.my = (e.clientY - r.top) / r.height;
          if (t.v < 0.6) t.dirty = true;
          // 다 드러난 뒤에는 좌우 위치에 따라 장면이 넘어가요
          if (t.frames.length && t.v > 0.9) {
            const n = Math.min(t.frames.length - 1, Math.floor(t.mx * t.frames.length));
            if (n !== t.fi) {
              if (t.fi >= 0) t.frames[t.fi].classList.remove("on");
              t.frames[n].classList.add("on"); t.fi = n;
              t.fc.textContent = `FRAME ${pad(n + 1, 3)} / ${pad(t.frames.length, 3)}`;
            }
          }
        });
      });

      const VEIL = 0.62;               // 평소 어둡게 덮는 정도 (0~1)
      const draw = (t) => {
        const { ctx, W, H } = t;
        ctx.clearRect(0, 0, W, H);
        if (!t.want) {
          // 마우스가 나가면 망점 없이 부드럽게 다시 어두워져요
          ctx.fillStyle = `rgba(5,5,5,${VEIL * (1 - t.v)})`; ctx.fillRect(0, 0, W, H);
          return;
        }
        if (t.v > 0.995) return;
        // 마우스를 올린 순간에만 그 자리부터 망점이 퍼지며 걷혀요
        ctx.fillStyle = `rgba(5,5,5,${VEIL})`; ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        for (let y = GAP / 2; y < H; y += GAP) for (let x = GAP / 2; x < W; x += GAP) {
          const d = Math.hypot(x / W - t.mx, (y / H - t.my) * H / W);
          const k = Math.max(0, Math.min(1, t.v * 1.9 - d * 1.3));
          if (k <= 0) continue;
          const r = k * GAP * 0.75;
          ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 7);
        }
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      };

      (function loop() {
        for (const t of tiles) {
          const goal = t.want;
          if (Math.abs(goal - t.v) > 0.001) {
            t.v = still ? goal : t.v + (goal - t.v) * (goal ? 0.07 : 0.12);
            if (Math.abs(goal - t.v) <= 0.001) t.v = goal;
            t.dirty = true;
          }
          if (t.dirty && t.W) { draw(t); t.dirty = false; }
        }
        requestAnimationFrame(loop);
      })();
    }
  }
}

/* ---------- 하프톤 마우스 자국 ----------
   화면을 작은 칸(GAP px)으로 나눠서, 마우스가 지나간 칸일수록 밝게 만들고
   밝기만큼 큰 점을 그려요. 밝기는 매 프레임 조금씩 줄어들어서 자국이 사라져요. */
(() => {
  const cv = document.getElementById("trail");
  if (!cv || matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
  const ctx = cv.getContext("2d");
  const GAP = 9;           // 점 간격 (작을수록 촘촘)
  const RADIUS = 45;       // 붓 크기 (px)
  const FADE = 0.86;       // 사라지는 속도 (1에 가까울수록 오래 남음)
  let cols = 0, rows = 0, field, dpr = 1, active = false;
  let lx = null, ly = null;

  const hero = cv.parentElement; // 첫 화면(#top) 안에서만 그려요
  let W = 0, H = 0;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cols = Math.ceil(W / GAP) + 1; rows = Math.ceil(H / GAP) + 1;
    field = new Float32Array(cols * rows);
  };
  resize(); addEventListener("resize", resize);

  // 붓 자리를 "배경 그대로"로 덮기 위한 준비
  // 첫 화면 빛 캔버스(#light)를 그대로 복사해서, 붓이 지나간 모양으로만 잘라 덮어요.
  // (제목을 지우는 대신 배경으로 덮으니까 깜빡임이 없어요)
  const light = document.getElementById("light");
  const BG = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#050505";
  const S = 4; // 덮개는 1/4 크기로 그려서 가볍게 (어차피 흐릿한 배경이라 티가 안 나요)
  const mc = document.createElement("canvas"), mctx = mc.getContext("2d");   // 붓 모양 (칸 하나 = 1픽셀)
  const bc = document.createElement("canvas"), bctx = bc.getContext("2d");   // 배경 복사본
  const gc = document.createElement("canvas"), gctx = gc.getContext("2d");   // 망점 색 (밝힌 배경)
  const drawCover = () => {
    const w = Math.ceil(W / S), h = Math.ceil(H / S);
    if (bc.width !== w || bc.height !== h) { bc.width = w; bc.height = h; }
    if (mc.width !== cols || mc.height !== rows) { mc.width = cols; mc.height = rows; }
    // 1) 붓 모양
    const md = mctx.createImageData(cols, rows);
    for (let k = 0; k < field.length; k++) md.data[k * 4 + 3] = 255 * Math.min(1, field[k] * 2.2);
    mctx.putImageData(md, 0, 0);
    // 2) 배경 복사: 바탕색 + 빛 (CSS와 같은 blur 40px, saturate 1.3, scale 1.15)
    bctx.globalCompositeOperation = "source-over";
    bctx.filter = "none";
    bctx.fillStyle = BG; bctx.fillRect(0, 0, w, h);
    bctx.filter = `blur(${40 / S}px) saturate(1.3)`;
    const lw = w * 1.15, lh = h * 1.15;
    bctx.drawImage(light, (w - lw) / 2, (h - lh) / 2, lw, lh);
    bctx.filter = "none";
    // 2-1) 망점 색: 같은 배경을 더 밝고 진하게 만든 것 (그 자리 배경색을 따라가요)
    if (gc.width !== w || gc.height !== h) { gc.width = w; gc.height = h; }
    gctx.filter = "brightness(2.4) saturate(1.5)";
    gctx.clearRect(0, 0, w, h);
    gctx.drawImage(bc, 0, 0);
    gctx.filter = "none";
    // 3) 붓 모양대로만 남기기
    bctx.globalCompositeOperation = "destination-in";
    bctx.imageSmoothingEnabled = true;
    bctx.drawImage(mc, -GAP / 2 / S, -GAP / 2 / S, cols * GAP / S, rows * GAP / S);
    bctx.globalCompositeOperation = "source-over";
    // 4) 화면에 덮기
    ctx.drawImage(bc, 0, 0, w * S, h * S);
  };

  // 한 지점 주변 칸들을 둥글게(가우시안) 밝혀요
  const stamp = (x, y, power) => {
    const r = Math.ceil(RADIUS / GAP), gx = x / GAP, gy = y / GAP;
    for (let j = Math.max(0, Math.floor(gy - r)); j <= Math.min(rows - 1, Math.ceil(gy + r)); j++) {
      for (let i = Math.max(0, Math.floor(gx - r)); i <= Math.min(cols - 1, Math.ceil(gx + r)); i++) {
        const d = ((i - gx) ** 2 + (j - gy) ** 2) / (r * r);
        if (d > 1) continue;
        const k = j * cols + i;
        field[k] = Math.min(1, field[k] + power * Math.exp(-d * 3.2));
      }
    }
  };

  addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    // 첫 화면 밖이거나 메뉴가 열려 있으면 자국을 남기지 않아요
    if (y < 0 || y > r.height || document.body.classList.contains("menu-open")) { lx = ly = null; return; }
    if (lx === null) { lx = x; ly = y; }
    const dist = Math.hypot(x - lx, y - ly);
    const steps = Math.max(1, Math.ceil(dist / (GAP * 1.5)));
    const power = Math.min(0.35, 0.08 + dist * 0.004); // 빠르게 움직일수록 진하게
    for (let s = 1; s <= steps; s++) stamp(lx + (x - lx) * s / steps, ly + (y - ly) * s / steps, power);
    lx = x; ly = y; active = true;
  });
  document.addEventListener("mouseleave", () => { lx = ly = null; });

  const draw = () => {
    if (active) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      let any = false;
      // 1) 붓이 지나간 자리를 배경 그대로 덮어서 제목을 가려요
      drawCover();
      // 2) 그 위에 망점을 찍어요 (진할수록 큰 점)
      // 점 색을 흰색 대신 "밝힌 배경"으로 채워요
      const pat = ctx.createPattern(gc, "no-repeat");
      pat.setTransform(new DOMMatrix().scale(S));
      ctx.fillStyle = pat;
      ctx.beginPath();
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i, v = field[k];
          if (v < 0.02) { field[k] = 0; continue; }
          any = true;
          const rad = (GAP * 0.5) * Math.sqrt(v);
          const x = i * GAP, y = j * GAP;
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          field[k] = v * FADE;
        }
      }
      ctx.fill();
      if (!any) { active = false; ctx.clearRect(0, 0, W, H); }
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();
