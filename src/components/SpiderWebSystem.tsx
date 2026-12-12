"use client";

import React, { useEffect, useRef } from "react";

interface RadialWeb {
  id: number;
  x: number;
  y: number;
  radius: number;
  spokes: number;
  rings: number;
  rotation: number;
  progress: number;
  opacity: number;
  createdAt: number;
  jitterSeed: number[];
}

interface SilkTether {
  fromX: number;
  fromY: number;
  opacity: number;
  createdAt: number;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpAngle(current: number, target: number, t: number) {
  let diff = target - current;
  while (diff < -Math.PI) diff += Math.PI * 2;
  while (diff > Math.PI) diff -= Math.PI * 2;
  return current + diff * t;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function SpiderWebSystem() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getSpiderScale = (w: number) => {
      if (w < 640) return 1.16;
      if (w < 1024) return 1.48;
      return 1.78;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const makeSeed = (count: number) =>
      Array.from({ length: count }, (_, i) => Math.sin(i * 19.47 + 2.3) * 0.13);

    const webs: RadialWeb[] = [];
    let nextWebId = 1;
    let activeTether: SilkTether | null = null;

    const pickNextWaypoint = (fromX: number, fromY: number) => {
      const marginX = width < 640 ? 54 : 90;
      const marginY = width < 640 ? 80 : 100;
      // Walk smoothly across wide natural points in the viewport
      let nx = marginX + Math.random() * Math.max(100, width - marginX * 2);
      let ny = marginY + Math.random() * Math.max(120, height - marginY * 2);
      if (Math.hypot(nx - fromX, ny - fromY) < 160) {
        nx = fromX > width * 0.5 ? marginX + 40 : width - marginX - 40;
        ny = fromY > height * 0.5 ? marginY + 50 : height - marginY - 50;
      }
      return { x: nx, y: ny };
    };

    const spider = {
      x: Math.max(width * 0.62, 200),
      y: Math.min(height * 0.34, 280),
      targetX: width * 0.42,
      targetY: height * 0.46,
      angle: Math.PI * 0.78,
      targetAngle: Math.PI * 0.78,
      walkCycle: 0,
      speed: 78,
      crouch: 0,
      scrollOffsetY: 0,
      lastScrollY: window.scrollY,
      pulseGlow: 0,
      fleeTimer: 0,
      panicLabelTimer: 0,
      isHovered: false,
    };

    const mouse = {
      x: -9999,
      y: -9999,
      active: false,
    };

    let lastTime = performance.now();

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - spider.lastScrollY;
      spider.lastScrollY = currentY;
      spider.scrollOffsetY = clamp(spider.scrollOffsetY - delta * 0.14, -24, 24);
    };

    const spawnWebAtSpider = (x: number, y: number) => {
      webs.push({
        id: nextWebId++,
        x,
        y,
        radius: width < 640 ? 68 : 96,
        spokes: 12,
        rings: 6,
        rotation: Math.random() * Math.PI * 2,
        progress: 0.1,
        opacity: 0.78,
        createdAt: performance.now(),
        jitterSeed: makeSeed(24),
      });

      // Keep at most 4 recent webs so screen remains clean
      if (webs.length > 4) {
        webs.shift();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;

      const drawY = spider.y + spider.scrollOffsetY;
      const distToSpider = Math.hypot(e.clientX - spider.x, e.clientY - drawY);
      const hitRadius = width < 640 ? 64 : 84;

      // ONLY react when the user clicks ON the spider!
      // Clicking anywhere else ("another side") does NOT throw any web.
      if (distToSpider > hitRadius) {
        return;
      }

      // 1. Throw/drop a crisp geometric web ("jaal") right where the spider is!
      const webX = spider.x;
      const webY = drawY;
      spawnWebAtSpider(webX, webY);

      // 2. Attach long silk tether from that web center to the fleeing spider
      activeTether = {
        fromX: webX,
        fromY: webY,
        opacity: 0.85,
        createdAt: performance.now(),
      };

      spider.crouch = 1;
      spider.pulseGlow = 1;
      spider.panicLabelTimer = 1.45;
      spider.fleeTimer = 1.25;

      // 3. Pick a far side of the viewport to run fast toward ("then vo side se run kare")
      const runToLeft = spider.x >= width * 0.45;
      const runToTop = spider.y >= height * 0.5;
      const sideMargin = width < 640 ? 48 : 84;

      spider.targetX = runToLeft
        ? clamp(sideMargin + Math.random() * (width * 0.18), sideMargin, width - sideMargin)
        : clamp(width - sideMargin - Math.random() * (width * 0.18), sideMargin, width - sideMargin);
      spider.targetY = runToTop
        ? clamp(84 + Math.random() * (height * 0.25), 76, height - 76)
        : clamp(height - 90 - Math.random() * (height * 0.25), 76, height - 76);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const drawRadialWeb = (web: RadialWeb) => {
      const p = clamp(web.progress, 0, 1);
      if (p <= 0.01 || web.opacity <= 0.01) return;

      const rMax = web.radius * p;
      ctx.save();
      ctx.translate(web.x, web.y);
      ctx.rotate(web.rotation);

      // Radial anchor spokes
      ctx.strokeStyle = `rgba(228, 228, 231, ${web.opacity * 0.56})`;
      ctx.lineWidth = 0.9;
      for (let i = 0; i < web.spokes; i++) {
        const a =
          (i / web.spokes) * Math.PI * 2 +
          (web.jitterSeed[i % 12] || 0) * 0.3;
        const spokeLen = rMax * (1.06 + (i % 3 === 0 ? 0.18 : 0.04));
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * spokeLen, Math.sin(a) * spokeLen);
        ctx.stroke();
      }

      // Concentric spiral rings with natural catenary sag
      for (let ring = 1; ring <= web.rings; ring++) {
        const ringRatio = ring / web.rings;
        if (p < ringRatio * 0.38) continue;
        const ringRadius = rMax * ringRatio;

        ctx.strokeStyle = `rgba(244, 244, 245, ${
          web.opacity * (0.42 + ringRatio * 0.34)
        })`;
        ctx.lineWidth = ring === web.rings ? 1.0 : 0.7;
        ctx.beginPath();

        for (let i = 0; i <= web.spokes; i++) {
          const idx = i % web.spokes;
          const a =
            (idx / web.spokes) * Math.PI * 2 +
            (web.jitterSeed[idx % 12] || 0) * 0.3;
          const r =
            ringRadius *
            (0.95 + (web.jitterSeed[(idx + ring) % 12] || 0) * 0.24);
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;

          if (i === 0) {
            ctx.moveTo(px, py);
          } else {
            const prevIdx = (i - 1) % web.spokes;
            const prevA =
              (prevIdx / web.spokes) * Math.PI * 2 +
              (web.jitterSeed[prevIdx % 12] || 0) * 0.3;
            const prevR =
              ringRadius *
              (0.95 + (web.jitterSeed[(prevIdx + ring) % 12] || 0) * 0.24);
            const midA = (prevA + a) * 0.5;
            const sagR = ((prevR + r) * 0.5) * 0.9;
            ctx.quadraticCurveTo(
              Math.cos(midA) * sagR,
              Math.sin(midA) * sagR,
              px,
              py
            );
          }
        }
        ctx.stroke();
      }

      // Center anchor dot
      ctx.beginPath();
      ctx.arc(0, 0, 2.2 * p, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${web.opacity * 0.8})`;
      ctx.fill();

      ctx.restore();
    };

    const drawHudBadge = (
      x: number,
      y: number,
      text: string,
      isPanic: boolean
    ) => {
      ctx.save();
      ctx.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      const metrics = ctx.measureText(text);
      const padX = 10;
      const boxW = metrics.width + padX * 2;
      const boxH = 22;
      const bx = clamp(x - boxW / 2, 12, width - boxW - 12);
      const by = Math.max(14, y - 54);

      ctx.fillStyle = isPanic
        ? "rgba(24, 10, 12, 0.92)"
        : "rgba(15, 15, 19, 0.88)";
      ctx.strokeStyle = isPanic
        ? "rgba(239, 68, 68, 0.65)"
        : "rgba(255, 255, 255, 0.18)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isPanic ? "#f87171" : "#e4e4e7";
      ctx.textBaseline = "middle";
      ctx.fillText(text, bx + padX, by + boxH / 2 + 0.5);
      ctx.restore();
    };

    const drawSpider = (timeSec: number) => {
      const s = getSpiderScale(width);
      const drawY = spider.y + spider.scrollOffsetY;
      const recoilScale = 1 - spider.crouch * 0.12;
      const walkBob =
        Math.sin(spider.walkCycle * 2) * clamp(spider.speed * 0.008, 0, 1.8);

      // Draw silk tether connecting the thrown web back to the running spider
      if (activeTether && activeTether.opacity > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(activeTether.fromX, activeTether.fromY);
        ctx.lineTo(spider.x, drawY);
        ctx.strokeStyle = `rgba(244, 244, 245, ${activeTether.opacity * 0.62})`;
        ctx.lineWidth = 1.05;
        ctx.stroke();
        ctx.restore();
      }

      // Subtle crimson pulse when clicked
      if (spider.pulseGlow > 0.02) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(
          spider.x,
          drawY,
          (1 - spider.pulseGlow) * 44 * s + 12,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = `rgba(239, 68, 68, ${spider.pulseGlow * 0.6})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(spider.x, drawY + walkBob);
      ctx.rotate(spider.angle + Math.PI / 2);
      ctx.scale(s * recoilScale, s * recoilScale);

      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 5;

      const legPairs = [
        { baseAngle: -0.48, femurLen: 16, tibiaLen: 15, tarsusLen: 8, attachY: -5.2, bend: -0.35 },
        { baseAngle: -1.1, femurLen: 17.5, tibiaLen: 16.5, tarsusLen: 8.5, attachY: -2.0, bend: -0.2 },
        { baseAngle: -1.85, femurLen: 17.5, tibiaLen: 16.5, tarsusLen: 9, attachY: 1.4, bend: 0.28 },
        { baseAngle: -2.44, femurLen: 20, tibiaLen: 19, tarsusLen: 10, attachY: 4.5, bend: 0.42 },
      ];

      const walkAmp = clamp(spider.speed * 0.0038 + 0.16, 0.2, 0.5);

      for (const side of [-1, 1]) {
        legPairs.forEach((leg, idx) => {
          const isSetA = (idx + (side > 0 ? 1 : 0)) % 2 === 0;
          const gaitPhase = spider.walkCycle + (isSetA ? 0 : Math.PI);
          const swing = Math.sin(gaitPhase) * walkAmp;
          const lift = Math.max(0, Math.cos(gaitPhase)) * (walkAmp * 9.5);

          const hipX = side * 4.4;
          const hipY = leg.attachY;

          const localAngle =
            side === 1 ? leg.baseAngle : Math.PI - leg.baseAngle;
          const femurAngle = localAngle + side * swing;

          const kneeX = hipX + Math.cos(femurAngle) * leg.femurLen;
          const kneeY = hipY + Math.sin(femurAngle) * leg.femurLen - lift * 0.55;

          const tibiaAngle = femurAngle + leg.bend * side + side * swing * 0.42;
          const ankleX = kneeX + Math.cos(tibiaAngle) * leg.tibiaLen;
          const ankleY = kneeY + Math.sin(tibiaAngle) * leg.tibiaLen - lift * 0.2;

          const tarsusAngle = tibiaAngle + 0.26 * side;
          const footX = ankleX + Math.cos(tarsusAngle) * leg.tarsusLen;
          const footY = ankleY + Math.sin(tarsusAngle) * leg.tarsusLen;

          ctx.beginPath();
          ctx.moveTo(hipX, hipY);
          ctx.lineTo(kneeX, kneeY);
          ctx.strokeStyle = "#121215";
          ctx.lineWidth = 2.6;
          ctx.lineCap = "round";
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(hipX, hipY);
          ctx.lineTo(kneeX, kneeY);
          ctx.strokeStyle = "rgba(228, 228, 231, 0.26)";
          ctx.lineWidth = 0.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(kneeX, kneeY);
          ctx.lineTo(ankleX, ankleY);
          ctx.strokeStyle = "#0b0b0e";
          ctx.lineWidth = 1.9;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(kneeX, kneeY);
          ctx.lineTo(ankleX, ankleY);
          ctx.strokeStyle = "rgba(161, 161, 170, 0.3)";
          ctx.lineWidth = 0.65;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(ankleX, ankleY);
          ctx.lineTo(footX, footY);
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 1.15;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(ankleX, ankleY);
          ctx.lineTo(footX, footY);
          ctx.strokeStyle = "rgba(239, 68, 68, 0.38)";
          ctx.lineWidth = 0.45;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(kneeX, kneeY, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = "#3f3f46";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(ankleX, ankleY, 0.95, 0, Math.PI * 2);
          ctx.fillStyle = "#52525b";
          ctx.fill();
        });
      }

      // Pedicel waist
      ctx.beginPath();
      ctx.rect(-1.8, 1.5, 3.6, 3);
      ctx.fillStyle = "#18181b";
      ctx.fill();

      // Abdomen + crimson widow hourglass
      const breathe = 1 + Math.sin(timeSec * 3.0) * 0.025;
      ctx.save();
      ctx.translate(0, 11.2);
      ctx.scale(breathe, breathe);

      ctx.fillStyle = "#27272a";
      ctx.beginPath();
      ctx.ellipse(-1.4, 10.6, 0.9, 1.6, 0.2, 0, Math.PI * 2);
      ctx.ellipse(1.4, 10.6, 0.9, 1.6, -0.2, 0, Math.PI * 2);
      ctx.fill();

      const abdGrad = ctx.createRadialGradient(-2.4, -3.5, 1.2, 0, 0, 11.8);
      abdGrad.addColorStop(0, "#3f3f46");
      abdGrad.addColorStop(0.38, "#18181b");
      abdGrad.addColorStop(1, "#050507");

      ctx.beginPath();
      ctx.ellipse(0, 0, 8.6, 11, 0, 0, Math.PI * 2);
      ctx.fillStyle = abdGrad;
      ctx.fill();
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
      ctx.stroke();

      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(239, 68, 68, 0.78)";
      const redGrad = ctx.createLinearGradient(0, -4.5, 0, 4.5);
      redGrad.addColorStop(0, "#ef4444");
      redGrad.addColorStop(0.5, "#dc2626");
      redGrad.addColorStop(1, "#b91c1c");
      ctx.fillStyle = redGrad;
      ctx.beginPath();
      ctx.moveTo(-3.0, -4.3);
      ctx.lineTo(3.0, -4.3);
      ctx.lineTo(0.85, 0);
      ctx.lineTo(3.3, 4.5);
      ctx.lineTo(-3.3, 4.5);
      ctx.lineTo(-0.85, 0);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 7.2, 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cephalothorax
      const headGrad = ctx.createRadialGradient(-1.4, -6.5, 1, 0, -4.8, 7.5);
      headGrad.addColorStop(0, "#52525b");
      headGrad.addColorStop(0.5, "#18181b");
      headGrad.addColorStop(1, "#09090b");

      ctx.beginPath();
      ctx.ellipse(0, -4.8, 5.6, 6.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = headGrad;
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.stroke();

      ctx.strokeStyle = "#27272a";
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.moveTo(-2.3, -10);
      ctx.quadraticCurveTo(-4.0, -13.5, -1.9, -15.2);
      ctx.moveTo(2.3, -10);
      ctx.quadraticCurveTo(4.0, -13.5, 1.9, -15.2);
      ctx.stroke();

      ctx.shadowBlur = 6;
      ctx.shadowColor = "rgba(239, 68, 68, 0.9)";
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(-1.85, -9.8, 1.0, 0, Math.PI * 2);
      ctx.arc(1.85, -9.8, 1.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.beginPath();
      ctx.arc(-3.2, -8.5, 0.6, 0, Math.PI * 2);
      ctx.arc(3.2, -8.5, 0.6, 0, Math.PI * 2);
      ctx.arc(-2.5, -7.2, 0.45, 0, Math.PI * 2);
      ctx.arc(2.5, -7.2, 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Draw contextual HUD badge matching reference recording ("PANIC! RUNNING!" / "click: web & run")
      if (spider.panicLabelTimer > 0) {
        drawHudBadge(spider.x, drawY, "PANIC! RUNNING!", true);
      } else if (spider.isHovered) {
        drawHudBadge(spider.x, drawY, "click: web & run", false);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const timeSec = now / 1000;

      ctx.clearRect(0, 0, width, height);

      spider.scrollOffsetY = lerp(spider.scrollOffsetY, 0, dt * 4.8);
      spider.crouch = Math.max(0, spider.crouch - dt * 5.0);
      spider.pulseGlow = Math.max(0, spider.pulseGlow - dt * 2.4);
      spider.panicLabelTimer = Math.max(0, spider.panicLabelTimer - dt);

      const drawY = spider.y + spider.scrollOffsetY;
      spider.isHovered =
        mouse.active &&
        Math.hypot(mouse.x - spider.x, mouse.y - drawY) <=
          (width < 640 ? 70 : 90);

      // Update & fade radial webs naturally
      for (let i = webs.length - 1; i >= 0; i--) {
        const w = webs[i];
        if (w.progress < 1) {
          w.progress = Math.min(1, w.progress + dt * 4.2);
        }
        const age = (now - w.createdAt) / 1000;
        if (age > 9) {
          w.opacity = Math.max(0, w.opacity - dt * 0.25);
          if (w.opacity <= 0.01) {
            webs.splice(i, 1);
            continue;
          }
        }
        drawRadialWeb(w);
      }

      // Fade trailing silk tether smoothly after running
      if (activeTether) {
        const tetherAge = (now - activeTether.createdAt) / 1000;
        if (tetherAge > 1.6) {
          activeTether.opacity = Math.max(0, activeTether.opacity - dt * 0.65);
          if (activeTether.opacity <= 0.01) {
            activeTether = null;
          }
        }
      }

      // Continuous walking + Flee run locomotion
      if (spider.fleeTimer > 0) {
        spider.fleeTimer = Math.max(0, spider.fleeTimer - dt);
        const dx = spider.targetX - spider.x;
        const dy = spider.targetY - spider.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 8) {
          const fleeSpeed = 560;
          const step = Math.min(dist, fleeSpeed * dt);
          spider.x += (dx / dist) * step;
          spider.y += (dy / dist) * step;
          spider.speed = fleeSpeed;
          spider.walkCycle += dt * 36;
          spider.targetAngle = Math.atan2(dy, dx);
          spider.angle = lerpAngle(spider.angle, spider.targetAngle, dt * 18);
        } else {
          spider.fleeTimer = 0;
          const nextPt = pickNextWaypoint(spider.x, spider.y);
          spider.targetX = nextPt.x;
          spider.targetY = nextPt.y;
        }
      } else {
        // Continuous natural walking all the time across the website
        const dx = spider.targetX - spider.x;
        const dy = spider.targetY - spider.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 26) {
          const nextPt = pickNextWaypoint(spider.x, spider.y);
          spider.targetX = nextPt.x;
          spider.targetY = nextPt.y;
        } else {
          const walkSpeed = 88;
          const step = Math.min(dist, walkSpeed * dt);
          spider.x += (dx / dist) * step;
          spider.y += (dy / dist) * step;
          spider.speed = walkSpeed;
          spider.walkCycle += dt * 13.5;
          spider.targetAngle = Math.atan2(dy, dx);
          spider.angle = lerpAngle(spider.angle, spider.targetAngle, dt * 5.2);
        }
      }

      drawSpider(timeSec);
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
