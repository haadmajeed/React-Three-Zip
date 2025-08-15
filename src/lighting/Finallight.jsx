import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib";
import { RectAreaLightHelper } from "three/examples/jsm/helpers/RectAreaLightHelper";

function Finallight() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f0f0f);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 10);

    const controls = new OrbitControls(camera, renderer.domElement);

    RectAreaLightUniformsLib.init();

    // Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Towers
    const towerMaterial = new THREE.MeshStandardMaterial({ color: 0x00ffcc });
    for (let i = 0; i < 10; i++) {
      const height = Math.random() * 5 + 2;
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(1, height, 1),
        towerMaterial
      );
      tower.position.set(Math.random() * 30 - 15, height / 2, Math.random() * 30 - 15);
      tower.castShadow = true;
      scene.add(tower);
    }

    // Central Object
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xff00ff, metalness: 0.5, roughness: 0.2 })
    );
    sphere.position.set(0, 1, 0);
    sphere.castShadow = true;
    scene.add(sphere);

    // ✅ Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // ✅ Hemisphere Light
    const hemiLight = new THREE.HemisphereLight(0x00d5ff, 0xff00ea, 0.6);
    scene.add(hemiLight);

    // ✅ Directional Light
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight.position.set(5, 10, 7.5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // ✅ Point Light
    const pointLight = new THREE.PointLight(0x00ff00, 2, 30);
    pointLight.position.set(-5, 5, 5);
    pointLight.castShadow = true;
    scene.add(pointLight);

    // ✅ Spot Light
    const spotLight = new THREE.SpotLight(0xff0000, 3);
    spotLight.position.set(0, 10, 0);
    spotLight.angle = Math.PI / 6;
    spotLight.penumbra = 0.5;
    spotLight.decay = 2;
    spotLight.distance = 50;
    spotLight.castShadow = true;
    spotLight.target.position.set(0, 0, 0);
    scene.add(spotLight);
    scene.add(spotLight.target);

    // ✅ RectAreaLight
    const rectLight = new THREE.RectAreaLight(0x00ffff, 10, 5, 5);
    rectLight.position.set(0, 5, -5);
    rectLight.lookAt(0, 0, 0);
    scene.add(rectLight);
    scene.add(new RectAreaLightHelper(rectLight));

    // Animate
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      renderer.dispose();
      controls.dispose();
    };
  }, []);

  return (
    <canvas
      className="w-[90vw] h-[70vh] rounded-lg border-8 border-white shadow-xl transform hover:scale-105 transition-transform duration-300"
      ref={canvasRef}
    />
  );
}

export default Finallight;
