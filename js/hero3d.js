/* ==========================================================
   Hero 3D — Ví Cơ Khí Quạt Thẻ (Nhôm 6061-T6 68×102mm + Lõi PA-CF In 3D)
   Bám sát thiết kế CAD V3 Pro / V4 trong 100tr:
   - Dáng đứng 68 × 102 × 11,6 mm, bo góc R6, vát cạnh kim cương, 4 ốc Inox M3.
   - Đáy kín liền mạch, đỉnh khoét rãnh hình thang, 5 thẻ xòe bậc thang thẳng đứng.
   - Nút bấm cò nhả chốt bên hông phải, lõi PA-CF đổi màu theo chấm chọn.
   ========================================================== */
(async () => {
  const stage = document.getElementById("stage");
  const canvas = document.getElementById("hero3d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fallback = () => stage.classList.add("is-fallback");

  try {
    const THREE = await import("three");
    const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200);
    const key = new THREE.DirectionalLight(0xffffff, 1.55);
    key.position.set(-4, 10, 7);
    scene.add(key);

    /* ---------- Kích thước chuẩn theo CAD (đơn vị cm = mm / 10) ---------- */
    const W = 6.8, D = 10.2, R = 0.60;
    const PLATE = 0.30, CORE = 0.56;
    const CARD_W = 5.40, CARD_D = 8.56, CARD_T = 0.08;

    const roundedRect = (w, d, r) => {
      const s = new THREE.Shape(), x = -w / 2, y = -d / 2;
      s.moveTo(x + r, y);
      s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
      s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
      s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r);
      s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
      return s;
    };

    // Biên dạng 2 tấm ốp Nhôm 6061-T6 (đáy -D/2 kín liền mạch, đỉnh +D/2 khoét rãnh hình thang)
    const plateShape = (() => {
      const s = new THREE.Shape(), hw = W / 2, hd = D / 2, r = R;
      s.moveTo(-hw + r, -hd);
      s.lineTo(hw - r, -hd); s.quadraticCurveTo(hw, -hd, hw, -hd + r);
      s.lineTo(hw, hd - r); s.quadraticCurveTo(hw, hd, hw - r, hd);
      s.lineTo(1.90, hd);
      s.lineTo(1.40, hd - 0.50);
      s.lineTo(-1.40, hd - 0.50);
      s.lineTo(-1.90, hd);
      s.lineTo(-hw + r, hd); s.quadraticCurveTo(-hw, hd, -hw, hd - r);
      s.lineTo(-hw, -hd + r); s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
      return s;
    })();

    const extrude = (shape, depth, bevel) => {
      const b = bevel || 0;
      const g = new THREE.ExtrudeGeometry(shape, {
        depth: Math.max(0.01, depth - 2 * b),
        curveSegments: 24,
        bevelEnabled: b > 0,
        bevelThickness: b,
        bevelSize: b,
        bevelSegments: 2
      });
      g.rotateX(-Math.PI / 2);
      if (b > 0) g.translate(0, b, 0);
      return g;
    };

    /* ---------- Vân nhôm 6061 xước mờ Satin + khắc chữ chuẩn GiaHao One ---------- */
    const makeBrushedTex = (engraved) => {
      const c = document.createElement("canvas");
      c.width = 680; c.height = 1020;
      const g = c.getContext("2d");
      g.fillStyle = "#d8dbe0";
      g.fillRect(0, 0, c.width, c.height);
      for (let i = 0; i < 3200; i++) {
        const x = Math.random() * c.width;
        const y = Math.random() * c.height;
        const l = 120 + Math.random() * 520;
        const v = 194 + Math.random() * 50;
        g.strokeStyle = `rgba(${v},${v},${v + 4},${0.08 + Math.random() * 0.12})`;
        g.lineWidth = 0.6 + Math.random() * 0.9;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + l); g.stroke();
      }
      if (engraved) {
        g.font = "600 34px Inter, -apple-system, Helvetica, Arial, sans-serif";
        g.textAlign = "right";
        g.fillStyle = "rgba(52,55,62,.82)";
        g.fillText("GiaHao One", c.width - 78, c.height - 76);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      t.repeat.set(1 / W, 1 / D);
      t.offset.set(0.5, 0.5);
      return t;
    };

    // Texture cho thẻ đứng (5 bậc chồng dọc thấy rõ tên từng thẻ ở cạnh đỉnh)
    const makeCardTex = (title, accent) => {
      const c = document.createElement("canvas");
      c.width = 360; c.height = 570;
      const g = c.getContext("2d");
      g.fillStyle = accent === "gold" ? "#262523" : "#222429";
      g.fillRect(0, 0, c.width, c.height);
      g.fillStyle = accent === "gold" ? "rgba(232,196,118,.88)" : "rgba(255,255,255,.78)";
      g.font = "700 18px Inter, -apple-system, sans-serif";
      g.fillText(title, 24, 34);
      if (accent === "gold") {
        g.fillStyle = "rgba(232,196,118,.32)";
        g.fillRect(24, 52, c.width - 48, 2);
      } else if (accent === "mc") {
        g.fillStyle = "#eb5757";
        g.beginPath(); g.arc(c.width - 54, 28, 11, 0, Math.PI * 2); g.fill();
        g.fillStyle = "rgba(242,153,74,.9)";
        g.beginPath(); g.arc(c.width - 39, 28, 11, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = "rgba(218,186,112,.55)";
      g.fillRect(36, 175, 58, 44);
      g.font = "600 16px Inter, -apple-system, sans-serif";
      g.fillStyle = "rgba(255,255,255,.32)";
      g.fillText("GIAHAO ONE", 24, c.height - 32);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.repeat.set(1 / CARD_W, 1 / CARD_D);
      t.offset.set(0.5, 0.5);
      return t;
    };

    const aluTop = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: makeBrushedTex(true), metalness: 0.90, roughness: 0.27, clearcoat: 0.25 });
    const aluBot = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: makeBrushedTex(false), metalness: 0.90, roughness: 0.30 });
    const startHex = (window.HERO_COLORS && window.HERO_COLORS[0].hex) || "#c8643b";
    const coreMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(startHex), roughness: 0.54, metalness: 0.04, sheen: 0.3 });
    const triggerMat = new THREE.MeshPhysicalMaterial({ color: 0xd94326, roughness: 0.32, metalness: 0.65 });
    const screwMat = new THREE.MeshStandardMaterial({ color: 0xc2c6ce, metalness: 0.95, roughness: 0.20 });
    const boreMat = new THREE.MeshStandardMaterial({ color: 0x3b3e46, metalness: 0.55, roughness: 0.45 });

    const pivot = new THREE.Group();
    scene.add(pivot);

    const wallet = new THREE.Group();
    pivot.add(wallet);

    // Ốp nhôm dưới + Khung lõi giữa PA-CF + Ốp nhôm trên (tổng dày 11,6 mm)
    const bottom = new THREE.Mesh(extrude(plateShape, PLATE, 0.045), aluBot);
    bottom.position.y = 0;

    const core = new THREE.Mesh(extrude(roundedRect(W - 0.16, D - 0.16, R * 0.88), CORE, 0.02), coreMat);
    core.position.set(0, PLATE, 0);

    // Nút bấm cò V3 Pro ở hông phải phía dưới (x = +W/2, z = +D/2 - 1.95)
    const triggerGroup = new THREE.Group();
    const triggerBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, CORE - 0.10, 1.45), triggerMat);
    triggerGroup.add(triggerBase);
    for (let r = -2; r <= 2; r++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.06, CORE - 0.16, 0.10), triggerMat);
      rib.position.set(0.16, 0, r * 0.24);
      triggerGroup.add(rib);
    }
    triggerGroup.position.set(W / 2 + 0.04, PLATE + CORE * 0.5, D / 2 - 1.95);

    const top = new THREE.Mesh(extrude(plateShape, PLATE, 0.045), aluTop);
    top.position.y = PLATE + CORE;
    wallet.add(bottom, core, triggerGroup, top);

    // 4 ốc Inox M3 Counterbore ở 4 góc
    const boreGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.014, 24);
    const screwGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.024, 24);
    const hexGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.028, 6);
    const sx = W / 2 - 0.48, sz = D / 2 - 0.62;
    [[-sx, -sz], [sx, -sz], [-sx, sz], [sx, sz]].forEach(([px, pz]) => {
      const bore = new THREE.Mesh(boreGeo, boreMat);
      bore.position.set(px, PLATE * 2 + CORE + 0.002, pz);
      const head = new THREE.Mesh(screwGeo, screwMat);
      head.position.set(px, PLATE * 2 + CORE + 0.008, pz);
      const socket = new THREE.Mesh(hexGeo, boreMat);
      socket.position.set(px, PLATE * 2 + CORE + 0.012, pz);
      wallet.add(bore, head, socket);
    });

    // Bộ 5 thẻ xếp bậc thang dọc (trượt thẳng từ đáy kín lên khe đỉnh -Z)
    const cardSpecs = [
      ["VIP ACCESS", "gold"],
      ["PLATINUM CARD", false],
      ["DEBIT CARD", false],
      ["CREDIT CARD", "mc"],
      ["MEMBERSHIP", false]
    ];
    const cardGeo = extrude(roundedRect(CARD_W, CARD_D, 0.30), CARD_T, 0.01);
    const zRest = -0.35;
    const cards = cardSpecs.map(([label, accent], i) => {
      const holder = new THREE.Group();
      holder.position.set(0, PLATE + 0.03 + i * (CARD_T + 0.025), zRest);
      const cMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff, map: makeCardTex(label, accent),
        roughness: 0.42, metalness: 0.10, clearcoat: 0.48, clearcoatRoughness: 0.3
      });
      const mesh = new THREE.Mesh(cardGeo, cMat);
      holder.add(mesh);
      wallet.add(holder);
      return holder;
    });

    // Nghiêng nhẹ để phô diễn trọn thân nhôm vát cạnh, nút bấm cò hông & 5 thẻ xòe đứng
    wallet.position.set(0, -(PLATE + CORE * 0.5), 0.55);
    wallet.rotation.x = 0.42;
    wallet.rotation.z = -0.08;

    // Bóng đổ mềm dưới đáy
    const shadowTex = (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      const g = c.getContext("2d");
      const grd = g.createRadialGradient(128, 128, 18, 128, 128, 128);
      grd.addColorStop(0, "rgba(0,0,0,.28)");
      grd.addColorStop(0.55, "rgba(0,0,0,.09)");
      grd.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(c);
    })();
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 15),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.6;
    scene.add(shadow);

    /* ---------- Canh khung hình theo kích thước màn hình ---------- */
    const resize = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const dist = 21.0 * Math.max(1, 1.38 / camera.aspect);
      camera.position.set(0, dist * 0.42, dist * 0.90);
      camera.lookAt(0, 0.25, -0.35);
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(stage);
    resize();

    /* ---------- Kéo để xoay & hiệu ứng quán tính ---------- */
    let rotY = -0.34, vel = reduced ? 0 : 0.0022, dragging = false, lastX = 0;
    let tiltX = 0, targetTilt = 0, hover = false;

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      targetTilt = ((e.clientY - r.top) / r.height - 0.5) * 0.22;
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      vel = dx * 0.006;
      rotY += vel;
    });
    const end = () => { dragging = false; };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    stage.addEventListener("pointerenter", () => { hover = true; });
    stage.addEventListener("pointerleave", () => { hover = false; targetTilt = 0; });

    /* ---------- Đổi màu lõi in 3D ---------- */
    const targetColor = new THREE.Color(startHex);
    addEventListener("herocolor", (e) => targetColor.set(e.detail));

    /* ---------- Phóng nhẹ khi cuộn ---------- */
    let scrollP = 0;
    addEventListener("scroll", () => {
      const r = stage.getBoundingClientRect();
      scrollP = Math.min(1, Math.max(0, 1 - r.bottom / (innerHeight + r.height)));
    }, { passive: true });

    let visible = true;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);

    let fan = 0.85;
    let readyMarked = false;
    const clock = new THREE.Clock();

    const tick = () => {
      requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();

      if (!dragging) {
        const idle = reduced ? 0 : Math.sin(t * 0.45) * 0.0020;
        vel += (idle - vel) * 0.04;
        rotY += vel;
      }
      tiltX += (targetTilt - tiltX) * 0.06;
      pivot.rotation.y = rotY;
      pivot.rotation.x = tiltX * 0.42;

      // Hiệu ứng tự phóng 5 thẻ thành 5 bậc thang đứng đều nhau (-Z) + cò bấm nhích nhẹ
      const loop = reduced ? 1 : 0.35 + 0.65 * (0.5 - 0.5 * Math.cos(Math.min(1, Math.max(0, (Math.sin(t * 0.8) + 0.35) * 1.1)) * Math.PI));
      const goal = hover ? 1 : loop;
      fan += (goal - fan) * 0.07;
      cards.forEach((c, i) => {
        const tier = 5 - i;
        c.position.z = zRest - fan * (0.55 * tier);
      });
      triggerGroup.position.x = W / 2 + 0.04 - fan * 0.12;

      const s = 1 + scrollP * 0.1;
      pivot.scale.setScalar(s);
      shadow.scale.setScalar(s);

      coreMat.color.lerp(targetColor, 0.08);
      renderer.render(scene, camera);

      if (!readyMarked) {
        readyMarked = true;
        stage.classList.add("is-3d-ready");
      }
    };
    tick();
  } catch (err) {
    console.warn("3D không khả dụng, dùng ảnh tĩnh:", err);
    fallback();
  }
})();
