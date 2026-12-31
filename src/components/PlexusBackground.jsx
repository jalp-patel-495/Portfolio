import React, { useEffect, useRef } from 'react';

export default function PlexusBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = window.devicePixelRatio || 1;

    const updateCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateCanvasSize();

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const handleMouseMove = (e) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleResize = () => {
      updateCanvasSize();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const numNodes = 64;
    const nodes = [];

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * 400 - 100,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        vz: (Math.random() - 0.5) * 0.25
      });
    }

    const focalLength = 360;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const rotY = (mouseX - width / 2) * 0.00014;
      const rotX = (mouseY - height / 2) * 0.00014;

      const projected = [];

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        node.z += node.vz;

        const boundX = width * 0.78;
        const boundY = height * 0.78;

        if (node.x < -boundX) node.x = boundX;
        if (node.x > boundX) node.x = -boundX;
        if (node.y < -boundY) node.y = boundY;
        if (node.y > boundY) node.y = -boundY;
        if (node.z < -100) node.z = 300;
        if (node.z > 300) node.z = -100;

        const x = node.x;
        const y = node.y;
        const z = node.z;

        const x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
        const z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);

        const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);

        if (focalLength + z2 <= 20) return;

        const scale = focalLength / (focalLength + z2);
        const px = x1 * scale + width / 2;
        const py = y2 * scale + height / 2;

        projected.push({ x: px, y: py, scale, z: z2 });
      });

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      // Subtle architectural connecting lines
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 155) {
            const rawAlpha = (1 - dist / 155) * (isDark ? 0.16 : 0.11) * Math.min(p1.scale, p2.scale);
            const alpha = Math.max(0, Math.min(0.22, rawAlpha));

            if (alpha > 0.01) {
              ctx.strokeStyle = isDark
                ? `rgba(192, 192, 192, ${alpha})`
                : `rgba(16, 17, 20, ${alpha})`;
              ctx.lineWidth = Math.max(0.4, 0.85 * Math.min(p1.scale, p2.scale));
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      // Subtle mouse proximity lines
      projected.forEach((p) => {
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 165) {
          const alpha = (1 - dist / 165) * (isDark ? 0.24 : 0.16) * p.scale;
          if (alpha > 0.01) {
            ctx.strokeStyle = isDark
              ? `rgba(229, 231, 235, ${Math.min(0.26, alpha)})`
              : `rgba(16, 17, 20, ${Math.min(0.22, alpha)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(mouseX, mouseY);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      });

      // Crisp node dots
      projected.forEach((p) => {
        const radius = Math.max(1, p.scale * 1.9);
        const rawAlpha = (400 - p.z) / 500;
        const alpha = Math.max(0.1, Math.min(0.45, rawAlpha));

        ctx.fillStyle = isDark
          ? `rgba(229, 231, 235, ${alpha * 0.55})`
          : `rgba(82, 82, 91, ${alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      const prefersReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas id="canvas-3d" ref={canvasRef} />
      <div className="bg-grid-pattern" aria-hidden="true" />
      <div className="bg-glow-1" aria-hidden="true" />
      <div className="bg-glow-2" aria-hidden="true" />
    </>
  );
}
