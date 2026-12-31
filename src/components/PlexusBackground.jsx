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

    const focalLength = 560;
    const nodes = [];
    const dust = [];
    let circuits = [];

    const createNode = (w, h) => ({
      x: (Math.random() - 0.5) * w * 1.45,
      y: (Math.random() - 0.5) * h * 1.45,
      z: Math.random() * 260 - 60,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      vz: (Math.random() - 0.5) * 0.14,
      phase: Math.random() * Math.PI * 2,
      glowEligible: Math.random() < 0.28
    });

    const createDust = (w, h) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -Math.random() * 0.14 - 0.04,
      r: Math.random() * 1.15 + 0.45,
      alpha: Math.random() * 0.32 + 0.14,
      depth: Math.random() * 0.6 + 0.4
    });

    const buildCircuitTraces = (w, h) => {
      const count = Math.min(18, Math.max(8, Math.round((w * h) / 115000)));
      const grid = 48;
      const snap = (v) => Math.round(v / grid) * grid;
      const result = [];

      for (let i = 0; i < count; i++) {
        // Distribute starting anchors across viewport sectors for even coverage
        const cols = Math.max(3, Math.round(Math.sqrt(count)));
        const col = i % cols;
        const row = Math.floor(i / cols);
        const rows = Math.ceil(count / cols);

        const sx = snap(((col + 0.2 + Math.random() * 0.6) / cols) * w);
        const sy = snap(((row + 0.2 + Math.random() * 0.6) / rows) * h);

        const horizFirst = i % 2 === 0;
        const dirX = Math.random() < 0.5 ? 1 : -1;
        const dirY = Math.random() < 0.5 ? 1 : -1;
        const seg1 = grid * (2 + Math.floor(Math.random() * 3));
        const chamfer = grid * 0.75;
        const seg2 = grid * (1 + Math.floor(Math.random() * 3));

        let points;
        if (horizFirst) {
          const p1x = sx + dirX * seg1;
          const p2x = p1x + dirX * chamfer;
          const p2y = sy + dirY * chamfer;
          const p3x = p2x + dirX * seg2;
          points = [
            { x: sx, y: sy },
            { x: p1x, y: sy },
            { x: p2x, y: p2y },
            { x: p3x, y: p2y }
          ];
        } else {
          const p1y = sy + dirY * seg1;
          const p2x = sx + dirX * chamfer;
          const p2y = p1y + dirY * chamfer;
          const p3y = p2y + dirY * seg2;
          points = [
            { x: sx, y: sy },
            { x: sx, y: p1y },
            { x: p2x, y: p2y },
            { x: p2x, y: p3y }
          ];
        }

        // Precompute segment cumulative lengths for smooth constant-speed data pulses
        const segLengths = [];
        let totalLen = 0;
        for (let k = 0; k < points.length - 1; k++) {
          const dx = points[k + 1].x - points[k].x;
          const dy = points[k + 1].y - points[k].y;
          const len = Math.hypot(dx, dy);
          segLengths.push(len);
          totalLen += len;
        }

        result.push({
          points,
          segLengths,
          totalLen: Math.max(1, totalLen),
          progress: Math.random(),
          speed: 0.0011 + Math.random() * 0.0012,
          primary: i % 3 === 0,
          depth: 0.35 + (i % 3) * 0.18
        });
      }
      return result;
    };

    const syncParticleDensity = (w, h) => {
      const targetNodes = Math.min(96, Math.max(36, Math.round((w * h) / 18500)));
      const targetDust = Math.min(75, Math.max(28, Math.round((w * h) / 24000)));

      while (nodes.length < targetNodes) nodes.push(createNode(w, h));
      if (nodes.length > targetNodes) nodes.length = targetNodes;

      while (dust.length < targetDust) dust.push(createDust(w, h));
      if (dust.length > targetDust) dust.length = targetDust;

      dust.forEach((p) => {
        if (p.x > w) p.x = Math.random() * w;
        if (p.y > h) p.y = Math.random() * h;
      });

      circuits = buildCircuitTraces(w, h);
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
    let scrollY = window.scrollY || 0;
    let smoothScrollY = scrollY;

    const handleMouseMove = (e) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateCanvasSize);

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateCanvasSize);
      resizeObserver.observe(stage);
    }

    const prefersReducedMotion = () =>
      Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const pointAlongTrace = (trace, t) => {
      const target = Math.max(0, Math.min(1, t)) * trace.totalLen;
      let acc = 0;
      for (let i = 0; i < trace.segLengths.length; i++) {
        const len = trace.segLengths[i];
        if (acc + len >= target || i === trace.segLengths.length - 1) {
          const localT = len > 0 ? (target - acc) / len : 0;
          const a = trace.points[i];
          const b = trace.points[i + 1];
          return {
            x: a.x + (b.x - a.x) * localT,
            y: a.y + (b.y - a.y) * localT
          };
        }
        acc += len;
      }
      return trace.points[0];
    };

    const drawFrame = (timeMs, shouldStep) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

      if (shouldStep) {
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
        smoothScrollY += (scrollY - smoothScrollY) * 0.08;
      }

      const normMouseX = (mouseX - width / 2) / Math.max(1, width);
      const normMouseY = (mouseY - height / 2) / Math.max(1, height);

      // 1. Thin Silver Circuit-Board Lines & Slowly Moving Digital Data Points
      for (let i = 0; i < circuits.length; i++) {
        const tr = circuits[i];
        const pxOffset = -normMouseX * 14 * tr.depth;
        const pyOffset = -normMouseY * 14 * tr.depth - (smoothScrollY * 0.03 * tr.depth) % 96;

        ctx.save();
        ctx.translate(pxOffset, pyOffset);

        ctx.beginPath();
        ctx.moveTo(tr.points[0].x, tr.points[0].y);
        for (let k = 1; k < tr.points.length; k++) {
          ctx.lineTo(tr.points[k].x, tr.points[k].y);
        }
        ctx.strokeStyle = isDark
          ? tr.primary
            ? 'rgba(119, 119, 119, 0.24)'
            : 'rgba(51, 51, 51, 0.55)'
          : tr.primary
            ? 'rgba(82, 82, 91, 0.14)'
            : 'rgba(161, 161, 170, 0.22)';
        ctx.lineWidth = tr.primary ? 1.0 : 0.8;
        ctx.stroke();

        // Circuit terminal pads
        const first = tr.points[0];
        const last = tr.points[tr.points.length - 1];
        for (const pt of [first, last]) {
          ctx.fillStyle = isDark ? '#080808' : '#FFFFFF';
          ctx.strokeStyle = isDark ? 'rgba(119, 119, 119, 0.36)' : 'rgba(113, 113, 122, 0.28)';
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Slowly moving digital data pulse along the circuit line
        if (shouldStep) {
          tr.progress = (tr.progress + tr.speed) % 1;
        }
        const head = pointAlongTrace(tr, tr.progress);
        const tail = pointAlongTrace(tr, Math.max(0, tr.progress - 0.08));

        if (isDark) {
          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, 'rgba(119, 119, 119, 0)');
          grad.addColorStop(0.6, 'rgba(163, 163, 163, 0.45)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0.88)');
          ctx.strokeStyle = grad;
        } else {
          ctx.strokeStyle = 'rgba(24, 24, 27, 0.32)';
        }
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();

        // Subtle glowing data point at pulse head
        ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(16, 17, 20, 0.55)';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // 2. Subtle Animated Particles (#A3A3A3) with gentle parallax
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
        const drawX = d.x - normMouseX * 10 * d.depth;
        const drawY = ((d.y - smoothScrollY * 0.05 * d.depth) % height + height) % height;

        ctx.fillStyle = isDark
          ? `rgba(163, 163, 163, ${d.alpha})`
          : `rgba(82, 82, 91, ${d.alpha * 0.55})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. 3D Digital Network Connections & Glowing White Nodes
      const rotY = normMouseX * 0.09;
      const rotX = normMouseY * 0.09;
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
          projected.push({
            x: px,
            y: py,
            scale,
            z: z2,
            phase: node.phase,
            glowEligible: node.glowEligible
          });
        }
      }

      const linkDist = Math.min(172, Math.max(115, Math.min(width, height) * 0.22));
      const primaryCutoff = linkDist * 0.62;

      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / linkDist;
            const depthFactor = Math.min(p1.scale, p2.scale);
            const isPrimary = dist < primaryCutoff;

            if (isDark) {
              const alpha = isPrimary
                ? Math.min(0.28, falloff * 0.34 * depthFactor)
                : Math.min(0.28, falloff * 0.38 * depthFactor);
              if (alpha > 0.015) {
                // Primary lines #777777, Secondary lines #333333
                ctx.strokeStyle = isPrimary
                  ? `rgba(119, 119, 119, ${alpha})`
                  : `rgba(51, 51, 51, ${Math.min(0.55, alpha * 1.6)})`;
                ctx.lineWidth = isPrimary ? 0.85 * depthFactor : 0.65 * depthFactor;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
              }
            } else {
              const alpha = Math.min(0.16, falloff * 0.18 * depthFactor);
              if (alpha > 0.015) {
                ctx.strokeStyle = isPrimary
                  ? `rgba(24, 24, 27, ${alpha})`
                  : `rgba(113, 113, 122, ${alpha * 0.7})`;
                ctx.lineWidth = isPrimary ? 0.8 * depthFactor : 0.6 * depthFactor;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      // Subtle pointer proximity links
      const pointerDist = linkDist * 1.05;
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const distSq = dx * dx + dy * dy;

        if (distSq < pointerDist * pointerDist) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / pointerDist) * (isDark ? 0.28 : 0.16) * p.scale;
          if (alpha > 0.015) {
            ctx.strokeStyle = isDark
              ? `rgba(163, 163, 163, ${Math.min(0.32, alpha)})`
              : `rgba(16, 17, 20, ${Math.min(0.2, alpha)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(mouseX, mouseY);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // Small glowing white connection nodes (#FFFFFF)
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const radius = Math.max(1.0, p.scale * 1.75);
        const depthAlpha = Math.max(0.25, Math.min(0.85, (280 - p.z) / 340));

        // Occasional soft silver/white halo pulse without heavy GPU shadowBlur
        if (isDark && p.glowEligible) {
          const pulse = 0.5 + 0.5 * Math.sin(timeMs * 0.0018 + p.phase);
          if (pulse > 0.2) {
            ctx.fillStyle = `rgba(255, 255, 255, ${0.14 * pulse * depthAlpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius * (2.6 + pulse * 1.2), 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${depthAlpha * 0.82})`
          : `rgba(39, 39, 42, ${depthAlpha * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = (timeMs) => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }
      const reduced = prefersReducedMotion();
      drawFrame(timeMs || 0, !reduced);
      if (!reduced) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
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
