import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import "./App.css";
import "./index.css";
function App() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color("black");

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


        const geometry = new THREE.BoxGeometry(1,2);
        const material = new THREE.MeshStandardMaterial({ color: 0x00ff00,
            wireframe:true,
        });
        const cube1 = new THREE.Mesh(geometry, material);

        const geometry1 = new THREE.BoxGeometry();
        const material1 = new THREE.MeshStandardMaterial({ color: "red" });
        const cube2 = new THREE.Mesh(geometry1, material1);

        cube2.scale.set(2, 0.5, 1);
        cube1.scale.set(0.5, 0.5, 0.5);
        cube1.position.set(-2,0,0);
        cube2.position.set(2,0,0);
        cube1.rotation.set(Math.PI/4 , Math.PI/2 , Math.PI)
        cube1.scale.multiplyScalar(2);
        //this mulitplt the scale you have set in the previous part 
        scene.add(cube1);
        scene.add(cube2);
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enablePan = false;
        controls.minPolarAngle = Math.PI / 2;  // 90 degrees
        controls.maxPolarAngle = Math.PI / 2;  // 90 degrees
        const animate = () => {
            requestAnimationFrame(animate);

            // cube2.rotation.x += 0.01;
            // cube2.rotation.y += 0.01;
            const scaleFactor = 1+Math.sin(Date.now()* 0.002) * 0.5;
            cube2.scale.set(2*scaleFactor,0.5*scaleFactor);
            cube1.position.y=Math.sin(Date.now()*0.0008) ;
            controls.update();
            renderer.render(scene, camera);
        };
        animate();



        return () => {
            renderer.dispose();
        };
    }, []);

    return (
        <canvas
            className="w-[90vw] h-[70vh] rounded-lg border-8 border-white shadow-xl transform hover:scale-105 transition-transform duration-300"
            ref={canvasRef}
        />

    );
}

export default App;
