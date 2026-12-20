import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const canvas = document.getElementById("bespoke-3d-canvas");
if (canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0.3, 1.35, 3.65);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
  scene.environment = envTex;

  // Studio Moonlit Key & Rim Lights
  const keyLight = new THREE.DirectionalLight(0xeef4ff, 2.2);
  keyLight.position.set(3, 5, 4);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x9fbfff, 1.6);
  rimLight.position.set(-4, 2, -3);
  scene.add(rimLight);

  const underLight = new THREE.PointLight(0xffffff, 1.2, 8);
  underLight.position.set(0, -1.5, 1.5);
  scene.add(underLight);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.35;
  controls.minPolarAngle = Math.PI * 0.18;
  controls.maxPolarAngle = Math.PI * 0.82;

  // Materials
  const METAL_PRESETS = {
    yellow: { color: 0xe6be63, roughness: 0.14, metalness: 1.0, envMapIntensity: 1.5 },
    rose: { color: 0xe5a18b, roughness: 0.15, metalness: 1.0, envMapIntensity: 1.45 },
    platinum: { color: 0xe8edf5, roughness: 0.08, metalness: 1.0, envMapIntensity: 1.7 },
  };

  const GEM_PRESETS = {
    diamond: {
      color: 0xffffff,
      attenuationColor: 0xeaf2ff,
      ior: 2.417,
      transmission: 0.96,
      thickness: 1.4,
      roughness: 0.02,
      dispersion: 0.045,
      envMapIntensity: 2.8,
    },
    emerald: {
      color: 0x18a96b,
      attenuationColor: 0x064e3b,
      ior: 1.58,
      transmission: 0.88,
      thickness: 1.6,
      roughness: 0.04,
      dispersion: 0.015,
      envMapIntensity: 2.2,
    },
    ruby: {
      color: 0xd91b47,
      attenuationColor: 0x7f1d1d,
      ior: 1.77,
      transmission: 0.86,
      thickness: 1.5,
      roughness: 0.04,
      dispersion: 0.02,
      envMapIntensity: 2.3,
    },
    sapphire: {
      color: 0x2463eb,
      attenuationColor: 0x172554,
      ior: 1.77,
      transmission: 0.88,
      thickness: 1.5,
      roughness: 0.04,
      dispersion: 0.022,
      envMapIntensity: 2.3,
    },
  };

  const metalMat = new THREE.MeshStandardMaterial({
    color: METAL_PRESETS.yellow.color,
    metalness: 1.0,
    roughness: 0.14,
    envMapIntensity: 1.5,
  });

  const gemMat = new THREE.MeshPhysicalMaterial({
    color: GEM_PRESETS.diamond.color,
    metalness: 0.0,
    roughness: 0.02,
    ior: 2.417,
    transmission: 0.96,
    thickness: 1.4,
    attenuationColor: new THREE.Color(0xeaf2ff),
    attenuationDistance: 1.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.8,
    dispersion: 0.045,
  });

  const paveMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.0,
    roughness: 0.02,
    ior: 2.417,
    transmission: 0.95,
    thickness: 0.5,
    envMapIntensity: 2.8,
  });

  const ringGroup = new THREE.Group();
  ringGroup.position.y = -0.15;
  scene.add(ringGroup);

  // 1. High-Res Comfort-Fit Band
  const bandGeo = new THREE.TorusGeometry(0.92, 0.105, 48, 128);
  const bandMesh = new THREE.Mesh(bandGeo, metalMat);
  ringGroup.add(bandMesh);

  // 2. Gallery Basket Collar
  const galleryGeo = new THREE.TorusGeometry(0.24, 0.026, 20, 48);
  const galleryMesh = new THREE.Mesh(galleryGeo, metalMat);
  galleryMesh.rotation.x = Math.PI / 2;
  galleryMesh.position.y = 0.98;
  ringGroup.add(galleryMesh);

  // 3. 4 Sculpted Claw Prongs
  const prongsGroup = new THREE.Group();
  prongsGroup.position.y = 1.0;
  ringGroup.add(prongsGroup);

  const prongGeo = new THREE.CylinderGeometry(0.024, 0.032, 0.34, 16);
  const tipGeo = new THREE.SphereGeometry(0.026, 16, 16);
  const prongMeshes = [];
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group();
    const shaft = new THREE.Mesh(prongGeo, metalMat);
    const tip = new THREE.Mesh(tipGeo, metalMat);
    tip.position.y = 0.17;
    p.add(shaft, tip);
    prongsGroup.add(p);
    prongMeshes.push(p);
  }

  // 4. Pavé Shoulder Diamonds
  const paveGeo = new THREE.OctahedronGeometry(0.032, 0);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const ang = Math.PI / 2 + side * (0.28 + i * 0.13);
      const stone = new THREE.Mesh(paveGeo, paveMat);
      stone.position.set(
        Math.cos(ang) * 0.92,
        Math.sin(ang) * 0.92,
        0.095
      );
      stone.scale.set(1, 1, 0.65);
      ringGroup.add(stone);

      const stoneBack = stone.clone();
      stoneBack.position.z = -0.095;
      ringGroup.add(stoneBack);
    }
  }

  // 5. Center Gemstone Geometry Builder
  let stoneMesh = null;
  const stoneSeat = new THREE.Group();
  stoneSeat.position.y = 1.15;
  ringGroup.add(stoneSeat);

  const buildStoneGeometry = (cut) => {
    const shape = new THREE.Shape();
    if (cut === "emerald") {
      const w = 0.34, h = 0.24, c = 0.08;
      shape.moveTo(-w + c, -h);
      shape.lineTo(w - c, -h);
      shape.lineTo(w, -h + c);
      shape.lineTo(w, h - c);
      shape.lineTo(w - c, h);
      shape.lineTo(-w + c, h);
      shape.lineTo(-w, h - c);
      shape.lineTo(-w, -h + c);
      shape.closePath();
    } else if (cut === "asscher") {
      const w = 0.28, h = 0.28, c = 0.09;
      shape.moveTo(-w + c, -h);
      shape.lineTo(w - c, -h);
      shape.lineTo(w, -h + c);
      shape.lineTo(w, h - c);
      shape.lineTo(w - c, h);
      shape.lineTo(-w + c, h);
      shape.lineTo(-w, h - c);
      shape.lineTo(-w, -h + c);
      shape.closePath();
    } else {
      // Marquise
      shape.moveTo(-0.42, 0);
      shape.quadraticCurveTo(0, 0.25, 0.42, 0);
      shape.quadraticCurveTo(0, -0.25, -0.42, 0);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.06,
      bevelThickness: 0.09,
    });
    geo.center();
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  let currentCut = "emerald";
  let currentCarat = 3.0;

  const updateStone = () => {
    if (stoneMesh) {
      stoneSeat.remove(stoneMesh);
      stoneMesh.geometry.dispose();
    }
    stoneMesh = new THREE.Mesh(buildStoneGeometry(currentCut), gemMat);
    const s = 0.78 + ((currentCarat - 1.5) / 3.5) * 0.45;
    stoneSeat.scale.set(s, s, s);
    stoneSeat.add(stoneMesh);

    // Position 4 prongs around cut bounds
    const px = currentCut === "marquise" ? 0.26 * s : (currentCut === "asscher" ? 0.23 * s : 0.28 * s);
    const pz = currentCut === "marquise" ? 0.14 * s : (currentCut === "asscher" ? 0.23 * s : 0.19 * s);
    const coords = [
      [px, pz],
      [-px, pz],
      [-px, -pz],
      [px, -pz],
    ];
    prongMeshes.forEach((p, idx) => {
      p.position.set(coords[idx][0], 0.08, coords[idx][1]);
      p.scale.set(1, s, 1);
    });
    galleryMesh.scale.set(s, s, 1);
  };

  updateStone();

  // Sync with any UI selection made before Three.js module finished loading
  const initMetal = document.querySelector("#metal-options .swatch-btn.active")?.dataset?.metal;
  const initGem = document.querySelector("#gem-options .swatch-btn.active")?.dataset?.gem;
  const initCut = document.querySelector("#cut-options .swatch-btn.active")?.dataset?.cut;
  const initCarat = parseFloat(document.getElementById("carat-slider")?.value || "3.0");
  if (initMetal && METAL_PRESETS[initMetal]) {
    metalMat.color.setHex(METAL_PRESETS[initMetal].color);
    metalMat.roughness = METAL_PRESETS[initMetal].roughness;
    metalMat.envMapIntensity = METAL_PRESETS[initMetal].envMapIntensity;
  }
  if (initGem && GEM_PRESETS[initGem]) {
    const g = GEM_PRESETS[initGem];
    gemMat.color.setHex(g.color);
    gemMat.attenuationColor.setHex(g.attenuationColor);
    gemMat.ior = g.ior;
    gemMat.transmission = g.transmission;
    gemMat.thickness = g.thickness;
    gemMat.roughness = g.roughness;
    gemMat.dispersion = g.dispersion;
    gemMat.envMapIntensity = g.envMapIntensity;
  }
  if (initCut || !Number.isNaN(initCarat)) {
    if (initCut) currentCut = initCut;
    if (!Number.isNaN(initCarat)) currentCarat = initCarat;
    updateStone();
  }

  // Soft studio shadow plane
  const shadowGeo = new THREE.CircleGeometry(1.15, 48);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext("2d");
  const grad = sctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, "rgba(0,0,0,0.52)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowPlane = new THREE.Mesh(
    shadowGeo,
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1.2;
  scene.add(shadowPlane);

  const resize = () => {
    const w = canvas.clientWidth || 440;
    const h = canvas.clientHeight || 360;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  const animate = () => {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  // Expose live API for app.js
  window.Bespoke3D = {
    setMetal(key) {
      const m = METAL_PRESETS[key];
      if (!m) return;
      metalMat.color.setHex(m.color);
      metalMat.roughness = m.roughness;
      metalMat.envMapIntensity = m.envMapIntensity;
    },
    setGem(key) {
      const g = GEM_PRESETS[key];
      if (!g) return;
      gemMat.color.setHex(g.color);
      gemMat.attenuationColor.setHex(g.attenuationColor);
      gemMat.ior = g.ior;
      gemMat.transmission = g.transmission;
      gemMat.thickness = g.thickness;
      gemMat.roughness = g.roughness;
      gemMat.dispersion = g.dispersion;
      gemMat.envMapIntensity = g.envMapIntensity;
    },
    setCut(cut) {
      currentCut = cut;
      updateStone();
    },
    setCarat(ct) {
      currentCarat = ct;
      updateStone();
    },
    toggleSpin() {
      controls.autoRotate = !controls.autoRotate;
      return controls.autoRotate;
    },
  };
}
