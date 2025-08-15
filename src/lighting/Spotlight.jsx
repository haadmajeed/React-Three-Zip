import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import GUI from "lil-gui";


function Spotlight() {
  const canvasRef = useRef(null);
  const spotLightRef = useRef(null);
  const guiRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Scene and camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 7);

    const controls = new OrbitControls(camera, renderer.domElement);

    // Ground plane
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshStandardMaterial({ color: 0x444444 })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -1;
    plane.receiveShadow = true;
    scene.add(plane);

    // Cubes
    const cube1 = new THREE.Mesh(
      new THREE.BoxGeometry(),
      new THREE.MeshStandardMaterial({ color: 0x00ff00 })
    );
    cube1.position.set(-1, 0, 0);
    cube1.castShadow = true;
    scene.add(cube1);

    const cube2 = new THREE.Mesh(
      new THREE.ConeGeometry(),
      new THREE.MeshStandardMaterial({ color: "white" })
    );
    cube2.position.set(1, 0, 0);
    cube2.castShadow = true;
    scene.add(cube2);

    const cube3 = new THREE.Mesh(
      new THREE.TorusGeometry(0.5, 0.2, 16, 100),
      new THREE.MeshStandardMaterial({ color: "white" })
    );
    cube3.position.set(0, 0, -1);
    cube3.rotation.x = Math.PI / 2;
    cube3.castShadow = true;
    scene.add(cube3);

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // Spotlight params object for GUI binding
    const spotParams = {
      color: "#00ff00",
      intensity: 50,
      distance: 10,
      angle: Math.PI / 4,
      penumbra: 0.2,
      decay: 2,
      x: 0,
      y: 5,
      z: 3,
      targetX: 3,
      targetY: 0,
      targetZ: 0,
    };

    // Create spotlight
    const spotLight = new THREE.SpotLight(
      spotParams.color,
      spotParams.intensity,
      spotParams.distance,
      spotParams.angle,
      spotParams.penumbra,
      spotParams.decay
    );
    spotLight.position.set(spotParams.x, spotParams.y, spotParams.z);
    spotLight.castShadow = true;
    spotLight.power = spotParams.intensity * 34;
    scene.add(spotLight);
    scene.add(spotLight.target);
    spotLight.target.position.set(spotParams.targetX, spotParams.targetY, spotParams.targetZ);

    spotLightRef.current = spotLight;

    const spotLightHelper = new THREE.SpotLightHelper(spotLight);
    scene.add(spotLightHelper);

    // Setup dat.GUI
    const gui = new GUI();
    guiRef.current = gui;

    gui.addColor(spotParams, "color").onChange((val) => {
      spotLight.color.set(val);
    });
    gui.add(spotParams, "intensity", 0, 100).onChange((val) => {
      spotLight.intensity = val;
      spotLight.power = val * 34;
    });
    gui.add(spotParams, "distance", 0, 30).onChange((val) => {
      spotLight.distance = val;
    });
    gui.add(spotParams, "angle", 0, Math.PI / 2).step(0.01).onChange((val) => {
      spotLight.angle = val;
    });
    gui.add(spotParams, "penumbra", 0, 1).step(0.01).onChange((val) => {
      spotLight.penumbra = val;
    });
    gui.add(spotParams, "decay", 0, 3).step(0.01).onChange((val) => {
      spotLight.decay = val;
    });

    gui.add(spotParams, "x", -10, 10).onChange((val) => {
      spotLight.position.x = val;
    });
    gui.add(spotParams, "y", 0, 10).onChange((val) => {
      spotLight.position.y = val;
    });
    gui.add(spotParams, "z", -10, 10).onChange((val) => {
      spotLight.position.z = val;
    });

    gui.add(spotParams, "targetX", -10, 10).onChange((val) => {
      spotLight.target.position.x = val;
    });
    gui.add(spotParams, "targetY", -10, 10).onChange((val) => {
      spotLight.target.position.y = val;
    });
    gui.add(spotParams, "targetZ", -10, 10).onChange((val) => {
      spotLight.target.position.z = val;
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Rotate cube1 for some motion
      cube1.rotation.x += 0.01;
      cube1.rotation.y += 0.01;

      spotLightHelper.update();
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup on unmount
    return () => {
      gui.destroy();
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

export default Spotlight;
