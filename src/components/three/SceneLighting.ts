import * as THREE from 'three';

export function setupStudioLighting(scene: THREE.Scene): void {
  // Soft warm hemisphere sky/ground bounce
  const hemi = new THREE.HemisphereLight('#FAF8F4', '#E9E0FF', 1.35);
  scene.add(hemi);

  // Key directional studio light
  const dirKey = new THREE.DirectionalLight('#FFFFFF', 1.55);
  dirKey.position.set(4.5, 5.5, 5.0);
  scene.add(dirKey);

  // Subtle rim light from behind-left
  const dirRim = new THREE.DirectionalLight('#D5F078', 0.65);
  dirRim.position.set(-4.0, 2.5, -3.5);
  scene.add(dirRim);

  // Controlled pastel fill lights
  const violetFill = new THREE.PointLight('#7957E8', 2.8, 16);
  violetFill.position.set(3.0, 2.2, 3.8);
  scene.add(violetFill);

  const peachFill = new THREE.PointLight('#F4D5C2', 2.6, 16);
  peachFill.position.set(-3.2, -1.8, 3.4);
  scene.add(peachFill);
}
