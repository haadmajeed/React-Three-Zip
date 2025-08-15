import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GUI from "lil-gui";
import "./App.css";
import "./index.css";

gsap.registerPlugin(ScrollTrigger);

function Guig() {
    const canvasRef = useRef(null);
    const cubeRef = useRef(null); // Ref for the cube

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

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        const geometry = new THREE.BoxGeometry();
        const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(0, 0, 2);
        scene.add(cube);

        cubeRef.current = cube;

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableZoom = false;
        const gui = new GUI();
        const setting = { posX: 0, posY: 0, posZ: 0 };
        gui.add(setting, "posX", -5, 5, 0.1).onChange((value) => {
            cube.position.x = value;
        });
        gui.add(setting, "posY", -5, 5, 0.1).onChange((value) => {
            cube.position.y = value;
        });
        gui.add(setting, "posZ", -5, 5, 0.1).onChange((value) => {
            cube.position.z = value;
        });

        const animate = () => {
            requestAnimationFrame(animate);
            cube.rotation.x += 0.01;
            cube.rotation.y += 0.01;
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            renderer.dispose();
        };
    }, []);

   useEffect(() => {
  if (!cubeRef.current) return;

  // Make material transparent and set initial opacity
  cubeRef.current.material.transparent = true;
  cubeRef.current.material.opacity = 0;

  // Animate scale and position.z with gsap
  gsap.fromTo(
    cubeRef.current.scale,
    { x: 1, y: 1, z: 1 },
    {
      x: 1,
      y: 1,
      z: 1,
      scrollTrigger: {
        trigger: canvasRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        markers: true,
      },
      ease: "power2.inOut",
    }
  );

  gsap.fromTo(
    cubeRef.current.position,
    { z: 0 },
    {
      z: 5,
      scrollTrigger: {
        trigger: canvasRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        markers: true,
      },
      ease: "power2.inOut",
    }
  );

  // Animate material opacity separately
  gsap.fromTo(
    cubeRef.current.material,
    { opacity: 0 },
    {
      opacity: 1,
      scrollTrigger: {
        trigger: canvasRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        markers: true,
      },
      ease: "power2.inOut",
      onUpdate: () => {
        cubeRef.current.material.needsUpdate = true;
      },
    }
  );
}, []);

    return (
        <div style={{ height: "200vh" }}> {/* allow scroll */}
            <canvas
                className="w-[90vw] h-[70vh] rounded-lg border-8 border-white shadow-xl transform hover:scale-105 transition-transform duration-300"
                ref={canvasRef}
            />
        </div>
    );
}

export default Guig;
