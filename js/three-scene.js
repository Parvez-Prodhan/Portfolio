/**
 * Lightweight 3D Engine (Zero external dependencies)
 * Palette: Obsidian, Burnished Copper, Champagne Gold & Verdigris
 * 1. Ambient 3D floating constellation depth field (#bg-3d-canvas)
 * 2. Interactive 3D Geodesic Gyroscope + Crystal Core (#hero-3d-object)
 */
(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- 1. Ambient 3D Depth Particle Field ---
  const bgCanvas = document.getElementById("bg-3d-canvas");
  if (bgCanvas) {
    const ctx = bgCanvas.getContext("2d");
    let width = (bgCanvas.width = window.innerWidth);
    let height = (bgCanvas.height = window.innerHeight);

    const particleCount = Math.min(68, Math.floor((width * height) / 23000));
    const particles = Array.from({ length: particleCount }, (_, idx) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * 700 + 120,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      vz: (Math.random() - 0.5) * 0.32,
      radius: Math.random() * 1.8 + 0.8,
      isJade: idx % 4 === 0
    }));

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener("pointermove", (e) => {
      mouseX = (e.clientX / width - 0.5) * 2;
      mouseY = (e.clientY / height - 0.5) * 2;
    });

    window.addEventListener("resize", () => {
      width = bgCanvas.width = window.innerWidth;
      height = bgCanvas.height = window.innerHeight;
    });

    function renderBg() {
      ctx.clearRect(0, 0, width, height);
      const focal = 420;
      const projected = [];

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
          if (p.z < 90 || p.z > 840) p.vz *= -1;
          if (Math.abs(p.x) > width * 0.85) p.vx *= -1;
          if (Math.abs(p.y) > height * 0.85) p.vy *= -1;
        }

        const px = p.x - mouseX * 42;
        const py = p.y - mouseY * 42;
        const scale = focal / (focal + p.z);
        const sx = width * 0.5 + px * scale;
        const sy = height * 0.5 + py * scale;
        projected.push({ sx, sy, scale, z: p.z, r: p.radius * scale, isJade: p.isJade });
      }

      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.13;
            ctx.strokeStyle = `rgba(232, 139, 76, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (const pt of projected) {
        const alpha = Math.max(0.16, Math.min(0.75, 1 - pt.z / 900));
        ctx.fillStyle = pt.isJade
          ? `rgba(54, 181, 157, ${alpha.toFixed(3)})`
          : `rgba(243, 192, 124, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(0.9, pt.r * 1.35), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(renderBg);
      }
    }

    renderBg();
  }

  // --- 2. Interactive 3D Geodesic Gyroscope & Crystal Core ---
  const heroCanvas = document.getElementById("hero-3d-object");
  const stage = document.getElementById("sculpture-stage");
  if (!heroCanvas || !stage) return;

  const hCtx = heroCanvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 460;
  heroCanvas.width = size * dpr;
  heroCanvas.height = size * dpr;
  hCtx.scale(dpr, dpr);

  // Outer Dodecahedron-inspired Geodesic Shell (Icosahedron)
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVertices = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: (x / len) * 0.94, y: (y / len) * 0.94, z: (z / len) * 0.94 };
  });

  const edges = [];
  for (let i = 0; i < rawVertices.length; i++) {
    for (let j = i + 1; j < rawVertices.length; j++) {
      const a = rawVertices[i];
      const b = rawVertices[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (dist < 1.1) edges.push([i, j]);
    }
  }

  // Inner Octahedron Crystal Core
  const crystalVerts = [
    { x: 0, y: 0.56, z: 0 },
    { x: 0, y: -0.56, z: 0 },
    { x: 0.44, y: 0, z: 0 },
    { x: -0.44, y: 0, z: 0 },
    { x: 0, y: 0, z: 0.44 },
    { x: 0, y: 0, z: -0.44 }
  ];
  const crystalEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];

  // Dual tilted gyroscope rings
  function makeRing(radius, tiltX, tiltZ, count = 56) {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      let x = Math.cos(a) * radius;
      let y = Math.sin(a) * radius;
      let z = 0;
      // tilt around X
      const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
      const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
      // tilt around Z
      const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
      const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
      pts.push({ x: x2, y: y2, z: z1 });
    }
    return pts;
  }

  const outerRing = makeRing(1.36, 1.15, 0.35);
  const innerRing = makeRing(1.18, -0.9, -0.5);

  let rotX = 0.35;
  let rotY = 0.55;
  let velX = 0.0022;
  let velY = 0.0042;
  let dragging = false;
  let lastPointer = { x: 0, y: 0 };

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastPointer = { x: e.clientX, y: e.clientY };
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (dragging) {
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      rotY += dx * 0.01;
      rotX += dy * 0.01;
      velY = dx * 0.002;
      velX = dy * 0.002;
      lastPointer = { x: e.clientX, y: e.clientY };
    } else {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      velY = 0.0025 + nx * 0.008;
      velX = 0.0012 + ny * 0.006;
    }
  });

  stage.addEventListener("pointerup", () => {
    dragging = false;
  });

  function rotatePoint(pt, ax, ay) {
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);
    const x1 = pt.x * cosY - pt.z * sinY;
    const z1 = pt.x * sinY + pt.z * cosY;

    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const y2 = pt.y * cosX - z1 * sinX;
    const z2 = pt.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  }

  function project(pt, scale = 128) {
    const camDist = 3.9;
    const factor = camDist / (camDist - pt.z);
    return {
      x: size / 2 + pt.x * scale * factor,
      y: size / 2 + pt.y * scale * factor,
      z: pt.z,
      factor
    };
  }

  function drawRing(points, ax, ay, strokeColor, lineWidth) {
    const proj = points.map((p) => project(rotatePoint(p, ax, ay)));
    hCtx.beginPath();
    proj.forEach((pt, idx) => {
      if (idx === 0) hCtx.moveTo(pt.x, pt.y);
      else hCtx.lineTo(pt.x, pt.y);
    });
    hCtx.closePath();
    hCtx.strokeStyle = strokeColor;
    hCtx.lineWidth = lineWidth;
    hCtx.stroke();
    return proj[0];
  }

  function drawHero3D() {
    hCtx.clearRect(0, 0, size, size);

    if (!dragging && !prefersReducedMotion) {
      rotX += velX;
      rotY += velY;
      velX *= 0.985;
      velY = velY * 0.985 + 0.0038 * 0.015;
    }

    // Warm copper + jade ambient core glow
    const glow = hCtx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, 175);
    glow.addColorStop(0, "rgba(232, 139, 76, 0.24)");
    glow.addColorStop(0.55, "rgba(54, 181, 157, 0.08)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    hCtx.fillStyle = glow;
    hCtx.fillRect(0, 0, size, size);

    // Gyroscope Rings
    const nodeA = drawRing(outerRing, rotX * 0.65, rotY * 1.15, "rgba(243, 192, 124, 0.28)", 1.3);
    const nodeB = drawRing(innerRing, -rotX * 0.85, rotY * 0.9, "rgba(54, 181, 157, 0.34)", 1.2);

    // Orbital Satellites
    hCtx.fillStyle = "#f3c07c";
    hCtx.beginPath();
    hCtx.arc(nodeA.x, nodeA.y, 4.2, 0, Math.PI * 2);
    hCtx.fill();

    hCtx.fillStyle = "#36b59d";
    hCtx.beginPath();
    hCtx.arc(nodeB.x, nodeB.y, 3.8, 0, Math.PI * 2);
    hCtx.fill();

    // Inner Octahedron Crystal Core
    const projCrystal = crystalVerts.map((v) => project(rotatePoint(v, -rotX * 1.3, -rotY * 1.4)));
    for (const [i, j] of crystalEdges) {
      const a = projCrystal[i];
      const b = projCrystal[j];
      hCtx.strokeStyle = "rgba(54, 181, 157, 0.45)";
      hCtx.lineWidth = 1.25;
      hCtx.beginPath();
      hCtx.moveTo(a.x, a.y);
      hCtx.lineTo(b.x, b.y);
      hCtx.stroke();
    }

    // Outer Geodesic Wireframe (Copper -> Champagne Gold)
    const projVerts = rawVertices.map((v) => project(rotatePoint(v, rotX, rotY)));
    const sortedEdges = edges
      .map(([i, j]) => ({
        a: projVerts[i],
        b: projVerts[j],
        depth: (projVerts[i].z + projVerts[j].z) / 2
      }))
      .sort((e1, e2) => e1.depth - e2.depth);

    for (const edge of sortedEdges) {
      const alpha = Math.max(0.2, Math.min(0.95, 0.5 + edge.depth * 0.45));
      const grad = hCtx.createLinearGradient(edge.a.x, edge.a.y, edge.b.x, edge.b.y);
      grad.addColorStop(0, `rgba(232, 139, 76, ${alpha.toFixed(2)})`);
      grad.addColorStop(1, `rgba(243, 192, 124, ${alpha.toFixed(2)})`);
      hCtx.strokeStyle = grad;
      hCtx.lineWidth = 1.4 + (edge.depth + 1) * 0.55;
      hCtx.beginPath();
      hCtx.moveTo(edge.a.x, edge.a.y);
      hCtx.lineTo(edge.b.x, edge.b.y);
      hCtx.stroke();
    }

    // Warm Ivory & Copper Vertices
    for (const v of projVerts) {
      const r = 2.6 + (v.z + 1) * 1.35;
      const alpha = Math.max(0.32, Math.min(1, 0.58 + v.z * 0.42));
      hCtx.fillStyle = `rgba(245, 240, 232, ${alpha.toFixed(2)})`;
      hCtx.beginPath();
      hCtx.arc(v.x, v.y, r, 0, Math.PI * 2);
      hCtx.fill();
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(drawHero3D);
    }
  }

  drawHero3D();
})();
