(function () {
  const DEFAULT_GIFT_COLORS = {
    gold: { color: '#d97706', ribbonColor: '#fef3c7' },
    royal: { color: '#2563eb', ribbonColor: '#facc15' },
    emerald: { color: '#059669', ribbonColor: '#fde68a' },
    purple: { color: '#7c3aed', ribbonColor: '#f5d0fe' },
    crimson: { color: '#e11d48', ribbonColor: '#ffe4e6' },
    chick: { color: '#eab308', ribbonColor: '#ffffff' }
  };

  function clayMat(color, opts = {}) {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      roughness: opts.roughness ?? 0.26,
      metalness: opts.metalness ?? 0.06,
      clearcoat: opts.clearcoat ?? 0.82,
      clearcoatRoughness: opts.clearcoatRoughness ?? 0.18,
      emissive: new THREE.Color(opts.emissive ?? 0x000000),
      emissiveIntensity: opts.emissiveIntensity ?? 0,
      transparent: opts.transparent ?? false,
      opacity: opts.opacity ?? 1,
      map: opts.map ?? null
    });
  }

  function makeFloorTexture(style) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    if (style === 'wood') {
      ctx.fillStyle = '#9c6b43';
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#aa774e' : '#8e5f39';
        ctx.fillRect(0, i * 44, 512, 42);
        ctx.fillStyle = 'rgba(40,20,5,0.22)';
        ctx.fillRect(0, i * 44 + 41, 512, 2);
      }
    } else if (style === 'grass') {
      const g = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
      g.addColorStop(0, '#629c4f');
      g.addColorStop(1, '#3b662f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.09)' : 'rgba(15,40,10,0.13)';
        ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 7);
      }
    } else if (style === 'striped') {
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#f6f2ea' : '#b91c1c';
        ctx.fillRect(i * 32, 0, 32, 512);
      }
    } else if (style === 'velvet') {
      const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
      g.addColorStop(0, '#2a2252');
      g.addColorStop(1, '#140f2c');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(229, 193, 88, 0.45)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(256, 256, 222, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
      g.addColorStop(0, '#faf9f5');
      g.addColorStop(1, '#e7e4db');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 500; i++) {
        ctx.fillStyle = 'rgba(0,0,0,0.025)';
        ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeKhayamiyaTexture(accentHex) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, 256, 256);
    const cols = ['#facc15', accentHex || '#1d4ed8', '#fef3c7', '#059669'];
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const cx = x * 64 + 32;
        const cy = y * 64 + 32;
        ctx.fillStyle = cols[(x + y) % cols.length];
        ctx.beginPath();
        ctx.moveTo(cx, cy - 26);
        ctx.lineTo(cx + 26, cy);
        ctx.lineTo(cx, cy + 26);
        ctx.lineTo(cx - 26, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fff8dc';
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeCowSpotsTexture(baseHex) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex || '#f8fafc';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#1f2937';
    [
      [52, 65, 34, 24], [180, 90, 42, 30], [110, 180, 38, 28],
      [215, 200, 30, 24], [40, 195, 28, 22], [140, 45, 26, 20]
    ].forEach(([x, y, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0.4, 0, Math.PI * 2);
      ctx.fill();
    });
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeSugarDustTexture(baseHex) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex || '#deb887';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(120, 72, 28, 0.25)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 16, 0);
      ctx.lineTo(i * 16, 256);
      ctx.stroke();
    }
    for (let i = 0; i < 1400; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.35 + Math.random() * 0.55})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2.5, 2.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function buildTopperMesh(topperType) {
    if (topperType === 'none') return null;
    const group = new THREE.Group();
    const gold = clayMat(0xeab308, { metalness: 0.72, roughness: 0.16, emissive: 0x854d0e, emissiveIntensity: 0.18 });

    if (topperType === 'star') {
      const shape = new THREE.Shape();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 0.23 : 0.1;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3 });
      geo.center();
      const m = new THREE.Mesh(geo, gold);
      m.castShadow = true;
      group.add(m);
    } else if (topperType === 'heart') {
      const s = new THREE.Shape();
      s.moveTo(0, -0.14);
      s.bezierCurveTo(0.24, 0.02, 0.24, 0.24, 0, 0.12);
      s.bezierCurveTo(-0.24, 0.24, -0.24, 0.02, 0, -0.14);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 });
      geo.center();
      const m = new THREE.Mesh(geo, clayMat(0xe11d48, { clearcoat: 0.9 }));
      m.castShadow = true;
      group.add(m);
    } else if (topperType === 'moon') {
      const ang = 0.35 * Math.PI;
      const shape = new THREE.Shape();
      shape.moveTo(Math.cos(ang) * 0.22, Math.sin(ang) * 0.22);
      shape.absarc(0, 0, 0.22, ang, Math.PI * 2 - ang, false);
      shape.quadraticCurveTo(-0.07, 0, Math.cos(ang) * 0.22, Math.sin(ang) * 0.22);
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 });
      geo.center();
      const m = new THREE.Mesh(geo, gold);
      m.rotation.z = -0.2;
      m.castShadow = true;
      group.add(m);
    } else if (topperType === 'flower') {
      const petalMat = clayMat(0xf472b6, { clearcoat: 0.85 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 14), petalMat);
        p.scale.set(1, 1, 0.55);
        p.position.set(Math.cos(a) * 0.11, Math.sin(a) * 0.11, 0);
        group.add(p);
      }
      group.add(new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 14), gold));
    } else if (topperType === 'chick') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), clayMat(0xfde047));
      body.scale.set(1, 0.95, 0.95);
      body.castShadow = true;
      group.add(body);
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(0.195, 20, 12, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48),
        clayMat(0xf8fafc, { roughness: 0.3 })
      );
      group.add(shell);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 10), clayMat(0xf97316));
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.02, 0.18);
      group.add(beak);
      const eyeMat = clayMat(0x111827, { roughness: 0.1 });
      [-0.065, 0.065].forEach((x) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), eyeMat);
        eye.position.set(x, 0.07, 0.155);
        group.add(eye);
      });
    } else {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.21, 0), gold);
      m.scale.set(0.68, 1.38, 0.68);
      m.castShadow = true;
      group.add(m);
    }
    return group;
  }

  /* ================= 6 DISTINCT SCULPTURAL 3D GIFT MODELS ================= */
  function buildGift3DMesh(giftInput = {}, index = 0, isOpened = false) {
    const rawDesign = giftInput.giftDesign || giftInput || {};
    const shape = rawDesign.shape || giftInput.wrapStyle || 'gold';
    const defs = DEFAULT_GIFT_COLORS[shape] || DEFAULT_GIFT_COLORS.gold;
    const boxHex = rawDesign.color || defs.color;
    const ribHex = rawDesign.ribbonColor || defs.ribbonColor;
    const sizeKey = rawDesign.size || 'md';
    const scaleFactor = sizeKey === 'sm' ? 0.8 : sizeKey === 'lg' ? 1.24 : 1.0;

    const g = new THREE.Group();
    const boxMat = clayMat(boxHex, {
      roughness: 0.22,
      clearcoat: 0.9,
      emissive: isOpened ? 0xe5c158 : 0x000000,
      emissiveIntensity: isOpened ? 0.24 : 0
    });
    const ribMat = clayMat(ribHex, { metalness: 0.35, roughness: 0.18, clearcoat: 0.85 });

    const addBow = (yPos, s = 1) => {
      const b1 = new THREE.Mesh(new THREE.TorusGeometry(0.08 * s, 0.024 * s, 10, 18), ribMat);
      b1.position.set(-0.06 * s, yPos, 0);
      b1.rotation.z = 0.48;
      const b2 = new THREE.Mesh(new THREE.TorusGeometry(0.08 * s, 0.024 * s, 10, 18), ribMat);
      b2.position.set(0.06 * s, yPos, 0);
      b2.rotation.z = -0.48;
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.036 * s, 10, 10), ribMat);
      knot.position.y = yPos - 0.02 * s;
      g.add(b1, b2, knot);
    };

    if (shape === 'royal') {
      // 3D Wax-Sealed Secret Envelope
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.1), boxMat);
      body.castShadow = true;
      g.add(body);

      const flapShape = new THREE.Shape();
      flapShape.moveTo(-0.27, 0);
      flapShape.lineTo(0.27, 0);
      flapShape.lineTo(0, -0.2);
      flapShape.closePath();
      const flapGeo = new THREE.ExtrudeGeometry(flapShape, { depth: 0.025, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008 });
      const flap = new THREE.Mesh(flapGeo, clayMat(boxHex, { roughness: 0.32 }));
      flap.position.set(0, 0.175, 0.048);
      g.add(flap);

      // Wax seal on envelope center
      const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.032, 20), ribMat);
      seal.rotation.x = Math.PI / 2;
      seal.position.set(0, -0.02, 0.075);
      g.add(seal);

      const band = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.045, 0.115), ribMat);
      band.position.y = -0.11;
      g.add(band);
    } else if (shape === 'emerald') {
      // Luxury Cylindrical Hatbox
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.36, 32), boxMat);
      cyl.castShadow = true;
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.09, 32), boxMat);
      lid.position.y = 0.18;
      lid.castShadow = true;
      const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.06), ribMat);
      r1.position.y = 0.01;
      const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.56), ribMat);
      r2.position.y = 0.01;
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.268, 0.018, 10, 32), ribMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.16;
      g.add(cyl, lid, r1, r2, band);
      addBow(0.28, 1.05);
    } else if (shape === 'purple') {
      // Puffy 3D Love-Letter Envelope with Sculpted Heart Emblem
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.38, 0.14), boxMat);
      body.castShadow = true;
      g.add(body);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.155), ribMat);
      trim.position.y = 0.12;
      g.add(trim);

      const hShape = new THREE.Shape();
      hShape.moveTo(0, -0.11);
      hShape.bezierCurveTo(0.18, 0.02, 0.18, 0.18, 0, 0.09);
      hShape.bezierCurveTo(-0.18, 0.18, -0.18, 0.02, 0, -0.11);
      const hGeo = new THREE.ExtrudeGeometry(hShape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 4 });
      hGeo.center();
      const heart = new THREE.Mesh(hGeo, clayMat(0xf43f5e, { clearcoat: 1 }));
      heart.position.set(0, -0.01, 0.095);
      g.add(heart);
    } else if (shape === 'crimson') {
      // 3D Heart-Shaped Gift Box
      const hShape = new THREE.Shape();
      hShape.moveTo(0, -0.24);
      hShape.bezierCurveTo(0.38, 0.02, 0.38, 0.34, 0, 0.16);
      hShape.bezierCurveTo(-0.38, 0.34, -0.38, 0.02, 0, -0.24);
      const geo = new THREE.ExtrudeGeometry(hShape, { depth: 0.24, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 });
      geo.rotateX(Math.PI / 2);
      geo.center();
      const box = new THREE.Mesh(geo, boxMat);
      box.castShadow = true;

      const lidGeo = new THREE.ExtrudeGeometry(hShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.02, bevelSegments: 4 });
      lidGeo.rotateX(Math.PI / 2);
      lidGeo.center();
      const lid = new THREE.Mesh(lidGeo, boxMat);
      lid.position.y = 0.13;
      g.add(box, lid);

      const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.44), ribMat);
      r1.position.y = 0.02;
      g.add(r1);
      addBow(0.22, 0.95);
    } else if (shape === 'chick') {
      // Zena Signature 3D Chick Peeking Out of a Gift Eggshell!
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 24, 16, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
        boxMat
      );
      shell.position.y = -0.02;
      shell.castShadow = true;
      g.add(shell);

      const band = new THREE.Mesh(new THREE.TorusGeometry(0.248, 0.022, 10, 28), ribMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = -0.02;
      g.add(band);

      const chickBody = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 20), clayMat(0xfde047, { clearcoat: 0.85 }));
      chickBody.position.y = 0.11;
      chickBody.castShadow = true;
      g.add(chickBody);

      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 10), clayMat(0xf97316));
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.11, 0.19);
      g.add(beak);

      const eyeMat = clayMat(0x111827, { roughness: 0.08 });
      [-0.07, 0.07].forEach((x) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), eyeMat);
        eye.position.set(x, 0.16, 0.16);
        g.add(eye);
      });
    } else {
      // Classic 3D Gift Box with Separate Lid & Bow ('gold')
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.42), boxMat);
      base.position.y = -0.02;
      base.castShadow = true;
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.46), boxMat);
      lid.position.y = 0.17;
      lid.castShadow = true;
      const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.44, 0.072), ribMat);
      const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.44, 0.48), ribMat);
      g.add(base, lid, r1, r2);
      addBow(0.27, 1.05);
    }

    g.scale.setScalar(scaleFactor);
    g.userData = { giftIndex: index };
    g.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = true;
        c.userData.giftIndex = index;
      }
    });
    return g;
  }

  /* ================= MAIN 3D STAGE (CENTERPIECE + FLOATING GIFTS) ================= */
  class Stage3D {
    constructor(container, options = {}) {
      this.container = container;
      this.onGiftClick = options.onGiftClick || null;
      this.design = {
        variant: 'tree_classic',
        color: '#2d5a43',
        topper: 'diamond',
        lights: 'warm',
        ornaments: 'glass',
        floor: 'plaster'
      };
      this.active = true;
      this.isDragging = false;
      this.dragMoved = 0;
      this.lastX = 0;
      this.targetRotY = 0;
      this.giftMeshes = [];
      this.shaking = new Map();
      this.animatables = [];
      this.clock = new THREE.Clock();
      this.supported = typeof THREE !== 'undefined';

      if (!this.supported || !container) return;
      try {
        this.initScene();
        this.bindEvents();
        this.rebuildModel();
        this.animate();
      } catch (e) {
        this.supported = false;
      }
    }

    initScene() {
      const w = Math.max(this.container.clientWidth, 300);
      const h = Math.max(this.container.clientHeight, 300);

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
      this.camera.position.set(0, 2.75, 7.45);
      this.camera.lookAt(0, 1.3, 0);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.16;

      this.container.innerHTML = '';
      this.container.appendChild(this.renderer.domElement);

      this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x475569, 1.0);
      this.scene.add(this.hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.25);
      keyLight.position.set(4.5, 8.5, 5.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      this.scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.55);
      fillLight.position.set(-5, 4, 3);
      this.scene.add(fillLight);

      const rimLight = new THREE.PointLight(0xfde68a, 0.75, 16);
      rimLight.position.set(-3, 5, -4);
      this.scene.add(rimLight);

      this.turntable = new THREE.Group();
      this.scene.add(this.turntable);

      this.pedestalMat = new THREE.MeshStandardMaterial({
        map: makeFloorTexture('plaster'),
        roughness: 0.65,
        metalness: 0.04
      });
      this.pedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(2.42, 2.48, 0.22, 64),
        this.pedestalMat
      );
      this.pedestal.position.y = -0.11;
      this.pedestal.receiveShadow = true;
      this.turntable.add(this.pedestal);

      this.centerGroup = new THREE.Group();
      this.giftsGroup = new THREE.Group();
      this.turntable.add(this.centerGroup);
      this.turntable.add(this.giftsGroup);

      this.buildAmbientParticles();
      this.raycaster = new THREE.Raycaster();
      this.pointer = new THREE.Vector2();

      if (typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.resize());
        this.ro.observe(this.container);
      }
    }

    buildAmbientParticles() {
      const count = 80;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 9;
        pos[i * 3 + 1] = Math.random() * 6.5;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 7;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.65 });
      this.particlesMesh = new THREE.Points(geo, mat);
      this.scene.add(this.particlesMesh);
    }

    setLightMode(isLight) {
      if (!this.supported || !this.particlesMesh) return;
      this.particlesMesh.material.color.setHex(isLight ? 0xd4af37 : 0xffffff);
      this.particlesMesh.material.opacity = isLight ? 0.55 : 0.7;
      if (this.hemiLight) this.hemiLight.intensity = isLight ? 1.15 : 0.92;
    }

    clearGroup(group) {
      while (group.children.length > 0) group.remove(group.children[0]);
    }

    updateConfig({ design }) {
      if (!this.supported) return;
      if (design) this.design = { ...this.design, ...design };

      if (this.pedestalMat) {
        if (this.pedestalMat.map) this.pedestalMat.map.dispose();
        this.pedestalMat.map = makeFloorTexture(this.design.floor);
        this.pedestalMat.needsUpdate = true;
      }
      this.rebuildModel();
    }

    placeTopper(y, x = 0, z = 0) {
      const topper = buildTopperMesh(this.design.topper);
      if (!topper) return;
      topper.position.set(x, y, z);
      this.centerGroup.add(topper);
      this.animatables.push({ obj: topper, type: 'spin', speed: 0.85 });
    }

    addStringLights(layers) {
      if (this.design.lights === 'none') return;
      const palette = this.design.lights === 'colorful'
        ? [0xfef08a, 0xf87171, 0x60a5fa, 0x34d399, 0xf472b6]
        : [0xfff3c4, 0xfde68a, 0xfcd34d];

      const bulbGeo = new THREE.SphereGeometry(0.04, 10, 10);
      layers.forEach((layer, li) => {
        const bulbs = Math.max(8, Math.round(layer.r * 13));
        const wire = new THREE.Mesh(
          new THREE.TorusGeometry(layer.r + 0.015, 0.008, 6, 36),
          clayMat(0x27272a, { clearcoat: 0.1, roughness: 0.8 })
        );
        wire.rotation.x = Math.PI / 2;
        wire.position.y = layer.y;
        this.centerGroup.add(wire);

        for (let i = 0; i < bulbs; i++) {
          const a = (i / bulbs) * Math.PI * 2 + li * 0.35;
          const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: palette[(i + li) % palette.length] }));
          bulb.position.set(
            Math.cos(a) * (layer.r + 0.03),
            layer.y + Math.sin(i * 1.4) * 0.025,
            Math.sin(a) * (layer.r + 0.03)
          );
          this.centerGroup.add(bulb);
        }
      });
    }

    addOrnamentsOnPoints(points) {
      const style = this.design.ornaments;
      if (style === 'none') return;

      const palettes = {
        glass: [0xdc2626, 0xfbbf24, 0x2563eb, 0xf8fafc, 0x10b981],
        vintage: [0xb45309, 0x991b1b, 0xd4af37, 0x78350f, 0xe7e5e4],
        ceramic: [0xfde68a, 0xfbcfe8, 0xbfdbfe, 0xf8fafc, 0xa7f3d0],
        candy: [0xef4444, 0xffffff]
      };
      const colors = palettes[style] || palettes.glass;

      points.forEach((pt, idx) => {
        let mesh;
        if (style === 'candy') {
          const cane = new THREE.Group();
          const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.18, 8), clayMat(idx % 2 === 0 ? 0xef4444 : 0xffffff));
          const hook = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.02, 8, 12, Math.PI), clayMat(0xef4444));
          hook.position.set(0.04, 0.09, 0);
          cane.add(stick, hook);
          cane.rotation.z = 0.25;
          mesh = cane;
        } else {
          const isVintage = style === 'vintage';
          const geo = isVintage ? new THREE.OctahedronGeometry(0.085, 1) : new THREE.SphereGeometry(0.08, 14, 14);
          mesh = new THREE.Mesh(
            geo,
            clayMat(colors[idx % colors.length], {
              metalness: isVintage ? 0.65 : style === 'glass' ? 0.35 : 0.05,
              roughness: style === 'ceramic' ? 0.42 : 0.14
            })
          );
        }
        mesh.position.set(pt.x, pt.y, pt.z);
        mesh.castShadow = true;
        this.centerGroup.add(mesh);
      });
    }

    addFestiveRing(radius = 1.25, y = 0.12) {
      if (this.design.lights !== 'none') this.addStringLights([{ r: radius, y: y + 0.04 }]);
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        pts.push({ x: Math.cos(a) * radius, y: y + 0.06, z: Math.sin(a) * radius });
      }
      this.addOrnamentsOnPoints(pts);
    }

    rebuildModel() {
      this.clearGroup(this.centerGroup);
      this.animatables = [];
      const v = this.design.variant || 'tree_classic';

      const builders = {
        tree_classic: () => this.buildTree(false),
        tree_snowy: () => this.buildTree(true),
        snowman: () => this.buildSnowman(),
        snowglobe: () => this.buildSnowGlobe(),
        lantern_brass: () => this.buildLantern('brass'),
        lantern_abuwelad: () => this.buildLantern('abuwelad'),
        lantern_khayamiya: () => this.buildLantern('khayamiya'),
        lantern_modern: () => this.buildLantern('modern'),
        eid_platter: () => this.buildEidPlatter(),
        kahk: () => this.buildKahkStack(),
        biscuit: () => this.buildBiscuitStack(),
        ghorayeba: () => this.buildGhorayebaPlate(),
        petitfour: () => this.buildPetitFourPlate(),
        sheep: () => this.buildSheep(),
        cow: () => this.buildCow(),
        buffalo: () => this.buildBuffalo(),
        goat: () => this.buildGoat(),
        rabbit: () => this.buildRabbit(),
        crescent_ornate: () => this.buildCrescent(),
        mosque_dome: () => this.buildMosqueDome(),
        hijri_star: () => this.buildIslamicStar(),
        mawlid_doll: () => this.buildMawlidDoll(),
        mawlid_horse: () => this.buildMawlidHorse(),
        mawlid_box: () => this.buildMawlidBox(),
        cake_classic: () => this.buildCakeClassic(),
        cake_heart: () => this.buildCakeHeart(),
        cake_choco: () => this.buildCakeChoco(),
        cupcake_giant: () => this.buildGiantCupcake(),
        grad_cap: () => this.buildGradCap(),
        grad_trophy: () => this.buildGradTrophy(),
        grad_owl: () => this.buildGradOwl(),
        crystal_capsule: () => this.buildCapsuleCrystal(),
        heart_crystal: () => this.buildHeartCrystal(),
        memory_chest: () => this.buildMemoryChest()
      };

      (builders[v] || builders.tree_classic)();
    }

    buildTree(snowy) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.46, 20), clayMat(0x5c3a21, { roughness: 0.65, clearcoat: 0.1 }));
      trunk.position.y = 0.23;
      trunk.castShadow = true;
      this.centerGroup.add(trunk);

      const mat = clayMat(this.design.color, { roughness: 0.22, clearcoat: 0.9 });
      const snowMat = clayMat(0xf8fafc, { roughness: 0.35 });
      const tiers = [
        { rBot: 1.16, rTop: 0.92, h: 0.42, y: 0.62 },
        { rBot: 1.02, rTop: 0.78, h: 0.4, y: 0.96 },
        { rBot: 0.88, rTop: 0.64, h: 0.38, y: 1.29 },
        { rBot: 0.74, rTop: 0.51, h: 0.36, y: 1.61 },
        { rBot: 0.6, rTop: 0.38, h: 0.34, y: 1.91 },
        { rBot: 0.46, rTop: 0.24, h: 0.32, y: 2.19 },
        { rBot: 0.31, rTop: 0.04, h: 0.36, y: 2.49 }
      ];
      tiers.forEach((t) => {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(t.rTop, t.rBot, t.h, 40), mat);
        cyl.position.y = t.y;
        cyl.castShadow = true;
        this.centerGroup.add(cyl);
        const lip = new THREE.Mesh(new THREE.TorusGeometry(t.rBot - 0.02, 0.055, 14, 42), snowy ? snowMat : mat);
        lip.rotation.x = Math.PI / 2;
        lip.position.y = t.y - t.h / 2 + 0.04;
        this.centerGroup.add(lip);
      });

      this.addStringLights(tiers.slice(0, 6).map((t) => ({ r: (t.rBot + t.rTop) / 2, y: t.y - 0.03 })));
      const pts = [];
      for (let i = 0; i < 18; i++) {
        const tier = tiers[i % 5];
        const a = (i / 18) * Math.PI * 2 * 2.2;
        pts.push({ x: Math.cos(a) * tier.rBot * 0.95, y: tier.y - 0.06, z: Math.sin(a) * tier.rBot * 0.95 });
      }
      this.addOrnamentsOnPoints(pts);
      this.placeTopper(2.94);
    }

    buildSnowman() {
      const snow = clayMat(0xf8fafc, { roughness: 0.32 });
      const accent = clayMat(this.design.color, { clearcoat: 0.85 });
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.76, 28, 24), snow);
      b1.position.y = 0.68;
      b1.castShadow = true;
      const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.56, 28, 24), snow);
      b2.position.y = 1.62;
      b2.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 24, 24), snow);
      head.position.y = 2.34;
      head.castShadow = true;
      this.centerGroup.add(b1, b2, head);

      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.09, 12, 28), accent);
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 2.02;
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.08), accent);
      tail.position.set(0.24, 1.8, 0.28);
      tail.rotation.z = -0.25;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 24), clayMat(0x1e293b));
      brim.position.y = 2.68;
      const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.42, 24), clayMat(0x1e293b));
      hatTop.position.y = 2.9;
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 12), clayMat(0xf97316));
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 2.34, 0.46);
      this.centerGroup.add(scarf, tail, brim, hatTop, nose);
      [-0.13, 0.13].forEach((x) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), clayMat(0x111827));
        eye.position.set(x, 2.44, 0.35);
        this.centerGroup.add(eye);
      });
      this.addFestiveRing(1.18, 0.08);
      this.placeTopper(3.32);
    }

    buildSnowGlobe() {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.12, 0.56, 36), clayMat(this.design.color, { metalness: 0.3 }));
      base.position.y = 0.28;
      base.castShadow = true;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1.12, 32, 28), clayMat(0xe0f2fe, { transparent: true, opacity: 0.32, roughness: 0.08, clearcoat: 1 }));
      dome.position.y = 1.45;
      this.centerGroup.add(base, dome);

      const mini = new THREE.Group();
      const leaf = clayMat(0x166534);
      [0.45, 0.34, 0.22].forEach((r, i) => {
        const c = new THREE.Mesh(new THREE.ConeGeometry(r, 0.48, 20), leaf);
        c.position.y = 0.92 + i * 0.32;
        mini.add(c);
      });
      this.centerGroup.add(mini);
      this.animatables.push({ obj: mini, type: 'spin', speed: 0.4 });
      this.addStringLights([{ r: 1.06, y: 0.52 }]);
      this.placeTopper(2.8);
    }

    buildLantern(style) {
      const isKhayamiya = style === 'khayamiya';
      const bodyMat = isKhayamiya
        ? clayMat('#ffffff', { map: makeKhayamiyaTexture(this.design.color), roughness: 0.45, clearcoat: 0.3 })
        : clayMat(this.design.color, { metalness: style === 'brass' ? 0.72 : 0.42, roughness: 0.22, clearcoat: 0.9 });
      const goldMat = clayMat(0xe5c158, { metalness: 0.82, roughness: 0.18 });
      const sides = style === 'modern' ? 4 : style === 'abuwelad' ? 8 : 6;

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.86, 0.36, sides), bodyMat);
      base.position.y = 0.18;
      base.castShadow = true;
      this.centerGroup.add(base);

      const glowColor = this.design.lights === 'colorful' ? 0xc084fc : 0xfde047;
      const glowEmissive = this.design.lights === 'none' ? 0x000000 : this.design.lights === 'colorful' ? 0xa855f7 : 0xf59e0b;
      const glassH = style === 'modern' ? 1.55 : 1.32;
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.42, glassH, sides),
        clayMat(glowColor, { emissive: glowEmissive, emissiveIntensity: this.design.lights === 'none' ? 0 : 0.95, transparent: true, opacity: 0.9 })
      );
      glass.position.y = 0.36 + glassH / 2;
      this.centerGroup.add(glass);

      if (this.design.lights !== 'none') {
        const pt = new THREE.PointLight(glowColor, 1.7, 6.5);
        pt.position.y = 1.05;
        this.centerGroup.add(pt);
        this.animatables.push({ obj: pt, type: 'pulse', base: 1.6 });
      }

      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, glassH + 0.08, 10), goldMat);
        p.position.set(Math.cos(a) * 0.56, 0.36 + glassH / 2, Math.sin(a) * 0.56);
        this.centerGroup.add(p);
      }

      const roofY = 0.36 + glassH;
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.64, 0.2, sides), goldMat);
      roof.position.y = roofY + 0.08;
      const dome = new THREE.Mesh(
        style === 'modern' ? new THREE.ConeGeometry(0.62, 0.72, 4) : new THREE.SphereGeometry(0.6, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
        bodyMat
      );
      dome.position.y = style === 'modern' ? roofY + 0.5 : roofY + 0.16;
      if (style !== 'modern') dome.scale.set(1, 1.2, 1);
      dome.castShadow = true;
      this.centerGroup.add(roof, dome);

      if (style === 'abuwelad') {
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
          const mini = new THREE.Group();
          const mGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.42, 6), clayMat(0xfde047, { emissive: 0xf59e0b, emissiveIntensity: this.design.lights === 'none' ? 0 : 0.85 }));
          const mTop = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.24, 6), goldMat);
          mTop.position.y = 0.32;
          const mBot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.14, 6), bodyMat);
          mBot.position.y = -0.26;
          mini.add(mGlass, mTop, mBot);
          mini.position.set(Math.cos(a) * 0.86, 0.95, Math.sin(a) * 0.86);
          this.centerGroup.add(mini);
        }
      }

      this.addStringLights([{ r: 0.78, y: roofY + 0.06 }, { r: 0.85, y: 0.32 }]);
      this.addOrnamentsOnPoints([0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return { x: Math.cos(a) * 0.74, y: roofY - 0.02, z: Math.sin(a) * 0.74 };
      }));
      this.placeTopper(roofY + 1.05);
    }

    addFancyPlate(radius = 1.25) {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.82, 0.14, 48), clayMat(0xf8fafc, { roughness: 0.15, clearcoat: 1 }));
      plate.position.y = 0.07;
      plate.receiveShadow = true;
      plate.castShadow = true;
      const goldRim = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.02, 0.032, 12, 48), clayMat(0xe5c158, { metalness: 0.85, roughness: 0.15 }));
      goldRim.rotation.x = Math.PI / 2;
      goldRim.position.y = 0.14;
      this.centerGroup.add(plate, goldRim);
    }

    makeKahkPiece(scale = 1) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.32 * scale, 22, 16), clayMat('#ffffff', { map: makeSugarDustTexture(this.design.color), roughness: 0.55, clearcoat: 0.15 }));
      body.scale.set(1, 0.56, 1);
      body.castShadow = true;
      const sugar = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 16, 12), clayMat(0xffffff, { roughness: 0.7, clearcoat: 0.05 }));
      sugar.scale.set(1, 0.28, 1);
      sugar.position.y = 0.13 * scale;
      g.add(body, sugar);
      return g;
    }

    makeBiscuitPiece(scale = 1) {
      const g = new THREE.Group();
      const mat = clayMat(this.design.color, { roughness: 0.45, clearcoat: 0.25 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.55 * scale, 0.09 * scale, 0.24 * scale), mat);
      base.castShadow = true;
      g.add(base);
      for (let i = -2; i <= 2; i++) {
        const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.015 * scale, 0.015 * scale, 0.54 * scale, 8), mat);
        ridge.rotation.z = Math.PI / 2;
        ridge.position.set(0, 0.048 * scale, i * 0.042 * scale);
        g.add(ridge);
      }
      return g;
    }

    makeGhorayebaPiece(scale = 1) {
      const g = new THREE.Group();
      const dough = new THREE.Mesh(new THREE.SphereGeometry(0.24 * scale, 20, 14), clayMat(0xfaf3e0, { roughness: 0.48, clearcoat: 0.2 }));
      dough.scale.set(1, 0.46, 1);
      dough.castShadow = true;
      const pistachio = new THREE.Mesh(new THREE.SphereGeometry(0.055 * scale, 12, 12), clayMat(0x4d7c0f, { roughness: 0.3 }));
      pistachio.scale.set(1.2, 0.7, 0.8);
      pistachio.position.y = 0.11 * scale;
      g.add(dough, pistachio);
      return g;
    }

    makePetitFourPiece(scale = 1) {
      const g = new THREE.Group();
      const cookie = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.22 * scale, 0.11 * scale, 16), clayMat(0xe6be8a, { roughness: 0.4 }));
      const jam = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.18 * scale, 0.04 * scale, 16), clayMat(0xdc2626, { clearcoat: 0.9 }));
      jam.position.y = 0.06 * scale;
      const choco = new THREE.Mesh(new THREE.SphereGeometry(0.17 * scale, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), clayMat(0x451a03, { clearcoat: 0.95 }));
      choco.position.y = 0.07 * scale;
      const nut = new THREE.Mesh(new THREE.SphereGeometry(0.04 * scale, 8, 8), clayMat(0xfacc15));
      nut.position.set(0.04 * scale, 0.22 * scale, 0);
      g.add(cookie, jam, choco, nut);
      return g;
    }

    buildEidPlatter() {
      this.addFancyPlate(1.32);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const k = this.makeKahkPiece(0.95);
        k.position.set(Math.cos(a) * 0.38, 0.28, Math.sin(a) * 0.38);
        this.centerGroup.add(k);
      }
      const topK = this.makeKahkPiece(1.05);
      topK.position.set(0, 0.56, 0);
      this.centerGroup.add(topK);

      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        const p = i % 3 === 0 ? this.makeBiscuitPiece(0.9) : i % 3 === 1 ? this.makeGhorayebaPiece(1.05) : this.makePetitFourPiece(1.05);
        p.position.set(Math.cos(a) * 0.9, 0.24, Math.sin(a) * 0.9);
        p.rotation.y = -a;
        this.centerGroup.add(p);
      }
      this.addFestiveRing(1.36, 0.1);
      this.placeTopper(1.15);
    }

    buildKahkStack() {
      this.addFancyPlate(1.18);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const k = this.makeKahkPiece(1.1);
        k.position.set(Math.cos(a) * 0.62, 0.3, Math.sin(a) * 0.62);
        this.centerGroup.add(k);
      }
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.5;
        const k = this.makeKahkPiece(1.05);
        k.position.set(Math.cos(a) * 0.34, 0.6, Math.sin(a) * 0.34);
        this.centerGroup.add(k);
      }
      const crown = this.makeKahkPiece(1.1);
      crown.position.set(0, 0.9, 0);
      this.centerGroup.add(crown);
      this.addFestiveRing(1.24, 0.1);
      this.placeTopper(1.45);
    }

    buildBiscuitStack() {
      this.addFancyPlate(1.18);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const b = this.makeBiscuitPiece(1.2);
        b.position.set(Math.cos(a) * 0.58, 0.22 + (i % 2) * 0.1, Math.sin(a) * 0.58);
        b.rotation.y = -a + 0.4;
        b.rotation.z = 0.12;
        this.centerGroup.add(b);
      }
      for (let j = 0; j < 4; j++) {
        const b = this.makeBiscuitPiece(1.25);
        b.position.set(0, 0.22 + j * 0.12, 0);
        b.rotation.y = j * 0.65;
        this.centerGroup.add(b);
      }
      this.addFestiveRing(1.24, 0.1);
      this.placeTopper(1.12);
    }

    buildGhorayebaPlate() {
      this.addFancyPlate(1.18);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const g = this.makeGhorayebaPiece(1.25);
        g.position.set(Math.cos(a) * 0.66, 0.24, Math.sin(a) * 0.66);
        this.centerGroup.add(g);
      }
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const g = this.makeGhorayebaPiece(1.2);
        g.position.set(Math.cos(a) * 0.28, 0.48, Math.sin(a) * 0.28);
        this.centerGroup.add(g);
      }
      const topG = this.makeGhorayebaPiece(1.3);
      topG.position.set(0, 0.72, 0);
      this.centerGroup.add(topG);
      this.addFestiveRing(1.24, 0.1);
      this.placeTopper(1.25);
    }

    buildPetitFourPlate() {
      this.addFancyPlate(1.2);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const p = this.makePetitFourPiece(1.25);
        p.position.set(Math.cos(a) * 0.68, 0.22, Math.sin(a) * 0.68);
        this.centerGroup.add(p);
      }
      const center = this.makePetitFourPiece(1.6);
      center.position.set(0, 0.32, 0);
      this.centerGroup.add(center);
      this.addFestiveRing(1.24, 0.1);
      this.placeTopper(1.15);
    }

    addAnimalLegs(xOff, zOff, height, radius, mat) {
      [[-xOff, -zOff], [xOff, -zOff], [-xOff, zOff], [xOff, zOff]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.85, height, 14), mat);
        leg.position.set(x, height / 2, z);
        leg.castShadow = true;
        this.centerGroup.add(leg);
      });
    }

    addCuteEyes(y, z, spread = 0.15) {
      const dark = clayMat(0x111827, { roughness: 0.08, clearcoat: 1 });
      const shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
      [-spread, spread].forEach((x) => {
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), dark);
        e.position.set(x, y, z);
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), shine);
        s.position.set(x + 0.02, y + 0.02, z + 0.045);
        this.centerGroup.add(e, s);
      });
    }

    addFestiveCollar(y, z, r = 0.34) {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 10, 28), clayMat(0xdc2626));
      collar.position.set(0, y, z);
      collar.rotation.x = 0.5;
      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), clayMat(0xfacc15, { metalness: 0.85, roughness: 0.15 }));
      bell.position.set(0, y - 0.25, z + 0.22);
      this.centerGroup.add(collar, bell);
    }

    buildSheep() {
      const woolMat = clayMat(this.design.color, { roughness: 0.42, clearcoat: 0.35 });
      const faceMat = clayMat(0x27272a, { roughness: 0.3 });
      const hornMat = clayMat(0xd4a373, { roughness: 0.35 });
      this.addAnimalLegs(0.32, 0.42, 0.56, 0.1, faceMat);

      [
        [0, 0.96, 0, 0.62], [0, 0.96, -0.42, 0.48], [0, 0.98, 0.42, 0.48],
        [0.42, 0.96, 0, 0.44], [-0.42, 0.96, 0, 0.44], [0, 1.32, -0.1, 0.46],
        [0.34, 1.2, -0.25, 0.36], [-0.34, 1.2, -0.25, 0.36], [0, 0.9, -0.78, 0.24]
      ].forEach(([x, y, z, r]) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 18), woolMat);
        s.position.set(x, y, z);
        s.castShadow = true;
        this.centerGroup.add(s);
      });

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.35, 22, 20), faceMat);
      head.scale.set(0.92, 1.0, 1.18);
      head.position.set(0, 1.24, 0.82);
      head.castShadow = true;
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), woolMat);
      tuft.position.set(0, 1.54, 0.78);
      this.centerGroup.add(head, tuft);

      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.055, 10, 20, Math.PI * 1.4), hornMat);
        horn.position.set(side * 0.28, 1.42, 0.72);
        horn.rotation.y = side * Math.PI / 2;
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), faceMat);
        ear.scale.set(1.4, 0.55, 0.65);
        ear.position.set(side * 0.38, 1.24, 0.72);
        ear.rotation.z = -side * 0.4;
        this.centerGroup.add(horn, ear);
      });

      this.addCuteEyes(1.3, 1.14, 0.14);
      this.addFestiveCollar(1.06, 0.55, 0.34);
      this.addFestiveRing(1.3, 0.08);
      this.placeTopper(2.05, 0, 0);
    }

    buildCow() {
      const cowMat = clayMat('#ffffff', { map: makeCowSpotsTexture(this.design.color), roughness: 0.3 });
      const hoofMat = clayMat(0x27272a);
      const snoutMat = clayMat(0xfbcfe8, { roughness: 0.35 });
      this.addAnimalLegs(0.36, 0.5, 0.62, 0.11, hoofMat);

      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.58, 1.25, 28), cowMat);
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 1.0, 0);
      body.castShadow = true;
      const back = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 20), cowMat);
      back.position.set(0, 1.0, -0.62);
      const front = new THREE.Mesh(new THREE.SphereGeometry(0.55, 22, 20), cowMat);
      front.position.set(0, 1.0, 0.62);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.56, 0.62), cowMat);
      head.position.set(0, 1.4, 0.98);
      head.castShadow = true;
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.28, 0.24), snoutMat);
      snout.position.set(0, 1.24, 1.32);
      this.centerGroup.add(body, back, front, head, snout);

      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.28, 12), clayMat(0xfef3c7));
        horn.position.set(side * 0.24, 1.78, 0.94);
        horn.rotation.z = -side * 0.35;
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), cowMat);
        ear.scale.set(1.5, 0.5, 0.6);
        ear.position.set(side * 0.42, 1.54, 0.9);
        this.centerGroup.add(horn, ear);
      });

      this.addCuteEyes(1.48, 1.28, 0.16);
      this.addFestiveCollar(1.16, 0.72, 0.4);
      this.addFestiveRing(1.38, 0.08);
      this.placeTopper(2.15, 0, 0.2);
    }

    buildBuffalo() {
      const darkMat = clayMat(this.design.color, { roughness: 0.34, clearcoat: 0.55 });
      const hornMat = clayMat(0x1f2937, { roughness: 0.25 });
      this.addAnimalLegs(0.38, 0.52, 0.64, 0.125, darkMat);

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.68, 26, 22), darkMat);
      body.scale.set(0.95, 0.95, 1.48);
      body.position.set(0, 1.05, 0);
      body.castShadow = true;
      const hump = new THREE.Mesh(new THREE.SphereGeometry(0.52, 22, 18), darkMat);
      hump.position.set(0, 1.35, 0.35);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 22, 20), darkMat);
      head.scale.set(1.05, 0.95, 1.25);
      head.position.set(0, 1.35, 1.02);
      head.castShadow = true;
      this.centerGroup.add(body, hump, head);

      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.065, 10, 22, Math.PI * 0.75), hornMat);
        horn.position.set(side * 0.36, 1.58, 0.85);
        horn.rotation.x = Math.PI / 2;
        horn.rotation.z = side > 0 ? -0.4 : Math.PI + 0.4;
        this.centerGroup.add(horn);
      });

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 8, 18), clayMat(0xfacc15, { metalness: 0.85 }));
      ring.position.set(0, 1.15, 1.52);
      this.centerGroup.add(ring);

      this.addCuteEyes(1.44, 1.4, 0.16);
      this.addFestiveCollar(1.15, 0.74, 0.42);
      this.addFestiveRing(1.42, 0.08);
      this.placeTopper(2.22, 0, 0.2);
    }

    buildGoat() {
      const coat = clayMat(this.design.color, { roughness: 0.38 });
      const dark = clayMat(0x3f2e21);
      this.addAnimalLegs(0.26, 0.42, 0.68, 0.075, dark);

      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.4, 1.05, 24), coat);
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 1.02, 0);
      body.castShadow = true;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.56, 16), coat);
      neck.position.set(0, 1.36, 0.46);
      neck.rotation.x = 0.35;
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.58, 18), coat);
      head.rotation.x = Math.PI / 2 + 0.25;
      head.position.set(0, 1.62, 0.72);
      head.castShadow = true;
      const beard = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 10), clayMat(0xf8fafc));
      beard.rotation.x = Math.PI;
      beard.position.set(0, 1.36, 0.92);
      this.centerGroup.add(body, neck, head, beard);

      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.055, 0.46, 12), dark);
        horn.position.set(side * 0.13, 1.94, 0.52);
        horn.rotation.x = -0.45;
        horn.rotation.z = -side * 0.22;
        this.centerGroup.add(horn);
      });

      this.addCuteEyes(1.68, 0.88, 0.13);
      this.addFestiveCollar(1.22, 0.48, 0.24);
      this.addFestiveRing(1.25, 0.08);
      this.placeTopper(2.35, 0, 0.35);
    }

    buildRabbit() {
      const fur = clayMat(this.design.color, { roughness: 0.35 });
      const pink = clayMat(0xf9a8d4, { roughness: 0.3 });

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 26, 22), fur);
      body.scale.set(0.95, 1.05, 1.15);
      body.position.set(0, 0.65, 0);
      body.castShadow = true;
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), clayMat(0xffffff));
      tail.position.set(0, 0.42, -0.72);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 22), fur);
      head.position.set(0, 1.36, 0.28);
      head.castShadow = true;
      this.centerGroup.add(body, tail, head);

      [-1, 1].forEach((side) => {
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.78, 16), fur);
        ear.scale.set(1, 1, 0.5);
        ear.position.set(side * 0.18, 2.02, 0.22);
        ear.rotation.z = -side * 0.16;
        ear.castShadow = true;
        const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.62, 12), pink);
        inner.scale.set(1, 1, 0.4);
        inner.position.set(side * 0.18, 2.02, 0.26);
        inner.rotation.z = -side * 0.16;
        this.centerGroup.add(ear, inner);
      });

      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), pink);
      nose.position.set(0, 1.34, 0.7);
      const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.55, 14), clayMat(0xf97316));
      carrot.rotation.z = Math.PI / 2 - 0.2;
      carrot.position.set(0.05, 0.22, 0.85);
      this.centerGroup.add(nose, carrot);

      this.addCuteEyes(1.44, 0.66, 0.15);
      this.addFestiveRing(1.22, 0.08);
      this.placeTopper(2.62, 0, 0.2);
    }

    buildCrescent() {
      const ang = 0.34 * Math.PI;
      const shape = new THREE.Shape();
      shape.moveTo(Math.cos(ang), Math.sin(ang));
      shape.absarc(0, 0, 1.05, ang, Math.PI * 2 - ang, false);
      shape.quadraticCurveTo(-0.38, 0, Math.cos(ang), Math.sin(ang));
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: true, bevelSegments: 6, bevelSize: 0.11, bevelThickness: 0.12 });
      geo.center();
      const moon = new THREE.Mesh(geo, clayMat(this.design.color, { metalness: 0.45, roughness: 0.18, clearcoat: 0.95 }));
      moon.position.y = 1.58;
      moon.rotation.z = -0.22;
      moon.castShadow = true;
      this.centerGroup.add(moon);
      this.animatables.push({ obj: moon, type: 'float', baseY: 1.58, speed: 1.4 });

      if (this.design.lights !== 'none') this.addStringLights([{ r: 1.24, y: 1.58 }]);
      this.addOrnamentsOnPoints([
        { x: 0.65, y: 2.1, z: 0.25 }, { x: -0.92, y: 2.2, z: -0.2 },
        { x: 0.95, y: 1.15, z: -0.25 }, { x: -0.82, y: 0.95, z: 0.32 }
      ]);
      this.placeTopper(2.72, 0.32, 0);
    }

    buildMosqueDome() {
      const mainMat = clayMat(this.design.color, { metalness: 0.25, roughness: 0.24 });
      const stoneMat = clayMat(0xf5f0e6, { roughness: 0.4 });
      const goldMat = clayMat(0xeab308, { metalness: 0.82, roughness: 0.16 });

      const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.95, 1.5), stoneMat);
      base.position.y = 0.48;
      base.castShadow = true;
      const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 20), clayMat(0x1e293b));
      arch.rotation.x = Math.PI / 2;
      arch.position.set(0, 0.42, 0.72);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 22, 0, Math.PI * 2, 0, Math.PI / 2), mainMat);
      dome.position.y = 0.95;
      dome.scale.set(1, 1.18, 1);
      dome.castShadow = true;
      const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.95, 16), stoneMat);
      minaret.position.set(0.86, 0.98, -0.58);
      minaret.castShadow = true;
      const minCap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 16), mainMat);
      minCap.position.set(0.86, 2.15, -0.58);
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.35, 10), goldMat);
      spire.position.y = 1.95;
      this.centerGroup.add(base, arch, dome, minaret, minCap, spire);

      this.addStringLights([{ r: 0.95, y: 0.96 }]);
      this.placeTopper(2.35);
    }

    buildIslamicStar() {
      const mat = clayMat(this.design.color, { metalness: 0.45, roughness: 0.18 });
      const gold = clayMat(0xe5c158, { metalness: 0.8 });
      const starGrp = new THREE.Group();
      starGrp.position.y = 1.48;

      const sq1 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 0.26), mat);
      const sq2 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 0.26), mat);
      sq2.rotation.z = Math.PI / 4;
      sq1.castShadow = true;
      sq2.castShadow = true;
      starGrp.add(sq1, sq2, new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), gold));
      this.centerGroup.add(starGrp);
      this.animatables.push({ obj: starGrp, type: 'spin', speed: 0.45 });
      this.animatables.push({ obj: starGrp, type: 'float', baseY: 1.48, speed: 1.4 });
      this.addFestiveRing(1.25, 0.1);
      this.placeTopper(2.72);
    }

    buildMawlidDoll() {
      const dressMat = clayMat(this.design.color, { clearcoat: 0.85 });
      const frillMat = clayMat(0xfef3c7, { roughness: 0.3 });
      const skinMat = clayMat(0xfde2c8, { roughness: 0.35 });
      const goldMat = clayMat(0xfacc15, { metalness: 0.78 });

      const skirt1 = new THREE.Mesh(new THREE.ConeGeometry(0.92, 1.05, 32), dressMat);
      skirt1.position.y = 0.54;
      skirt1.castShadow = true;
      const frill1 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.08, 12, 32), frillMat);
      frill1.rotation.x = Math.PI / 2;
      frill1.position.y = 0.1;
      const skirt2 = new THREE.Mesh(new THREE.ConeGeometry(0.66, 0.72, 32), dressMat);
      skirt2.position.y = 1.12;
      const frill2 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.065, 12, 32), goldMat);
      frill2.rotation.x = Math.PI / 2;
      frill2.position.y = 0.82;
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.52, 20), dressMat);
      torso.position.y = 1.62;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 20), skinMat);
      head.position.y = 2.12;
      head.castShadow = true;
      this.centerGroup.add(skirt1, frill1, skirt2, frill2, torso, head);

      const fanCols = [0xf43f5e, 0xfacc15, 0x38bdf8, 0x34d399, 0xa855f7];
      for (let i = -4; i <= 4; i++) {
        const petal = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.35, 8), clayMat(fanCols[Math.abs(i) % fanCols.length], { clearcoat: 0.6 }));
        petal.position.set(Math.sin(i * 0.28) * 0.55, 1.75 + Math.cos(i * 0.28) * 0.35, -0.24);
        petal.rotation.z = -i * 0.28;
        this.centerGroup.add(petal);
      }

      this.addCuteEyes(2.14, 0.26, 0.09);
      this.addStringLights([{ r: 0.92, y: 0.35 }, { r: 0.64, y: 0.95 }]);
      this.placeTopper(2.74);
    }

    buildMawlidHorse() {
      const sugarMat = clayMat(this.design.color, { clearcoat: 0.88 });
      const saddleMat = clayMat(0xdc2626);
      const goldMat = clayMat(0xfacc15, { metalness: 0.8 });

      const stand = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.22, 0.72), clayMat(0xfef3c7));
      stand.position.y = 0.11;
      stand.castShadow = true;
      this.centerGroup.add(stand);

      this.addAnimalLegs(0.24, 0.42, 0.68, 0.075, sugarMat);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 1.05, 22), sugarMat);
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 1.02, 0);
      body.castShadow = true;
      const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.18, 0.46), saddleMat);
      saddle.position.set(0, 1.34, 0);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.68, 16), sugarMat);
      neck.position.set(0, 1.48, 0.44);
      neck.rotation.x = 0.32;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.56), sugarMat);
      head.position.set(0, 1.84, 0.66);
      head.rotation.x = 0.25;
      head.castShadow = true;
      this.centerGroup.add(body, saddle, neck, head);

      for (let i = -2; i <= 2; i++) {
        const flag = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.65, 6), i % 2 === 0 ? goldMat : saddleMat);
        flag.position.set(0, 1.72, -0.05 + i * 0.08);
        flag.rotation.x = i * 0.24;
        this.centerGroup.add(flag);
      }

      this.addCuteEyes(1.9, 0.92, 0.11);
      this.addFestiveRing(1.3, 0.08);
      this.placeTopper(2.42, 0, 0.1);
    }

    buildMawlidBox() {
      const boxMat = clayMat(this.design.color, { clearcoat: 0.7 });
      const goldMat = clayMat(0xe5c158, { metalness: 0.8 });

      const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.48, 1.32), boxMat);
      base.position.y = 0.24;
      base.castShadow = true;
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.12, 1.35), boxMat);
      lid.position.set(0, 0.92, -0.95);
      lid.rotation.x = -1.05;
      lid.castShadow = true;
      this.centerGroup.add(base, lid);

      [
        { x: -0.52, z: -0.25, col: 0xd97706 }, { x: 0, z: -0.25, col: 0xeab308 },
        { x: 0.52, z: -0.25, col: 0x92400e }, { x: -0.52, z: 0.28, col: 0xf8fafc },
        { x: 0, z: 0.28, col: 0xf43f5e }, { x: 0.52, z: 0.28, col: 0x16a34a }
      ].forEach((b) => {
        const piece = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.42), clayMat(b.col, { roughness: 0.35 }));
        piece.position.set(b.x, 0.54, b.z);
        piece.castShadow = true;
        this.centerGroup.add(piece);
      });

      const ribbon = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.14, 0.18), goldMat);
      ribbon.position.set(0, 0.25, 0.62);
      this.centerGroup.add(ribbon);
      this.addFestiveRing(1.38, 0.08);
      this.placeTopper(1.72, 0, -0.55);
    }

    addCandles(positions) {
      if (this.design.lights === 'none') return;
      const cols = this.design.lights === 'colorful' ? [0x38bdf8, 0xf472b6, 0x34d399, 0xfacc15] : [0xfde68a, 0xfef3c7, 0xfde68a, 0xfef3c7];
      positions.forEach(([x, y, z], i) => {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.4, 12), clayMat(cols[i % cols.length]));
        c.position.set(x, y + 0.2, z);
        const f = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
        f.scale.set(0.7, 1.45, 0.7);
        f.position.set(x, y + 0.46, z);
        this.centerGroup.add(c, f);
        this.animatables.push({ obj: f, type: 'flicker', offset: i * 1.6 });
      });
    }

    buildCakeClassic() {
      const baseCol = new THREE.Color(this.design.color);
      const lighter = baseCol.clone().lerp(new THREE.Color('#ffffff'), 0.28);

      const t1 = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.14, 0.72, 42), clayMat(baseCol));
      t1.position.y = 0.36;
      t1.castShadow = true;
      const cr1 = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.09, 14, 42), clayMat(0xfff7ed));
      cr1.rotation.x = Math.PI / 2;
      cr1.position.y = 0.72;
      const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 0.64, 42), clayMat(lighter));
      t2.position.y = 1.04;
      t2.castShadow = true;
      const cr2 = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.08, 14, 40), clayMat(0xfef3c7));
      cr2.rotation.x = Math.PI / 2;
      cr2.position.y = 1.36;
      this.centerGroup.add(t1, cr1, t2, cr2);

      this.addStringLights([{ r: 1.16, y: 0.36 }]);
      this.addCandles([[-0.35, 1.36, 0.32], [0.35, 1.36, 0.32], [-0.35, 1.36, -0.32], [0.35, 1.36, -0.32]]);
      this.addOrnamentsOnPoints([0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return { x: Math.cos(a) * 1.12, y: 0.56, z: Math.sin(a) * 1.12 };
      }));
      this.placeTopper(2.0);
    }

    buildCakeHeart() {
      const s = new THREE.Shape();
      s.moveTo(0, -0.85);
      s.bezierCurveTo(1.25, 0.05, 1.25, 1.15, 0, 0.55);
      s.bezierCurveTo(-1.25, 1.15, -1.25, 0.05, 0, -0.85);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.75, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 4 });
      geo.rotateX(Math.PI / 2);
      geo.center();
      const cake = new THREE.Mesh(geo, clayMat(this.design.color, { clearcoat: 0.85 }));
      cake.position.y = 0.46;
      cake.castShadow = true;
      this.centerGroup.add(cake);
      this.addCandles([[-0.38, 0.88, -0.1], [0.38, 0.88, -0.1], [0, 0.88, 0.3]]);
      this.addFestiveRing(1.28, 0.1);
      this.placeTopper(1.58);
    }

    buildCakeChoco() {
      const choco = clayMat(this.design.color, { roughness: 0.25, clearcoat: 0.92 });
      const glaze = clayMat(0x3b1708, { roughness: 0.1, clearcoat: 1 });
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.05, 1.02, 40), choco);
      cake.position.y = 0.51;
      cake.castShadow = true;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.12, 40), glaze);
      top.position.y = 1.03;
      this.centerGroup.add(cake, top);

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const drip = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.24 + (i % 3) * 0.12, 10), glaze);
        drip.position.set(Math.cos(a) * 1.03, 0.86 - (i % 3) * 0.05, Math.sin(a) * 1.03);
        this.centerGroup.add(drip);
        if (i % 2 === 0) {
          const berry = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.24, 12), clayMat(0xdc2626));
          berry.rotation.x = Math.PI;
          berry.position.set(Math.cos(a) * 0.68, 1.18, Math.sin(a) * 0.68);
          this.centerGroup.add(berry);
        }
      }
      this.addCandles([[-0.25, 1.08, 0], [0.25, 1.08, 0], [0, 1.08, 0.25]]);
      this.addStringLights([{ r: 1.08, y: 0.35 }]);
      this.placeTopper(1.8);
    }

    buildGiantCupcake() {
      const wrapper = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.68, 0.88, 20), clayMat(0xe5c158, { roughness: 0.4 }));
      wrapper.position.y = 0.44;
      wrapper.castShadow = true;
      this.centerGroup.add(wrapper);

      const swirlMat = clayMat(this.design.color, { clearcoat: 0.9 });
      [{ r: 0.88, y: 0.96, tube: 0.24 }, { r: 0.64, y: 1.32, tube: 0.21 }, { r: 0.38, y: 1.62, tube: 0.18 }].forEach((s) => {
        const t = new THREE.Mesh(new THREE.TorusGeometry(s.r - s.tube / 2, s.tube, 16, 36), swirlMat);
        t.rotation.x = Math.PI / 2;
        t.position.y = s.y;
        t.castShadow = true;
        this.centerGroup.add(t);
      });
      const peak = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.42, 20), swirlMat);
      peak.position.y = 1.92;
      this.centerGroup.add(peak);
      this.addFestiveRing(1.18, 0.1);
      this.placeTopper(2.38);
    }

    buildGradCap() {
      const capGroup = new THREE.Group();
      capGroup.position.y = 1.45;
      capGroup.rotation.z = -0.1;
      const mat = clayMat(this.design.color);
      const gold = clayMat(0xeab308, { metalness: 0.8 });

      const skull = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.75, 0.52, 32), mat);
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.12, 1.82), mat);
      board.position.y = 0.28;
      board.rotation.y = Math.PI / 4;
      const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.085, 0.68, 14), gold);
      tassel.position.set(0.92, -0.02, 0.12);
      capGroup.add(skull, board, tassel);
      this.centerGroup.add(capGroup);
      this.animatables.push({ obj: capGroup, type: 'float', baseY: 1.45, speed: 1.3 });

      const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.25, 24), clayMat(0xf8fafc));
      scroll.rotation.z = Math.PI / 2;
      scroll.rotation.y = 0.32;
      scroll.position.set(0, 0.15, 0.25);
      this.centerGroup.add(scroll);
      this.addFestiveRing(1.22, 0.1);
      this.placeTopper(2.38);
    }

    buildGradTrophy() {
      const metal = clayMat(this.design.color, { metalness: 0.85, roughness: 0.16 });
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 0.42, 24), clayMat(0x1e293b));
      base.position.y = 0.21;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.68, 18), metal);
      stem.position.y = 0.74;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.28, 0.96, 28), metal);
      cup.position.y = 1.52;
      cup.castShadow = true;
      this.centerGroup.add(base, stem, cup);

      [-1, 1].forEach((side) => {
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 10, 20, Math.PI), metal);
        handle.position.set(side * 0.56, 1.56, 0);
        handle.rotation.z = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        this.centerGroup.add(handle);
      });
      this.addFestiveRing(1.18, 0.1);
      this.placeTopper(2.32);
    }

    buildGradOwl() {
      const feather = clayMat(this.design.color, { roughness: 0.35 });
      const belly = clayMat(0xfef3c7, { roughness: 0.4 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.68, 24, 22), feather);
      body.scale.set(0.95, 1.2, 0.9);
      body.position.y = 0.82;
      body.castShadow = true;
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 18), belly);
      chest.position.set(0, 0.72, 0.32);
      this.centerGroup.add(body, chest);

      [-0.22, 0.22].forEach((x) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 10, 20), clayMat(0xeab308, { metalness: 0.8 }));
        ring.position.set(x, 1.2, 0.55);
        const white = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), clayMat(0xffffff));
        white.position.set(x, 1.2, 0.5);
        const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), clayMat(0x111827));
        pupil.position.set(x, 1.2, 0.62);
        this.centerGroup.add(ring, white, pupil);
      });
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 10), clayMat(0xf97316));
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 1.06, 0.68);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 0.85), clayMat(0x1e293b));
      cap.position.y = 1.68;
      cap.rotation.y = Math.PI / 4;
      this.centerGroup.add(beak, cap);
      this.addFestiveRing(1.2, 0.08);
      this.placeTopper(2.08);
    }

    buildCapsuleCrystal() {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.76, 1), clayMat(this.design.color, { metalness: 0.35, roughness: 0.14, clearcoat: 0.95 }));
      core.position.y = 1.5;
      core.castShadow = true;
      this.centerGroup.add(core);
      this.animatables.push({ obj: core, type: 'spin', speed: 0.65 });
      this.animatables.push({ obj: core, type: 'float', baseY: 1.5, speed: 1.6 });

      const ringMat = clayMat(0xe5c158, { metalness: 0.85, roughness: 0.14 });
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.045, 16, 56), ringMat);
      r1.position.y = 1.5;
      r1.rotation.x = 1.1;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.035, 16, 56), ringMat);
      r2.position.y = 1.5;
      r2.rotation.x = -0.8;
      r2.rotation.y = 0.8;
      this.centerGroup.add(r1, r2);
      this.animatables.push({ obj: r1, type: 'orbit', speed: 0.85 });
      this.animatables.push({ obj: r2, type: 'orbit', speed: -0.6 });
      this.addStringLights([{ r: 1.3, y: 1.5 }]);
      this.placeTopper(2.75);
    }

    buildHeartCrystal() {
      const s = new THREE.Shape();
      s.moveTo(0, -0.78);
      s.bezierCurveTo(1.15, 0.08, 1.15, 1.1, 0, 0.52);
      s.bezierCurveTo(-1.15, 1.1, -1.15, 0.08, 0, -0.78);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.35, bevelEnabled: true, bevelSize: 0.14, bevelThickness: 0.14, bevelSegments: 6 });
      geo.center();
      const heart = new THREE.Mesh(geo, clayMat(this.design.color, { roughness: 0.12, clearcoat: 1 }));
      heart.position.y = 1.48;
      heart.castShadow = true;
      this.centerGroup.add(heart);
      this.animatables.push({ obj: heart, type: 'float', baseY: 1.48, speed: 1.5 });
      this.addFestiveRing(1.25, 0.1);
      this.placeTopper(2.65);
    }

    buildMemoryChest() {
      const wood = clayMat(this.design.color, { roughness: 0.35 });
      const gold = clayMat(0xe5c158, { metalness: 0.85, roughness: 0.15 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.78, 1.0), wood);
      base.position.y = 0.39;
      base.castShadow = true;
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.52, 20, 1, false, 0, Math.PI), wood);
      lid.rotation.z = Math.PI / 2;
      lid.position.set(0, 0.86, -0.32);
      lid.rotation.x = -0.65;
      const lock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.08), gold);
      lock.position.set(0, 0.62, 0.52);
      this.centerGroup.add(base, lid, lock);

      if (this.design.lights !== 'none') {
        const glow = new THREE.PointLight(0xfde047, 1.8, 5);
        glow.position.set(0, 0.92, 0);
        this.centerGroup.add(glow);
        this.animatables.push({ obj: glow, type: 'pulse', base: 1.7 });
      }
      this.addFestiveRing(1.32, 0.08);
      this.placeTopper(1.75);
    }

    /* ================= FLOATING 3D GIFTS ORBITING CENTERPIECE ================= */
    setGifts(gifts = [], openedIds = new Set()) {
      if (!this.supported) return;
      this.clearGroup(this.giftsGroup);
      this.giftMeshes = [];

      const list = gifts.slice(0, 20);
      const heightPattern = [0.65, 1.28, 0.92, 1.65, 0.78, 1.46];

      list.forEach((gift, i) => {
        const ring = i < 10 ? 0 : 1;
        const countInRing = ring === 0 ? Math.min(list.length, 10) : list.length - 10;
        const idxInRing = ring === 0 ? i : i - 10;
        const angle = (idxInRing / Math.max(countInRing, 1)) * Math.PI * 2 + ring * 0.48;
        const radius = ring === 0 ? 1.72 : 2.15;
        const baseY = heightPattern[i % heightPattern.length] + ring * 0.22;

        const mesh = buildGift3DMesh(gift, i, openedIds.has(gift.id));
        mesh.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
        mesh.rotation.y = -angle + 0.35;
        mesh.userData.baseY = baseY;
        mesh.userData.baseRotY = mesh.rotation.y;
        mesh.userData.floatPhase = i * 1.15;
        mesh.userData.floatSpeed = 1.2 + (i % 4) * 0.18;

        this.giftsGroup.add(mesh);
        this.giftMeshes.push(mesh);
      });
    }

    shakeGift(index) {
      if (!this.giftMeshes[index]) return;
      this.shaking.set(index, { start: performance.now(), duration: 680 });
    }

    bindEvents() {
      const dom = this.renderer.domElement;
      dom.style.cursor = 'grab';
      dom.style.touchAction = 'pan-y';

      dom.addEventListener('pointerdown', (e) => {
        this.isDragging = true;
        this.dragMoved = 0;
        this.lastX = e.clientX;
        dom.style.cursor = 'grabbing';
      });

      window.addEventListener('pointermove', (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.lastX;
        this.lastX = e.clientX;
        this.dragMoved += Math.abs(dx);
        this.targetRotY += dx * 0.012;
      });

      window.addEventListener('pointerup', (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        dom.style.cursor = 'grab';

        if (this.dragMoved < 7 && this.onGiftClick && this.giftMeshes.length > 0) {
          const rect = dom.getBoundingClientRect();
          this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          this.raycaster.setFromCamera(this.pointer, this.camera);
          const hits = this.raycaster.intersectObjects(this.giftsGroup.children, true);
          if (hits.length > 0 && hits[0].object.userData.giftIndex !== undefined) {
            this.onGiftClick(hits[0].object.userData.giftIndex);
          }
        }
      });
    }

    resize() {
      if (!this.supported || !this.renderer) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w < 10 || h < 10) return;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    }

    setActive(flag) {
      this.active = flag;
      if (flag) setTimeout(() => this.resize(), 40);
    }

    animate() {
      requestAnimationFrame(() => this.animate());
      if (!this.active || !this.supported) return;

      const t = this.clock.getElapsedTime();
      if (!this.isDragging) this.targetRotY += 0.003;
      this.turntable.rotation.y += (this.targetRotY - this.turntable.rotation.y) * 0.08;

      this.animatables.forEach((a) => {
        if (a.type === 'spin') a.obj.rotation.y = t * a.speed;
        else if (a.type === 'float') a.obj.position.y = a.baseY + Math.sin(t * a.speed) * 0.09;
        else if (a.type === 'orbit') a.obj.rotation.z = t * a.speed;
        else if (a.type === 'pulse') a.obj.intensity = a.base + Math.sin(t * 4) * 0.35;
        else if (a.type === 'flicker') {
          const s = 1 + Math.sin(t * 9 + a.offset) * 0.14;
          a.obj.scale.set(0.7 * s, 1.45 * s, 0.7 * s);
        }
      });

      // Gentle floating & swaying in mid-air for every 3D gift!
      const now = performance.now();
      this.giftMeshes.forEach((mesh, idx) => {
        const baseY = mesh.userData.baseY ?? 0.85;
        const bob = Math.sin(t * mesh.userData.floatSpeed + mesh.userData.floatPhase) * 0.13;
        const sway = Math.cos(t * 0.9 + mesh.userData.floatPhase) * 0.08;

        const shakeInfo = this.shaking.get(idx);
        if (shakeInfo) {
          const elapsed = now - shakeInfo.start;
          if (elapsed >= shakeInfo.duration) {
            this.shaking.delete(idx);
            mesh.position.y = baseY + bob;
            mesh.rotation.z = sway;
          } else {
            const p = elapsed / shakeInfo.duration;
            const decay = 1 - p;
            mesh.position.y = baseY + bob + Math.abs(Math.sin(p * Math.PI * 3)) * 0.24 * decay;
            mesh.rotation.z = Math.sin(p * Math.PI * 10) * 0.32 * decay;
          }
        } else {
          mesh.position.y = baseY + bob;
          mesh.rotation.z = sway;
          mesh.rotation.y = mesh.userData.baseRotY + Math.sin(t * 0.6 + mesh.userData.floatPhase) * 0.25;
        }
      });

      if (this.particlesMesh) {
        const pos = this.particlesMesh.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) - 0.006;
          if (y < -0.4) y = 6.2;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      }

      this.renderer.render(this.scene, this.camera);
    }
  }

  /* ================= LIVE 3D GIFT PREVIEW INSIDE SEND MODAL ================= */
  class GiftPreview3D {
    constructor(container) {
      this.container = container;
      this.active = false;
      this.isDragging = false;
      this.lastX = 0;
      this.targetRotY = 0.4;
      this.clock = new THREE.Clock();
      this.supported = typeof THREE !== 'undefined';
      if (!this.supported || !container) return;

      try {
        const w = Math.max(container.clientWidth, 240);
        const h = Math.max(container.clientHeight, 180);
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 30);
        this.camera.position.set(0, 0.72, 2.05);
        this.camera.lookAt(0, 0.06, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.setSize(w, h);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.18;

        container.innerHTML = '';
        container.appendChild(this.renderer.domElement);

        this.scene.add(new THREE.HemisphereLight(0xffffff, 0x475569, 1.15));
        const key = new THREE.DirectionalLight(0xfffaf0, 1.2);
        key.position.set(3, 5, 4);
        this.scene.add(key);
        const rim = new THREE.PointLight(0xfde68a, 0.8, 10);
        rim.position.set(-3, 2, -2);
        this.scene.add(rim);

        this.holder = new THREE.Group();
        this.scene.add(this.holder);

        const dom = this.renderer.domElement;
        dom.style.cursor = 'grab';
        dom.addEventListener('pointerdown', (e) => {
          this.isDragging = true;
          this.lastX = e.clientX;
          dom.style.cursor = 'grabbing';
        });
        window.addEventListener('pointermove', (e) => {
          if (!this.isDragging) return;
          const dx = e.clientX - this.lastX;
          this.lastX = e.clientX;
          this.targetRotY += dx * 0.016;
        });
        window.addEventListener('pointerup', () => {
          this.isDragging = false;
          dom.style.cursor = 'grab';
        });

        this.updateGift({ shape: 'gold', size: 'md', color: '#d97706', ribbonColor: '#fef3c7' });
        this.animate();
      } catch {
        this.supported = false;
      }
    }

    updateGift(giftDesign) {
      if (!this.supported) return;
      while (this.holder.children.length > 0) this.holder.remove(this.holder.children[0]);
      const mesh = buildGift3DMesh({ giftDesign }, 0, false);
      this.holder.add(mesh);
    }

    setActive(flag) {
      this.active = flag;
      if (flag && this.supported) {
        setTimeout(() => {
          const w = Math.max(this.container.clientWidth, 240);
          const h = Math.max(this.container.clientHeight, 180);
          this.camera.aspect = w / h;
          this.camera.updateProjectionMatrix();
          this.renderer.setSize(w, h);
        }, 30);
      }
    }

    animate() {
      requestAnimationFrame(() => this.animate());
      if (!this.active || !this.supported) return;
      const t = this.clock.getElapsedTime();
      if (!this.isDragging) this.targetRotY += 0.01;
      this.holder.rotation.y += (this.targetRotY - this.holder.rotation.y) * 0.1;
      this.holder.position.y = Math.sin(t * 2.2) * 0.065;
      this.holder.rotation.z = Math.cos(t * 1.4) * 0.05;
      this.renderer.render(this.scene, this.camera);
    }
  }

  window.ZenaStage3D = Stage3D;
  window.ZenaGiftPreview3D = GiftPreview3D;
})();