import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function BackgroundCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const lowHardware = (navigator.hardwareConcurrency || 8) <= 4;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower = isMobile || lowHardware || reducedMotion;

    // Create scene and camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 6);

    // Create renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !lowPower,
      powerPreference: lowPower ? 'low-power' : 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.15 : 1.7));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0, 0);

    const canvas = renderer.domElement;
    canvas.id = 'bg-canvas';
    canvas.style.opacity = isMobile ? '0.22' : '0.92';
    containerRef.current.appendChild(canvas);

    // Lights
    scene.add(new THREE.AmbientLight(0x404060));
    const mainLight = new THREE.DirectionalLight(0xffffff, 1);
    mainLight.position.set(2, 3, 4);
    scene.add(mainLight);

    const fillLight = new THREE.PointLight(0x8b6bb1, 0.5);
    fillLight.position.set(-2, 1, 3);
    scene.add(fillLight);

    const backLight = new THREE.PointLight(0x4a9e8e, 0.4);
    backLight.position.set(0, 2, -3);
    scene.add(backLight);

    // Torus Knot (Gold)
    const knotGeo = new THREE.TorusKnotGeometry(1.2, 0.32, 180, 32, 3, 4);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xc8a96e,
      emissive: 0x221c0e,
      roughness: 0.25,
      metalness: 0.85,
      emissiveIntensity: 0.4
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    // Rotating Icosahedron (Teal)
    const icoGeo = new THREE.IcosahedronGeometry(0.8, 3);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x4a9e8e,
      emissive: 0x1a3a30,
      roughness: 0.35,
      metalness: 0.75,
      emissiveIntensity: 0.3
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(2.8, -1.2, -2);
    scene.add(ico);

    // Torus (Purple)
    const torusGeo = new THREE.TorusGeometry(0.6, 0.15, 16, 100);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x8b6bb1,
      emissive: 0x2a1a3a,
      roughness: 0.4,
      metalness: 0.7,
      emissiveIntensity: 0.25
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(-2.2, 1.5, -1.5);
    torus.rotation.x = Math.PI * 0.25;
    scene.add(torus);

    // Star dust
    const starCount = lowPower ? 400 : 1500;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 200;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 110;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 90 - 30;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xaaaaaa,
      size: lowPower ? 0.09 : 0.12,
      transparent: true,
      opacity: lowPower ? 0.25 : 0.6
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Amber dust particles
    const particleCount = lowPower ? 100 : 300;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 40;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      particlePos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc8a96e,
      size: lowPower ? 0.04 : 0.08,
      transparent: true,
      opacity: lowPower ? 0.15 : 0.3,
      sizeAttenuation: true
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interpolation colors
    const torusCurrent = new THREE.Color(0xc8a96e);
    const torusTarget = new THREE.Color(0xc8a96e);
    const starCurrent = new THREE.Color(0xaaaaaa);
    const starTarget = new THREE.Color(0xaaaaaa);

    const applyThemeTargets = () => {
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      torusTarget.set(light ? 0xb38b4a : 0xc8a96e);
      starTarget.set(light ? 0x7f7258 : 0xaaaaaa);
    };

    applyThemeTargets();

    const observer = new MutationObserver(applyThemeTargets);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Track mouse
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    document.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate primary objects
      knot.rotation.x += 0.0045;
      knot.rotation.y += 0.0065;
      knot.rotation.z += 0.0025;

      ico.rotation.x -= 0.0035;
      ico.rotation.y -= 0.0055;
      ico.rotation.z += 0.0015;

      torus.rotation.x += 0.003;
      torus.rotation.y += 0.0048;
      torus.rotation.z -= 0.002;

      // Rotate particles slightly
      stars.rotation.y += 0.00045;
      stars.rotation.x += 0.00025;

      particles.rotation.y += 0.0002;
      particles.rotation.x += 0.00015;

      // Camera parallax
      camera.position.x += (mouseX * 0.2 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 0.2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Smooth color transition on theme change
      torusCurrent.lerp(torusTarget, 0.07);
      starCurrent.lerp(starTarget, 0.07);
      knot.material.color.copy(torusCurrent);
      starMat.color.copy(starCurrent);

      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      canvas.style.opacity = window.innerWidth <= 768 ? '0.22' : '0.92';
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && containerRef.current.contains(canvas)) {
        containerRef.current.removeChild(canvas);
      }
      // Dispose materials & geometries
      knotGeo.dispose();
      knotMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0" aria-hidden="true" />;
}
