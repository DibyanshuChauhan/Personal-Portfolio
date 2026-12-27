import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CircleDot, Sparkles } from 'lucide-react';
import * as THREE from 'three';
import { gsap } from 'gsap';

export function PortraitShowcase() {
  const canvasRef = useRef(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let renderer;
    let animationFrame;
    let disposed = false;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0.1, 7.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 0);

    const stage = new THREE.Group();
    stage.rotation.set(-0.04, 0.12, 0);
    scene.add(stage);

    scene.add(new THREE.AmbientLight(0xffffff, 1.7));
    const limeLight = new THREE.PointLight(0xc5f36a, 10, 9);
    limeLight.position.set(-3, 2, 3);
    scene.add(limeLight);
    const whiteLight = new THREE.PointLight(0xffffff, 7, 8);
    whiteLight.position.set(3, -1, 4);
    scene.add(whiteLight);

    const loader = new THREE.TextureLoader();
    const portraitTexture = loader.load('/professional-portrait.png', () => {
      if (!disposed) setWebglReady(true);
    });
    portraitTexture.colorSpace = THREE.SRGBColorSpace;

    const sideMaterial = new THREE.MeshStandardMaterial({ color: 0x202d18, metalness: 0.72, roughness: 0.25 });
    const frontMaterial = new THREE.MeshBasicMaterial({ map: portraitTexture, color: 0xffffff });
    const portraitCard = new THREE.Mesh(
      new THREE.BoxGeometry(3.22, 3.22, 0.22),
      [sideMaterial, sideMaterial, sideMaterial, sideMaterial, frontMaterial, sideMaterial]
    );
    portraitCard.position.set(0, 0.08, 0.25);
    portraitCard.castShadow = true;
    stage.add(portraitCard);

    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(3.38, 3.38, 0.34)),
      new THREE.LineBasicMaterial({ color: 0xc5f36a, transparent: true, opacity: 0.95 })
    );
    frame.position.copy(portraitCard.position);
    stage.add(frame);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.12, 1.2),
      new THREE.MeshStandardMaterial({ color: 0xc5f36a, metalness: 0.55, roughness: 0.3 })
    );
    base.position.set(0, -1.82, 0.28);
    base.rotation.x = -0.12;
    stage.add(base);

    const geometry = new THREE.IcosahedronGeometry(0.13, 0);
    const nodeMaterial = new THREE.MeshStandardMaterial({ color: 0xc5f36a, emissive: 0x31440d, metalness: 0.5, roughness: 0.25 });
    const nodes = [
      [-2.05, 1.75, 0], [2.1, 1.3, -0.2], [2.15, -1.1, 0.35], [-2.12, -1.35, -0.2],
    ].map(([x, y, z]) => {
      const node = new THREE.Mesh(geometry, nodeMaterial);
      node.position.set(x, y, z);
      stage.add(node);
      return node;
    });

    const connectorMaterial = new THREE.LineBasicMaterial({ color: 0xc5f36a, transparent: true, opacity: 0.28 });
    const connectorPoints = nodes.map((node) => node.position.clone());
    connectorPoints.push(connectorPoints[0].clone());
    const connectorGeometry = new THREE.BufferGeometry().setFromPoints(connectorPoints);
    const connectors = new THREE.Line(connectorGeometry, connectorMaterial);
    stage.add(connectors);

    const resize = () => {
      const bounds = canvas.parentElement?.getBoundingClientRect();
      const width = bounds?.width || 400;
      const height = bounds?.height || 540;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const onPointerMove = (event) => {
      const bounds = canvas.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(stage.rotation, { x: y * -0.12, y: x * 0.24, duration: 1, ease: 'power3.out', overwrite: true });
      gsap.to(camera.position, { x: x * 0.32, y: y * -0.22, duration: 1, ease: 'power3.out', overwrite: true });
    };

    const onPointerLeave = () => {
      gsap.to(stage.rotation, { x: -0.04, y: 0.12, duration: 1.2, ease: 'elastic.out(1, 0.55)' });
      gsap.to(camera.position, { x: 0, y: 0.1, duration: 1.2, ease: 'power3.out' });
    };

    resize();
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', resize);

    const intro = gsap.fromTo(portraitCard.scale, { x: 0.72, y: 0.72, z: 0.72 }, { x: 1, y: 1, z: 1, duration: 1.6, ease: 'elastic.out(1, 0.52)' });
    const cardFloat = gsap.to(portraitCard.position, { y: 0.2, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    const frameFloat = gsap.to(frame.position, { y: 0.2, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    const showcaseRotation = gsap.to(portraitCard.rotation, { y: -0.12, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    const frameRotation = gsap.to(frame.rotation, { y: -0.12, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    const nodeRotation = gsap.to(nodes.map((node) => node.rotation), { z: Math.PI * 2, duration: 10, repeat: -1, ease: 'none' });

    const render = () => {
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(render);
    };
    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      [intro, cardFloat, frameFloat, showcaseRotation, frameRotation, nodeRotation].forEach((tween) => tween.kill());
      renderer.dispose();
      portraitTexture.dispose();
      portraitCard.geometry.dispose();
      sideMaterial.dispose();
      frontMaterial.dispose();
      frame.geometry.dispose();
      frame.material.dispose();
      base.geometry.dispose();
      base.material.dispose();
      geometry.dispose();
      nodeMaterial.dispose();
      connectorGeometry.dispose();
      connectorMaterial.dispose();
    };
  }, []);

  return (
    <div className="portrait-stage portrait-three-stage">
      <div className={`portrait-card portrait-three-card ${webglReady ? 'portrait-webgl-ready' : ''}`}>
        <div className="portrait-image-wrap">
          <img src="/professional-portrait.png" alt="Professional portrait of Dibyanshu Chauhan" className={`portrait-fallback ${webglReady ? 'portrait-fallback-hidden' : ''}`} />
          <canvas ref={canvasRef} className="portrait-webgl" aria-label="Interactive 3D portrait showcase" />
          <div className="portrait-glow" aria-hidden="true" />
        </div>
        <div className="portrait-status"><span className="inline-flex items-center gap-2"><CircleDot className="h-3.5 w-3.5 text-(--accent)" aria-hidden="true" />3D IDENTITY FIELD</span><span>WEBGL // 02</span></div>
        <div className="portrait-caption"><div><span className="font-mono-tech block text-[10px] tracking-[0.16em] text-(--accent) uppercase">FULL-STACK // AI ENGINEERING</span><span className="font-display mt-1 block text-xl font-bold text-[var(--text-primary)]">Dibyanshu Chauhan</span></div><Sparkles className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" /></div>
      </div>
      <div className="portrait-float-tag portrait-float-tag-top"><span className="font-mono-tech text-[10px] tracking-[0.14em] text-(--text-secondary) uppercase">A portfolio with dimension</span><ArrowUpRight className="h-3.5 w-3.5 text-(--accent)" aria-hidden="true" /></div>
      <div className="portrait-float-tag portrait-float-tag-bottom font-mono-tech text-[10px] tracking-[0.14em] text-(--text-secondary) uppercase">Rishikesh // India</div>
    </div>
  );
}
