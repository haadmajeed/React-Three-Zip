import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

function ModelViewer() {
  const canvasRef = useRef(null);

  
  useEffect(() => {
    const canvas = canvasRef.current;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x202020);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, -30);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    // Environment Cube Map
    const path = "https://threejs.org/examples/textures/cube/MilkyWay/";
    const format = ".jpg";
    const urls = [
      path + "dark-s_px" + format,
      path + "dark-s_nx" + format,
      path + "dark-s_py" + format,
      path + "dark-s_ny" + format,
      path + "dark-s_pz" + format,
      path + "dark-s_nz" + format,
    ];
    const cubeTextureLoader = new THREE.CubeTextureLoader();
    const envMap = cubeTextureLoader.load(urls);

    scene.environment = envMap;
    scene.background = envMap;

    // Init RectAreaLight uniforms
    RectAreaLightUniformsLib.init();

    // Earth Sphere
    const sphereGeometry = new THREE.SphereGeometry(4, 64, 64);
    const sphereMaterial = new THREE.MeshStandardMaterial({
      roughness: 1,
      metalness: 0,
      color: 0x99ccff,
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.rotation.x = Math.PI / 2;
    sphere.position.y = -4;
    sphere.receiveShadow = true;
    scene.add(sphere);

    // Rotating star (yellow glowing sphere)
    const starGeometry = new THREE.SphereGeometry(12, 32, 32);
    const starMaterial = new THREE.MeshStandardMaterial({
      color: "yellow",
      emissive: new THREE.Color(0xffff00),
      emissiveIntensity: 1.5,
      metalness: 0.7,
      roughness: 0.1,
    });
    const star = new THREE.Mesh(starGeometry, starMaterial);
    star.scale.set(2, 2, 2);
    star.position.set(0, 0, 60);
    star.castShadow = true;
    star.receiveShadow = true;
    scene.add(star);

    // Smaller orbiting spotlight around the sphere
    const spotLight1 = new THREE.SpotLight("yellow", 3);
    spotLight1.angle = Math.PI / 10;
    spotLight1.power = 12000;
    spotLight1.distance = 40;
    spotLight1.castShadow = true;
    spotLight1.shadow.bias = -0.001;
    spotLight1.shadow.mapSize.width = 2048;
    spotLight1.shadow.mapSize.height = 2048;
    scene.add(spotLight1);
    scene.add(spotLight1.target);
    spotLight1.target.position.copy(sphere.position);

    // Load the astronaut GLTF model
    const loader = new GLTFLoader();

    let model;
    let rectLight;

    loader.load(
      "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
      (gltf) => {
        model = gltf.scene;
        model.scale.setScalar(1.4);
        model.rotation.y=-2;
        model.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
            if (node.material) {
              if (node.material.color) {
                node.material.color.set("white");
              }
              node.material.envMap = envMap;
              node.material.metalness = 0.5;
              node.material.roughness = 0.3;
              node.material.needsUpdate = true;
            }
          }
        });

        model.position.set(0, 0, 0);
        scene.add(model);
      },
      (xhr) => {
        console.log(`Loading model: ${(xhr.loaded / xhr.total) * 100}% loaded`);
      },
      (error) => {
        console.error("Error loading model:", error);
      }
    );

    

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", onResize);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <>
     
      <canvas
        ref={canvasRef}
        className="w-[90vw] h-[70vh] rounded-lg border-4 border-gray-300 shadow-lg"
      />
    </>
  );
}

export default ModelViewer;
