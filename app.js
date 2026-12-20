(() => {
  "use strict";

  const PIECES = {
    solitaire: {
      kicker: "HIGH SOLITAIRE",
      title: "Lumière Step-Cut Ring",
      price: "$24,500",
      img: "assets/solitaire-ring.jpg",
      desc: "An architectural 3.40-carat D-Flawless emerald-cut diamond suspended in satin-brushed 22k yellow gold, allowing unfiltered light to pass beneath the pavilion.",
      specs: [
        "Metal: 22K Satin Gold",
        "Center Stone: 3.40 ct Diamond",
        "Clarity: IF / D-Color",
        "Origin: Kimberley Certified",
      ],
      perf: { brilliance: 99, fire: 96, scint: 98 },
    },
    emeralds: {
      kicker: "HIGH EARRINGS",
      title: "Jardin de Muzo Drops",
      price: "$38,200",
      img: "assets/emerald-earrings.jpg",
      desc: "Matched pair of vivid green Colombian pear emeralds totaling 6.80 carats, haloed by 112 hand-set micro-pavé diamonds in 18k gold.",
      specs: [
        "Metal: 18K Yellow Gold",
        "Emeralds: 6.80 ct Muzo",
        "Pavé: 112 VVS1 Diamonds",
        "Craft Time: 190 Hours",
      ],
      perf: { brilliance: 94, fire: 93, scint: 97 },
    },
    cuff: {
      kicker: "SCULPTED CUFF",
      title: "Soleil Baguette Cuff",
      price: "$19,800",
      img: "assets/gold-cuff.jpg",
      desc: "Fluid ribbon of hand-hammered 18k brushed gold seamlessly channel-set with custom-tapered baguette diamonds.",
      specs: [
        "Metal: 18K Brushed Gold",
        "Diamonds: 4.15 ct Baguettes",
        "Clasp: Concealed Spring",
        "Finish: Satin Atelier",
      ],
      perf: { brilliance: 97, fire: 94, scint: 96 },
    },
    collar: {
      kicker: "PIÈCE UNIQUE N° 01",
      title: "The Sovereign Collar",
      price: "By Private Inquiry",
      img: "assets/hero-collar.jpg",
      desc: "Our flagship autumn/winter creation: 420 hours of hand-articulated 22k gold links culminating in graduated pavé diamond brilliance.",
      specs: [
        "Metal: 22K Articulated Gold",
        "Total Weight: 18.40 ct",
        "Edition: Numbered 1 of 1",
        "Craft Time: 420 Hours",
      ],
      perf: { brilliance: 99, fire: 98, scint: 100 },
    },
  };

  /* 1. Silk Curtain Preloader */
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloader-bar");
  const count = document.getElementById("preloader-count");
  let progress = 0;

  const finishPreloader = () => {
    if (preloader.classList.contains("done")) return;
    preloader.classList.add("done");
    document.body.classList.add("loaded");
    setTimeout(() => {
      preloader.style.display = "none";
    }, 1050);
  };

  const timer = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 22) + 18);
    if (bar) bar.style.width = `${progress}%`;
    if (count) count.textContent = String(progress).padStart(2, "0");
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(finishPreloader, 120);
    }
  }, 45);

  setTimeout(finishPreloader, 850);

  /* 2. Scroll Progress, Sticky Header & Scroll-Spy Nav */
  const header = document.getElementById("site-header");
  const scrollBar = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".site-header .nav-link");
  const trackedSections = ["collections", "atelier", "bespoke"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header?.classList.toggle("scrolled", y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollBar && max > 0) {
        scrollBar.style.width = `${Math.min(100, (y / max) * 100)}%`;
      }
      let activeId = "";
      for (const sec of trackedSections) {
        if (y + 180 >= sec.offsetTop) activeId = sec.id;
      }
      navLinks.forEach((lnk) => {
        lnk.classList.toggle("active", lnk.getAttribute("href") === `#${activeId}`);
      });
    },
    { passive: true }
  );

  /* 3. Mobile Drawer */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn?.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
  });
  drawer?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    })
  );

  /* 4. Custom Magnetic Cursor + Hero Spotlight */
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const label = document.getElementById("cursor-label");
  const heroGlow = document.querySelector(".hero-glow");
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (finePointer && dot && ring) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
      if (heroGlow) {
        heroGlow.style.left = `${mx}px`;
        heroGlow.style.top = `${my}px`;
      }
    });

    const tickCursor = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        ring.classList.add("active");
        if (label) label.textContent = el.getAttribute("data-cursor") || "";
      });
      el.addEventListener("mouseleave", () => {
        ring.classList.remove("active");
        if (label) label.textContent = "";
      });
    });

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* 5. Moonlit Celestial Stardust & Diamond Twinkle Canvas */
  const canvas = document.getElementById("stardust-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    const particles = [];

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 56; i++) {
      particles.push({
        x: Math.random() * (w || 1200),
        y: Math.random() * (h || 800),
        r: Math.random() * 1.7 + 0.4,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -Math.random() * 0.24 - 0.05,
        alpha: Math.random() * 0.65 + 0.2,
        star: i % 5 === 0,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const drawDust = (t = 0) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) p.y = h + 12;
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        const twinkle = 0.65 + 0.35 * Math.sin(t * 0.002 + p.phase);
        const a = p.alpha * twinkle;
        ctx.fillStyle = `rgba(210, 226, 255, ${a.toFixed(3)})`;

        if (p.star) {
          const s = p.r * 3.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x + s * 0.22, p.y - s * 0.22);
          ctx.lineTo(p.x + s, p.y);
          ctx.lineTo(p.x + s * 0.22, p.y + s * 0.22);
          ctx.lineTo(p.x, p.y + s);
          ctx.lineTo(p.x - s * 0.22, p.y + s * 0.22);
          ctx.lineTo(p.x - s, p.y);
          ctx.lineTo(p.x - s * 0.22, p.y - s * 0.22);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(drawDust);
    };
    requestAnimationFrame(drawDust);
  }

  /* 6. Interactive Jeweler's Loupe & 3D Card Tilt */
  const loupeFrame = document.getElementById("hero-loupe-frame");
  const loupeLens = document.getElementById("loupe-lens");
  const heroImg = document.getElementById("hero-img");

  if (loupeFrame && loupeLens && heroImg) {
    const ZOOM = 2.2;
    const positionLoupe = (clientX, clientY) => {
      const imgRect = heroImg.getBoundingClientRect();
      const frameRect = loupeFrame.getBoundingClientRect();
      loupeLens.style.left = `${clientX - frameRect.left}px`;
      loupeLens.style.top = `${clientY - frameRect.top}px`;
      const ix = clientX - imgRect.left;
      const iy = clientY - imgRect.top;
      loupeLens.style.backgroundSize = `${imgRect.width * ZOOM}px ${imgRect.height * ZOOM}px`;
      loupeLens.style.backgroundPosition = `${-(ix * ZOOM - 75)}px ${-(iy * ZOOM - 75)}px`;
    };

    loupeFrame.addEventListener("pointerenter", () => {
      loupeLens.style.backgroundImage = `url("${heroImg.src}")`;
      loupeFrame.classList.add("loupe-active");
    });
    loupeFrame.addEventListener("pointerleave", () => {
      loupeFrame.classList.remove("loupe-active");
    });
    loupeFrame.addEventListener("pointermove", (e) => {
      loupeLens.style.backgroundImage = `url("${heroImg.src}")`;
      loupeFrame.classList.add("loupe-active");
      positionLoupe(e.clientX, e.clientY);
    });
  }

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* 7. Collection Category Filter */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const pieceCards = document.querySelectorAll(".piece-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      pieceCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden-card", !match);
      });
    });
  });

  /* 9. Quick-View Atelier Modal */
  const modal = document.getElementById("piece-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalInquire = document.getElementById("modal-inquire-btn");
  const modalConfirm = document.getElementById("modal-confirm");

  const openModal = (key) => {
    const item = PIECES[key];
    if (!item || !modal) return;
    document.getElementById("modal-img").src = item.img;
    document.getElementById("modal-img").alt = item.title;
    document.getElementById("modal-kicker").textContent = item.kicker;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-price").textContent = item.price;
    document.getElementById("modal-desc").textContent = item.desc;
    document.getElementById("modal-specs").innerHTML = item.specs
      .map((s) => `<span>${s}</span>`)
      .join("");
    const perf = item.perf || { brilliance: 98, fire: 95, scint: 99 };
    const setPerf = (id, pct) => {
      const barEl = document.getElementById(id);
      const valEl = document.getElementById(`${id}-val`);
      if (barEl) barEl.style.setProperty("--w", `${pct}%`);
      if (valEl) valEl.textContent = `${pct}%`;
    };
    setPerf("perf-brilliance", perf.brilliance);
    setPerf("perf-fire", perf.fire);
    setPerf("perf-scint", perf.scint);
    if (modalConfirm) modalConfirm.textContent = "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  pieceCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.piece));
  });
  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", closeModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });
  modalInquire?.addEventListener("click", () => {
    if (modalConfirm) {
      modalConfirm.textContent =
        "Private salon viewing request noted. Our concierge will arrange your appointment.";
    }
  });

  /* 10. Scroll Reveal & Atelier Chapter Sync */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible", "in-view");
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
  );

  document.querySelectorAll(".reveal-up, .atelier-section").forEach((el) => io.observe(el));

  const chapters = document.querySelectorAll(".chapter-card");
  const dialMoon = document.getElementById("lunar-dial-moon");
  const dialPhase = document.getElementById("lunar-dial-phase");
  const PHASES = {
    "1": { moon: "\u263D", label: "PHASE I \u00B7 ETHICAL PROVENANCE" },
    "2": { moon: "\u25D1", label: "PHASE II \u00B7 HAND-FORGED METALLURGY" },
    "3": { moon: "\u25CB", label: "PHASE III \u00B7 40\u00D7 MICRO-PAV\u00C9 RADIANCE" },
  };
  chapters.forEach((ch) => {
    ch.addEventListener("mouseenter", () => {
      chapters.forEach((c) => c.classList.remove("active"));
      ch.classList.add("active");
      const info = PHASES[ch.dataset.chapter || "1"];
      if (info && dialMoon && dialPhase) {
        dialMoon.textContent = info.moon;
        dialPhase.textContent = info.label;
      }
    });
  });

  /* 10b. Gemstone Sparkle Burst on Card Hover */
  let lastSparkle = 0;
  document.querySelectorAll(".piece-media").forEach((media) => {
    media.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - lastSparkle < 110) return;
      lastSparkle = now;
      const rect = media.getBoundingClientRect();
      const sp = document.createElement("span");
      sp.className = "sparkle-burst";
      sp.style.left = `${e.clientX - rect.left}px`;
      sp.style.top = `${e.clientY - rect.top}px`;
      media.appendChild(sp);
      setTimeout(() => sp.remove(), 680);
    });
  });

  /* 10c. Real-Time 3D Brilliant-Cut Diamond & Spectral Dispersion Canvas */
  const prismCanvas = document.getElementById("prism-canvas");
  if (prismCanvas) {
    const pctx = prismCanvas.getContext("2d");
    let pw = 0;
    let ph = 0;
    const resizePrism = () => {
      pw = prismCanvas.width = prismCanvas.offsetWidth;
      ph = prismCanvas.height = prismCanvas.offsetHeight;
    };
    resizePrism();
    window.addEventListener("resize", resizePrism);

    const N = 8;
    const verts = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      verts.push([Math.cos(a) * 0.56, -0.52, Math.sin(a) * 0.56]);
    }
    for (let i = 0; i < N; i++) {
      const a = ((i + 0.5) / N) * Math.PI * 2;
      verts.push([Math.cos(a) * 1.0, -0.1, Math.sin(a) * 1.0]);
    }
    verts.push([0, 1.05, 0]); // 16: culet

    // Solid triangular & polygon facets for Painter's Algorithm Fresnel shading
    const faces = [];
    faces.push([0, 1, 2, 3, 4, 5, 6, 7]); // Crown table octagon
    for (let i = 0; i < N; i++) {
      const next = (i + 1) % N;
      faces.push([i, next, 8 + i]); // Crown bezel/star facet
      faces.push([next, 8 + next, 8 + i]); // Crown upper girdle
      faces.push([8 + i, 8 + next, 16]); // Pavilion main facet
    }

    let targetRx = 0.35;
    let targetRy = 0;
    let rx = 0.35;
    let ry = 0;
    let pointerOver = false;

    prismCanvas.addEventListener("pointermove", (e) => {
      pointerOver = true;
      const r = prismCanvas.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      targetRy = nx * 2.6;
      targetRx = 0.35 - ny * 1.4;
    });
    prismCanvas.addEventListener("pointerleave", () => {
      pointerOver = false;
    });

    const renderPrism = () => {
      pctx.clearRect(0, 0, pw, ph);
      if (!pointerOver) targetRy += 0.008;
      rx += (targetRx - rx) * 0.08;
      ry += (targetRy - ry) * 0.08;

      const cx = pw / 2;
      const cy = ph / 2;
      const scale = Math.min(pw, ph) * 0.33;

      const cosY = Math.cos(ry), sinY = Math.sin(ry);
      const cosX = Math.cos(rx), sinX = Math.sin(rx);

      const proj = verts.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const persp = 3.2 / (3.2 + z2);
        return [cx + x1 * scale * persp, cy + y2 * scale * persp, z2, x1, y2];
      });

      // Spectral dispersion rays from diamond center
      const rayCount = 9;
      const colors = [
        "rgba(184,204,245,0.13)",
        "rgba(147,197,253,0.11)",
        "rgba(196,181,253,0.11)",
        "rgba(238,244,255,0.15)",
      ];
      for (let i = 0; i < rayCount; i++) {
        const ang = ry * 0.7 + (i / rayCount) * Math.PI * 2;
        const len = Math.max(pw, ph) * 0.45;
        pctx.beginPath();
        pctx.moveTo(cx, cy);
        pctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
        pctx.strokeStyle = colors[i % colors.length];
        pctx.lineWidth = 1.2;
        pctx.stroke();
      }

      // Depth-sorted solid Fresnel-shaded facets
      const sorted = faces
        .map((idxs, fi) => {
          const avgZ = idxs.reduce((s, idx) => s + proj[idx][2], 0) / idxs.length;
          return { idxs, avgZ, fi };
        })
        .sort((a, b) => b.avgZ - a.avgZ);

      for (const { idxs, avgZ, fi } of sorted) {
        const p0 = proj[idxs[0]];
        const p1 = proj[idxs[1]];
        const p2 = proj[idxs[2]];
        const ax = p1[3] - p0[3], ay = p1[4] - p0[4], az = p1[2] - p0[2];
        const bx = p2[3] - p0[3], by = p2[4] - p0[4], bz = p2[2] - p0[2];
        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        const lenN = Math.hypot(nx, ny, nz) || 1;
        // Lunar light vector from top-left-front
        const spec = Math.max(0, (-0.45 * nx - 0.65 * ny - 0.61 * nz) / lenN);
        const hueShift = (fi * 19 + ry * 35) % 40;
        const r = Math.round(150 + spec * 105);
        const g = Math.round(175 + spec * 75);
        const b = Math.round(230 + Math.min(25, hueShift * 0.6));
        const fillAlpha = (0.08 + spec * 0.34 - avgZ * 0.04).toFixed(2);

        pctx.beginPath();
        pctx.moveTo(p0[0], p0[1]);
        for (let k = 1; k < idxs.length; k++) {
          pctx.lineTo(proj[idxs[k]][0], proj[idxs[k]][1]);
        }
        pctx.closePath();
        pctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.max(0.05, Math.min(0.58, fillAlpha))})`;
        pctx.fill();
        pctx.strokeStyle = `rgba(226, 238, 255, ${(0.22 + spec * 0.58).toFixed(2)})`;
        pctx.lineWidth = avgZ < 0 ? 1.35 : 0.75;
        pctx.stroke();
      }

      // Vertex sparkle nodes
      for (const [vx, vy, vz] of proj) {
        if (vz < 0.1) {
          pctx.beginPath();
          pctx.arc(vx, vy, 2.1, 0, Math.PI * 2);
          pctx.fillStyle = "rgba(255, 255, 255, 0.92)";
          pctx.fill();
        }
      }

      requestAnimationFrame(renderPrism);
    };
    requestAnimationFrame(renderPrism);
  }

  /* 10d. Inertia Horizontal Couture Runway */
  const runwayViewport = document.getElementById("runway-viewport");
  const runwayTrack = document.getElementById("runway-track");
  if (runwayViewport && runwayTrack) {
    let isDown = false;
    let startX = 0;
    let pos = 0;
    let vel = 0;

    const clampPos = (val) => {
      const maxDrag = Math.max(0, runwayTrack.scrollWidth - runwayViewport.clientWidth + 40);
      return Math.max(-maxDrag, Math.min(0, val));
    };

    runwayViewport.addEventListener("pointerdown", (e) => {
      isDown = true;
      startX = e.clientX;
      vel = 0;
      runwayViewport.setPointerCapture?.(e.pointerId);
    });
    runwayViewport.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      startX = e.clientX;
      vel = dx;
      pos = clampPos(pos + dx);
    });
    const endDrag = () => {
      isDown = false;
    };
    runwayViewport.addEventListener("pointerup", endDrag);
    runwayViewport.addEventListener("pointercancel", endDrag);

    const animateRunway = () => {
      if (!isDown && Math.abs(vel) > 0.15) {
        pos = clampPos(pos + vel);
        vel *= 0.93;
      } else if (!isDown) {
        vel = 0;
      }
      const skew = Math.max(-6, Math.min(6, vel * 0.16));
      runwayTrack.style.transform = `translate3d(${pos.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      requestAnimationFrame(animateRunway);
    };
    requestAnimationFrame(animateRunway);
  }

  /* 11. Interactive 3D Bespoke Ring Studio */
  const METALS = {
    yellow: { label: "22K YELLOW GOLD", base: [188, 142, 46], hi: [255, 232, 162], dark: [68, 46, 10] },
    rose: { label: "18K ROSE GOLD", base: [198, 118, 96], hi: [255, 212, 196], dark: [78, 36, 28] },
    platinum: { label: "950 PLATINUM", base: [175, 190, 214], hi: [255, 255, 255], dark: [58, 68, 88] },
  };
  const GEMS = {
    diamond: { label: "D-FLAWLESS DIAMOND", base: [215, 232, 255], hi: [255, 255, 255], rim: [147, 197, 253] },
    emerald: { label: "COLOMBIAN MUZO EMERALD", base: [16, 145, 92], hi: [190, 255, 224], rim: [6, 78, 59] },
    ruby: { label: "BURMESE PIGEON-BLOOD RUBY", base: [198, 24, 62], hi: [255, 196, 210], rim: [110, 10, 36] },
    sapphire: { label: "CEYLON ROYAL SAPPHIRE", base: [34, 88, 216], hi: [204, 228, 255], rim: [20, 44, 120] },
  };
  const CUTS = {
    emerald: { label: "STEP EMERALD CUT", rx: 0.44, rz: 0.32, oct: true },
    asscher: { label: "ROYAL ASSCHER CUT", rx: 0.38, rz: 0.38, oct: true },
    marquise: { label: "MARQUISE NAVETTE CUT", rx: 0.52, rz: 0.24, oct: false },
  };

  let currentMetal = "yellow";
  let currentGem = "diamond";
  let currentCut = "emerald";
  let currentCarat = 3.0;
  let autoSpin3D = true;

  const updateBespoke = () => {
    const m = METALS[currentMetal];
    const g = GEMS[currentGem];
    const c = CUTS[currentCut];
    const readout = document.getElementById("bespoke-readout");
    if (readout) {
      readout.innerHTML = `<span>${m.label}</span><span>&bull;</span><span>${g.label}</span><span>&bull;</span><span>${c.label}</span>`;
    }
  };

  const ringCanvas = document.getElementById("bespoke-3d-canvas");
  if (ringCanvas) {
    const rctx = ringCanvas.getContext("2d");
    let rw = 0;
    let rh = 0;
    const resizeRing = () => {
      rw = ringCanvas.width = ringCanvas.offsetWidth;
      rh = ringCanvas.height = ringCanvas.offsetHeight;
    };
    resizeRing();
    window.addEventListener("resize", resizeRing);

    let rotX = 0.42;
    let rotY = 0.55;
    let dragging3D = false;
    let lastX3D = 0;
    let lastY3D = 0;

    ringCanvas.addEventListener("pointerdown", (e) => {
      dragging3D = true;
      lastX3D = e.clientX;
      lastY3D = e.clientY;
      ringCanvas.setPointerCapture?.(e.pointerId);
    });
    ringCanvas.addEventListener("pointermove", (e) => {
      if (!dragging3D) return;
      rotY += (e.clientX - lastX3D) * 0.012;
      rotX = Math.max(-1.25, Math.min(1.25, rotX + (e.clientY - lastY3D) * 0.01));
      lastX3D = e.clientX;
      lastY3D = e.clientY;
    });
    const end3D = () => { dragging3D = false; };
    ringCanvas.addEventListener("pointerup", end3D);
    ringCanvas.addEventListener("pointercancel", end3D);

    const spinBtn = document.getElementById("btn-3d-spin");
    spinBtn?.addEventListener("click", () => {
      autoSpin3D = !autoSpin3D;
      spinBtn.classList.toggle("active", autoSpin3D);
      spinBtn.setAttribute("aria-pressed", String(autoSpin3D));
      spinBtn.textContent = autoSpin3D ? "Auto-Spin: On" : "Auto-Spin: Paused";
    });

    const U_STEPS = 32;
    const V_STEPS = 12;
    const R_BAND = 0.88;
    const r_TUBE = 0.135;

    const buildGemMesh = (cutKey, s) => {
      const cfg = CUTS[cutKey];
      const rxG = cfg.rx * s;
      const rzG = cfg.rz * s;
      const ySeat = -R_BAND - 0.18;
      const yGirdle = ySeat - 0.14 * s;
      const yTable = ySeat - 0.28 * s;
      const yCulet = ySeat + 0.12 * s;

      const ringPts = (scaleX, scaleZ, y) => {
        if (cfg.oct) {
          const pts = [];
          const angles = [0.32, 1.25, 1.89, 2.82, 3.46, 4.39, 5.03, 5.96];
          for (const a of angles) pts.push([Math.cos(a) * scaleX, y, Math.sin(a) * scaleZ]);
          return pts;
        }
        const pts = [];
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const pinch = 1 - 0.22 * Math.abs(Math.sin(a));
          pts.push([Math.cos(a) * scaleX, y, Math.sin(a) * scaleZ * pinch]);
        }
        return pts;
      };

      const table = ringPts(rxG * 0.64, rzG * 0.64, yTable);
      const girdle = ringPts(rxG, rzG, yGirdle);
      const culet = [0, yCulet, 0];
      const gemPolys = [];
      gemPolys.push({ pts: table, type: "gem", specBoost: 0.25 });
      for (let i = 0; i < 8; i++) {
        const n = (i + 1) % 8;
        gemPolys.push({ pts: [table[i], table[n], girdle[n], girdle[i]], type: "gem", specBoost: 0.1 });
        gemPolys.push({ pts: [girdle[i], girdle[n], culet], type: "gem", specBoost: 0 });
      }
      return { gemPolys, rxG, rzG, ySeat, yGirdle };
    };

    const render3DRing = () => {
      if (ringCanvas.offsetWidth && (rw !== ringCanvas.offsetWidth || rh !== ringCanvas.offsetHeight)) {
        resizeRing();
      }
      if (!rw || !rh) {
        requestAnimationFrame(render3DRing);
        return;
      }
      rctx.clearRect(0, 0, rw, rh);
      if (autoSpin3D && !dragging3D) rotY += 0.0085;

      const cx = rw / 2;
      const cy = rh * 0.56;
      const camScale = Math.min(rw, rh) * 0.42;

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const xform = ([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const p = 3.6 / (3.6 + z2);
        return [cx + x1 * camScale * p, cy + y2 * camScale * p, z2, x1, y2];
      };

      const polys = [];
      // 1. Torus Band Quads
      for (let i = 0; i < U_STEPS; i++) {
        const u0 = (i / U_STEPS) * Math.PI * 2;
        const u1 = ((i + 1) / U_STEPS) * Math.PI * 2;
        for (let j = 0; j < V_STEPS; j++) {
          const v0 = (j / V_STEPS) * Math.PI * 2;
          const v1 = ((j + 1) / V_STEPS) * Math.PI * 2;
          const pt = (u, v) => {
            const rad = R_BAND + r_TUBE * Math.cos(v);
            return [rad * Math.cos(u), rad * Math.sin(u), r_TUBE * Math.sin(v)];
          };
          polys.push({
            pts: [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)],
            type: "metal",
            specBoost: 0,
          });
        }
      }

      // 2. Center Gemstone + 4 Cathedral Prongs
      const gemScale = 0.78 + ((currentCarat - 1.5) / 3.5) * 0.46;
      const { gemPolys, rxG, rzG, ySeat, yGirdle } = buildGemMesh(currentCut, gemScale);
      polys.push(...gemPolys);

      const prongOffsets = [
        [rxG * 0.72, rzG * 0.72],
        [-rxG * 0.72, rzG * 0.72],
        [-rxG * 0.72, -rzG * 0.72],
        [rxG * 0.72, -rzG * 0.72],
      ];
      for (const [px, pz] of prongOffsets) {
        const w = 0.045;
        const yb = ySeat + 0.14;
        const yt = yGirdle - 0.03;
        polys.push({
          pts: [[px - w, yb, pz], [px + w, yb, pz], [px + w * 0.7, yt, pz], [px - w * 0.7, yt, pz]],
          type: "metal",
          specBoost: 0.15,
        });
      }

      // Transform & depth-sort all faces
      const projected = polys.map((poly) => {
        const tpts = poly.pts.map(xform);
        const avgZ = tpts.reduce((s, p) => s + p[2], 0) / tpts.length;
        return { ...poly, tpts, avgZ };
      });
      projected.sort((a, b) => b.avgZ - a.avgZ);

      const mCol = METALS[currentMetal];
      const gCol = GEMS[currentGem];

      for (const { tpts, type, specBoost } of projected) {
        const p0 = tpts[0], p1 = tpts[1], p2 = tpts[2];
        const ax = p1[3] - p0[3], ay = p1[4] - p0[4], az = p1[2] - p0[2];
        const bx = p2[3] - p0[3], by = p2[4] - p0[4], bz = p2[2] - p0[2];
        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        const lenN = Math.hypot(nx, ny, nz) || 1;
        const ndotl = Math.max(0, (-0.42 * nx - 0.72 * ny - 0.55 * nz) / lenN);
        const spec = Math.pow(ndotl, 6);

        rctx.beginPath();
        rctx.moveTo(p0[0], p0[1]);
        for (let k = 1; k < tpts.length; k++) rctx.lineTo(tpts[k][0], tpts[k][1]);
        rctx.closePath();

        if (type === "metal") {
          const t = Math.min(1, ndotl * 0.78 + spec * 0.75 + specBoost);
          const r = Math.round(mCol.dark[0] + (mCol.base[0] - mCol.dark[0]) * ndotl + (mCol.hi[0] - mCol.base[0]) * spec);
          const g = Math.round(mCol.dark[1] + (mCol.base[1] - mCol.dark[1]) * ndotl + (mCol.hi[1] - mCol.base[1]) * spec);
          const b = Math.round(mCol.dark[2] + (mCol.base[2] - mCol.dark[2]) * ndotl + (mCol.hi[2] - mCol.base[2]) * spec);
          rctx.fillStyle = `rgb(${Math.min(255, r)}, ${Math.min(255, g)}, ${Math.min(255, b)})`;
          rctx.fill();
          if (t > 0.75) {
            rctx.strokeStyle = `rgba(${mCol.hi[0]}, ${mCol.hi[1]}, ${mCol.hi[2]}, 0.35)`;
            rctx.lineWidth = 0.6;
            rctx.stroke();
          }
        } else {
          const dSpec = Math.min(1, ndotl * 0.65 + Math.pow(ndotl, 3) * 0.8 + specBoost);
          const r = Math.round(gCol.rim[0] + (gCol.base[0] - gCol.rim[0]) * ndotl + (gCol.hi[0] - gCol.base[0]) * dSpec);
          const g = Math.round(gCol.rim[1] + (gCol.base[1] - gCol.rim[1]) * ndotl + (gCol.hi[1] - gCol.base[1]) * dSpec);
          const b = Math.round(gCol.rim[2] + (gCol.base[2] - gCol.rim[2]) * ndotl + (gCol.hi[2] - gCol.base[2]) * dSpec);
          rctx.fillStyle = `rgba(${Math.min(255, r)}, ${Math.min(255, g)}, ${Math.min(255, b)}, 0.92)`;
          rctx.fill();
          rctx.strokeStyle = `rgba(255, 255, 255, ${(0.28 + dSpec * 0.58).toFixed(2)})`;
          rctx.lineWidth = 0.9;
          rctx.stroke();
        }
      }

      // 3. Subtle Pavé Accent Sparkles along shoulders
      const paveAngles = [-1.18, -1.04, -0.9, -2.24, -2.1, -1.96];
      for (const a of paveAngles) {
        const [sx, sy, sz] = xform([R_BAND * Math.cos(a), R_BAND * Math.sin(a), r_TUBE * 0.82]);
        if (sz < 0.25) {
          rctx.beginPath();
          rctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
          rctx.fillStyle = "rgba(255, 255, 255, 0.9)";
          rctx.fill();
        }
      }

      requestAnimationFrame(render3DRing);
    };
    requestAnimationFrame(render3DRing);
  }

  document.querySelectorAll("#metal-options .swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#metal-options .swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentMetal = btn.dataset.metal;
      updateBespoke();
      playChime(783.99);
    });
  });

  document.querySelectorAll("#gem-options .swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#gem-options .swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentGem = btn.dataset.gem;
      updateBespoke();
      playChime(1046.5);
    });
  });

  document.querySelectorAll("#cut-options .swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#cut-options .swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCut = btn.dataset.cut;
      updateBespoke();
      playChime(1174.66);
    });
  });

  /* 12. Web Audio Crystalline Chime (Opt-In) */
  let soundEnabled = false;
  let audioCtx = null;
  const soundBtn = document.getElementById("sound-btn");
  const soundLabel = document.getElementById("sound-label");

  const playChime = (freq = 880) => {
    if (!soundEnabled) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.35);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    } catch (_) {}
  };

  soundBtn?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundBtn.classList.toggle("active", soundEnabled);
    soundBtn.setAttribute("aria-pressed", String(soundEnabled));
    if (soundLabel) soundLabel.textContent = soundEnabled ? "Sound On" : "Sound Off";
    if (soundEnabled) playChime(1046.5);
  });

  /* 13. Blueprint-to-Masterpiece Drag Slider */
  const compareStage = document.getElementById("compare-stage");
  const compareOverlay = document.getElementById("compare-overlay");
  const compareHandle = document.getElementById("compare-handle");

  if (compareStage && compareOverlay && compareHandle) {
    let dragging = false;
    let pct = 48;

    const setCompare = (nextPct) => {
      pct = Math.max(5, Math.min(95, nextPct));
      compareOverlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      compareHandle.style.left = `${pct}%`;
      compareHandle.setAttribute("aria-valuenow", String(Math.round(pct)));
    };

    const updateFromClientX = (clientX) => {
      const rect = compareStage.getBoundingClientRect();
      setCompare(((clientX - rect.left) / rect.width) * 100);
    };

    compareStage.addEventListener("pointerdown", (e) => {
      dragging = true;
      compareStage.setPointerCapture?.(e.pointerId);
      updateFromClientX(e.clientX);
    });
    window.addEventListener("pointermove", (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    window.addEventListener("pointerup", () => {
      dragging = false;
    });
    compareHandle.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") setCompare(pct - 4);
      if (e.key === "ArrowRight") setCompare(pct + 4);
    });
  }

  /* 14. Carat Weight & Inner-Band Engraving */
  const caratSlider = document.getElementById("carat-slider");
  const caratVal = document.getElementById("carat-val");
  const gemGroup = document.getElementById("gem-shape-group");
  const engraveInput = document.getElementById("engrave-input");
  const engraveSvg = document.getElementById("engrave-svg-text");

  caratSlider?.addEventListener("input", () => {
    currentCarat = parseFloat(caratSlider.value);
    if (caratVal) caratVal.textContent = `${currentCarat.toFixed(2).replace(/\.00$/, ".0")} ct`;
    playChime(987.77);
  });

  engraveInput?.addEventListener("input", () => {
    if (engraveSvg) {
      engraveSvg.textContent = engraveInput.value.trim() || "Maison Aurelia";
    }
  });

  const commissionBtn = document.getElementById("commission-btn");
  const commissionFeedback = document.getElementById("commission-feedback");
  const holoDossier = document.getElementById("holo-dossier");
  const holoCard = document.getElementById("holo-card");
  const holoSheen = document.getElementById("holo-sheen");

  commissionBtn?.addEventListener("click", () => {
    const m = METALS[currentMetal].label;
    const g = GEMS[currentGem].label;
    const c = CUTS[currentCut].label;
    const ct = caratSlider ? `${parseFloat(caratSlider.value).toFixed(1)} CT` : "3.0 CT";
    const eng = engraveInput?.value.trim() || "Maison Aurelia";

    const titleEl = document.getElementById("holo-title");
    const subEl = document.getElementById("holo-sub");
    if (titleEl) titleEl.textContent = `${m} \u00B7 ${g}`;
    if (subEl) subEl.textContent = `${c} \u00B7 ${ct} \u00B7 ENGRAVED: "${eng}"`;
    if (holoDossier) holoDossier.hidden = false;
    if (commissionFeedback) {
      commissionFeedback.textContent = "Holographic Atelier Dossier minted below. Tilt card to inspect foil.";
    }
    playChime(1318.5);
  });

  if (holoCard && holoSheen) {
    holoCard.addEventListener("pointermove", (e) => {
      const r = holoCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      holoCard.style.transform = `rotateX(${((0.5 - py) * 14).toFixed(2)}deg) rotateY(${((px - 0.5) * 16).toFixed(2)}deg)`;
      holoSheen.style.transform = `translate(${((px - 0.5) * 40).toFixed(1)}%, ${((py - 0.5) * 40).toFixed(1)}%)`;
    });
    holoCard.addEventListener("pointerleave", () => {
      holoCard.style.transform = "";
      holoSheen.style.transform = "";
    });
  }
})();
