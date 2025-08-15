import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import GUI from "lil-gui";

function Light() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Mesh (cube)
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({ color: 0x00ff00, roughness: 0 });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.set(-1, 0, 0);
    scene.add(cube);

    // Second mesh for lighting demo
    const geometry1 = new THREE.BoxGeometry();
    const material1 = new THREE.MeshStandardMaterial({ color: "white", roughness: 0 });
    const cube1 = new THREE.Mesh(geometry1, material1);
    cube1.position.set(1, 0, 0);
    scene.add(cube1);

    const controls = new OrbitControls(camera, renderer.domElement);

    // Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Directional Light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Settings object for GUI
    const settings = {
      // Mesh settings
      meshColor: "#00ff00",
      posX: cube.position.x,
      posY: cube.position.y,
      posZ: cube.position.z,
      rotX: cube.rotation.x,
      rotY: cube.rotation.y,
      rotZ: cube.rotation.z,

      // Ambient light settings
      ambientLightColor: "#ffffff",
      ambientLightIntensity: ambientLight.intensity,

      // Directional light settings
      directionalLightColor: "#ffffff",
      directionalLightIntensity: directionalLight.intensity,
      directionalLightPosX: directionalLight.position.x,
      directionalLightPosY: directionalLight.position.y,
      directionalLightPosZ: directionalLight.position.z,
    };

    // GUI
    const gui = new GUI();

    // Create main folder
    const mainFolder = gui.addFolder("Settings");

    // Mesh folder
    const meshFolder = mainFolder.addFolder("Mesh");
    meshFolder
      .addColor(settings, "meshColor")
      .name("Color")
      .onChange((value) => {
        material.color.set(value);
      });

    meshFolder
      .add(settings, "posX", -10, 10, 0.01)
      .name("Position X")
      .onChange((value) => {
        cube.position.x = value;
      });
    meshFolder
      .add(settings, "posY", -10, 10, 0.01)
      .name("Position Y")
      .onChange((value) => {
        cube.position.y = value;
      });
    meshFolder
      .add(settings, "posZ", -10, 10, 0.01)
      .name("Position Z")
      .onChange((value) => {
        cube.position.z = value;
      });

    meshFolder
      .add(settings, "rotX", 0, Math.PI * 2, 0.01)
      .name("Rotation X")
      .onChange((value) => {
        cube.rotation.x = value;
      });
    meshFolder
      .add(settings, "rotY", 0, Math.PI * 2, 0.01)
      .name("Rotation Y")
      .onChange((value) => {
        cube.rotation.y = value;
      });
    meshFolder
      .add(settings, "rotZ", 0, Math.PI * 2, 0.01)
      .name("Rotation Z")
      .onChange((value) => {
        cube.rotation.z = value;
      });

    // Light folder
    const lightFolder = mainFolder.addFolder("Light");

    // Ambient Light Controls
    const ambientFolder = lightFolder.addFolder("Ambient Light");
    ambientFolder
      .addColor(settings, "ambientLightColor")
      .name("Color")
      .onChange((value) => {
        ambientLight.color.set(value);
      });
    ambientFolder
      .add(settings, "ambientLightIntensity", 0, 10, 0.01)
      .name("Intensity")
      .onChange((value) => {
        ambientLight.intensity = value;
      });

    // Directional Light Controls
    const directionalFolder = lightFolder.addFolder("Directional Light");
    directionalFolder
      .addColor(settings, "directionalLightColor")
      .name("Color")
      .onChange((value) => {
        directionalLight.color.set(value);
      });
    directionalFolder
      .add(settings, "directionalLightIntensity", 0, 10, 0.01)
      .name("Intensity")
      .onChange((value) => {
        directionalLight.intensity = value;
      });

    directionalFolder
      .add(settings, "directionalLightPosX", -20, 20, 0.01)
      .name("Position X")
      .onChange((value) => {
        directionalLight.position.x = value;
      });
    directionalFolder
      .add(settings, "directionalLightPosY", -20, 20, 0.01)
      .name("Position Y")
      .onChange((value) => {
        directionalLight.position.y = value;
      });
    directionalFolder
      .add(settings, "directionalLightPosZ", -20, 20, 0.01)
      .name("Position Z")
      .onChange((value) => {
        directionalLight.position.z = value;
      });

    mainFolder.open();
    meshFolder.open();
    lightFolder.open();
    ambientFolder.open();
    directionalFolder.open();

    const helper = new THREE.DirectionalLightHelper(directionalLight,5) 
    scene.add(helper)



    const animate = () => {
      requestAnimationFrame(animate);

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      renderer.dispose();
      controls.dispose();
      gui.destroy();
    };
  }, []);

  return (
    <canvas
      className="w-[90vw] h-[70vh] rounded-lg border-8 border-white shadow-xl transform hover:scale-105 transition-transform duration-300"
      ref={canvasRef}
    />
  );
}

export default Light;
