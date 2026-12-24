import * as THREE from 'three';

export interface StudioMaterialSet {
  violet: THREE.MeshPhysicalMaterial;
  lavender: THREE.MeshPhysicalMaterial;
  peach: THREE.MeshPhysicalMaterial;
  sage: THREE.MeshPhysicalMaterial;
  lime: THREE.MeshPhysicalMaterial;
  cream: THREE.MeshPhysicalMaterial;
  ink: THREE.MeshPhysicalMaterial;
  glass: THREE.MeshPhysicalMaterial;
  chrome: THREE.MeshPhysicalMaterial;
  shinyViolet: THREE.MeshPhysicalMaterial;
  champagneGold: THREE.MeshPhysicalMaterial;
  crystal: THREE.MeshPhysicalMaterial;
  flameAmber: THREE.MeshPhysicalMaterial;
  flameGold: THREE.MeshPhysicalMaterial;
  line: THREE.LineBasicMaterial;
  dispose: () => void;
}

export function createStudioMaterials(): StudioMaterialSet {
  const violet = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#7957E8'),
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });

  const lavender = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#E9E0FF'),
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.4,
  });

  const peach = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#F4C3A6'),
    roughness: 0.26,
    metalness: 0.05,
    clearcoat: 0.45,
  });

  const sage = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#A8D5BA'),
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.4,
  });

  const lime = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D5F078'),
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.5,
  });

  const cream = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FAF8F4'),
    roughness: 0.35,
    metalness: 0.02,
    clearcoat: 0.3,
  });

  const ink = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#171815'),
    roughness: 0.32,
    metalness: 0.18,
    clearcoat: 0.5,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FFFFFF'),
    roughness: 0.12,
    metalness: 0.0,
    transmission: 0.48,
    transparent: true,
    opacity: 0.72,
    ior: 1.45,
    thickness: 0.4,
  });

  const chrome = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#F5F2FB'),
    roughness: 0.04,
    metalness: 0.96,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 2.0,
  });

  const shinyViolet = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#7B58EC'),
    roughness: 0.06,
    metalness: 0.75,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 0.85,
    iridescenceIOR: 1.4,
    envMapIntensity: 1.85,
  });

  const champagneGold = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#F6CFA7'),
    roughness: 0.08,
    metalness: 0.88,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.9,
  });

  const crystal = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FFFFFF'),
    roughness: 0.02,
    metalness: 0.05,
    transmission: 0.72,
    transparent: true,
    opacity: 0.8,
    ior: 1.65,
    thickness: 0.6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    iridescence: 0.7,
    envMapIntensity: 2.0,
  });

  const flameAmber = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FF7A2F'),
    emissive: new THREE.Color('#FF4D1A'),
    emissiveIntensity: 0.28,
    roughness: 0.07,
    metalness: 0.45,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.8,
  });

  const flameGold = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FFD166'),
    emissive: new THREE.Color('#FFA62B'),
    emissiveIntensity: 0.26,
    roughness: 0.05,
    metalness: 0.55,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.9,
  });

  const line = new THREE.LineBasicMaterial({
    color: new THREE.Color('#171815'),
    transparent: true,
    opacity: 0.2,
  });

  return {
    violet,
    lavender,
    peach,
    sage,
    lime,
    cream,
    ink,
    glass,
    chrome,
    shinyViolet,
    champagneGold,
    crystal,
    flameAmber,
    flameGold,
    line,
    dispose: () => {
      violet.dispose();
      lavender.dispose();
      peach.dispose();
      sage.dispose();
      lime.dispose();
      cream.dispose();
      ink.dispose();
      glass.dispose();
      chrome.dispose();
      shinyViolet.dispose();
      champagneGold.dispose();
      crystal.dispose();
      flameAmber.dispose();
      flameGold.dispose();
      line.dispose();
    },
  };
}
