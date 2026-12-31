import React, { useEffect, useRef } from 'react';

export default function PlexusBackground() {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const focalLength = 540;
    const nodes = [];
    const dust = [];

    const createNode = (w, h) => ({
      x: (Math.random() - 0.5) * w * 1.45,
      y: (Math.random() - 0.5) * h * 1.45,
      z: Math.random() * 260 - 60,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      vz: (Math.random() - 0.5) * 0.18
    });

    const createDust = (w, h) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.3 + 0.5,
      alpha: Math.random() * 0.35 + 0.12
    });

    const syncParticleDensity = (w, h) => {
      const targetNodes = Math.min(110, Math.max(38, Math.round((w * h) / 16500)));
      const targetDust = Math.min(90, Math.max(32, Math.round((w * h) / 21000)));

      while (nodes.length < targetNodes) nodes.push(createNode(w, h));
      if (nodes.length > targetNodes) nodes.length = targetNodes;

      while (dust.length < targetDust) dust.push(createDust(w, h));
      if (dust.length > targetDust) dust.length = targetDust;

      // Clamp any out-of-range dust particles cleanly after viewport shrinks
      dust.forEach((p) => {
        if (p.x > w) p.x = Math.random() * w;
        if (p.y > h) p.y = Math.random() * h;
      });
    };

    const updateCanvasSize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width || window.innerWidth));
      height = Math.max(1, Math.round(rect.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncParticleDensity(width, height);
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

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', updateCanvasSize);

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateCanvasSize);
      resizeObserver.observe(stage);
    }

    const prefersReducedMotion = () =>
      Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const drawFrame = (shouldStep) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

      if (shouldStep) {
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
      }

      // Draw subtle uniform ambient silver/gray micro-particles across full viewport
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        if (shouldStep) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0) d.x = width;
          if (d.x > width) d.x = 0;
          if (d.y < 0) d.y = height;
          if (d.y > height) d.y = 0;
        }
        ctx.fillStyle = isDark
          ? `rgba(192, 192, 200, ${d.alpha})`
          : `rgba(82, 82, 91, ${d.alpha * 0.55})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const rotY = (mouseX - width / 2) * 0.0001;
      const rotX = (mouseY - height / 2) * 0.0001;
      const boundX = width * 0.78;
      const boundY = height * 0.78;

      const projected = [];

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (shouldStep) {
          node.x += node.vx;
          node.y += node.vy;
          node.z += node.vz;

          if (node.x < -boundX) node.x = boundX;
          if (node.x > boundX) node.x = -boundX;
          if (node.y < -boundY) node.y = boundY;
          if (node.y > boundY) node.y = -boundY;
          if (node.z < -60) node.z = 200;
          if (node.z > 200) node.z = -60;
        }

        const x1 = node.x * Math.cos(rotY) + node.z * Math.sin(rotY);
        const z1 = -node.x * Math.sin(rotY) + node.z * Math.cos(rotY);
        const y2 = node.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = node.y * Math.sin(rotX) + z1 * Math.cos(rotX);

        if (focalLength + z2 <= 40) continue;

        const scale = focalLength / (focalLength + z2);
        const px = x1 * scale + width / 2;
        const py = y2 * scale + height / 2;

        if (px >= -80 && px <= width + 80 && py >= -80 && py <= height + 80) {
          projected.push({ x: px, y: py, scale, z: z2 });
        }
      }

      const linkDist = Math.min(175, Math.max(115, Math.min(width, height) * 0.22));

      // Connecting constellation lines
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            const rawAlpha = (1 - dist / linkDist) * (isDark ? 0.22 : 0.12) * Math.min(p1.scale, p2.scale);
            const alpha = Math.max(0, Math.min(0.26, rawAlpha));

            if (alpha > 0.01) {
              ctx.strokeStyle = isDark
                ? `rgba(192, 192, 198, ${alpha})`
                : `rgba(24, 24, 27, ${alpha})`;
              ctx.lineWidth = Math.max(0.45, 0.85 * Math.min(p1.scale, p2.scale));
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      // Subtle mouse proximity lines
      const pointerDist = linkDist * 1.1;
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const distSq = dx * dx + dy * dy;

        if (distSq < pointerDist * pointerDist) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / pointerDist) * (isDark ? 0.3 : 0.16) * p.scale;
          if (alpha > 0.01) {
            ctx.strokeStyle = isDark
              ? `rgba(229, 231, 235, ${Math.min(0.32, alpha)})`
              : `rgba(16, 17, 20, ${Math.min(0.2, alpha)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(mouseX, mouseY);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // Crisp silver/gray node dots
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const radius = Math.max(1.1, p.scale * 2.0);
        const rawAlpha = (280 - p.z) / 360;
        const alpha = Math.max(0.18, Math.min(0.65, rawAlpha));

        ctx.fillStyle = isDark
          ? `rgba(228, 228, 231, ${alpha * 0.72})`
          : `rgba(82, 82, 91, ${alpha * 0.48})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      const reduced = prefersReducedMotion();
      drawFrame(!reduced);
      if (!reduced) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', updateCanvasSize);
      if (resizeObserver) resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="bg-stage" ref={stageRef} aria-hidden="true">
      <div className="bg-grid-pattern" />
      <div className="bg-glow-1" />
      <div className="bg-glow-2" />
      <canvas id="canvas-3d" ref={canvasRef} />
    </div>
  );
}
