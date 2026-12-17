"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type ProjectSceneSlug =
  | "customer-churn-prediction"
  | "butterfly-species-cnn"
  | "edge-sentiment-lora-onnx"
  | "rag-evaluation-ragas"
  | string;

interface ProjectThreeSceneProps {
  slug: ProjectSceneSlug;
}

const SCENE_ARIA_LABELS: Record<string, string> = {
  "customer-churn-prediction": "At-Risk Customer Detection",
  "butterfly-species-cnn": "4-Block CNN Feature Pyramid",
  "edge-sentiment-lora-onnx": "Sentiment Tokens to LoRA and INT8 CPU",
  "rag-evaluation-ragas": "Documentation Retrieval to RAG Chatbot",
};

function makeCanvasTexture(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Single floating review word chip texture with sentiment polarity tint */
function makeWordChipTexture(
  word: string,
  tone: "pos" | "neg" | "neutral"
): THREE.CanvasTexture {
  return makeCanvasTexture(184, 70, (ctx, w, h) => {
    const bg =
      tone === "pos" ? "#ecfdf5" : tone === "neg" ? "#fff1f2" : "#ffffff";
    const stroke =
      tone === "pos" ? "#10b981" : tone === "neg" ? "#f43f5e" : "#cbd5e1";
    const textCol =
      tone === "pos" ? "#047857" : tone === "neg" ? "#be123c" : "#334155";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = stroke;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    // Small sentiment indicator dot on left for pos/neg words
    if (tone !== "neutral") {
      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.arc(24, h / 2, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = textCol;
    ctx.font = "700 28px 'Hanken Grotesk', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(word, tone === "neutral" ? w / 2 : w / 2 + 8, h / 2 + 1);
  });
}

/** High-detail butterfly wing input & multi-scale CNN feature-map textures */
function makeFeatureMapTexture(layerIdx: number): THREE.CanvasTexture {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const palettes = [
      ["#f8fafc", "#bfdbfe", "#3b82f6", "#1d4ed8", "#f97316"],
      ["#eff6ff", "#dbeafe", "#93c5fd", "#3b82f6", "#1d4ed8"],
      ["#eef2ff", "#c7d2fe", "#818cf8", "#4f46e5", "#312e81"],
      ["#ecfdf5", "#a7f3d0", "#34d399", "#2563eb", "#0f766e"],
    ];
    const pal = palettes[layerIdx] ?? palettes[0];
    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, w, h);

    if (layerIdx === 0) {
      const drawWing = (flip: number) => {
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.scale(flip, 1);

        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(4, -12);
        ctx.bezierCurveTo(44, -84, 108, -74, 98, -14);
        ctx.bezierCurveTo(92, 16, 48, 22, 4, 8);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#3b82f6";
        ctx.beginPath();
        ctx.moveTo(8, -10);
        ctx.bezierCurveTo(40, -68, 88, -60, 82, -16);
        ctx.bezierCurveTo(76, 8, 42, 14, 8, 4);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.ellipse(54, -26, 20, 14, -0.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(4, 8);
        ctx.bezierCurveTo(56, 12, 82, 54, 48, 78);
        ctx.bezierCurveTo(24, 92, 6, 62, 4, 28);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#60a5fa";
        ctx.beginPath();
        ctx.moveTo(8, 12);
        ctx.bezierCurveTo(46, 16, 66, 48, 42, 66);
        ctx.bezierCurveTo(24, 76, 10, 52, 8, 26);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(10, -4);
        ctx.lineTo(74, -34);
        ctx.moveTo(10, 2);
        ctx.lineTo(76, -6);
        ctx.moveTo(10, 20);
        ctx.lineTo(46, 54);
        ctx.stroke();

        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(2, -46);
        ctx.quadraticCurveTo(16, -78, 28, -82);
        ctx.stroke();
        ctx.restore();
      };
      drawWing(1);
      drawWing(-1);

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.roundRect(w / 2 - 5, h / 2 - 50, 10, 102, 5);
      ctx.fill();
    } else {
      const cells = layerIdx === 1 ? 6 : layerIdx === 2 ? 5 : 4;
      const pad = 16;
      const gap = 8;
      const size = (w - pad * 2 - gap * (cells - 1)) / cells;
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const val = Math.abs(
            Math.sin((r + 1) * 1.7 + (c + 1) * 2.3 + layerIdx * 1.9)
          );
          const colorIdx = Math.min(
            pal.length - 1,
            Math.floor(val * pal.length)
          );
          ctx.fillStyle = pal[colorIdx];
          const x = pad + c * (size + gap);
          const y = pad + r * (size + gap);
          ctx.beginPath();
          ctx.roundRect(x, y, size, size, 8);
          ctx.fill();
        }
      }
    }

    ctx.strokeStyle = "rgba(37, 99, 235, 0.28)";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
  });
}

/** Etched silicon die texture for INT8 ONNX chip */
function makeInt8ChipTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#0f766e");
    grad.addColorStop(1, "#0d9488");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(153, 246, 228, 0.5)";
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 2;
    for (let i = 44; i < w - 36; i += 28) {
      ctx.beginPath();
      ctx.moveTo(i, 24);
      ctx.lineTo(i, h - 24);
      ctx.stroke();
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 58px 'IBM Plex Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("INT8", w / 2, h / 2 - 14);

    ctx.fillStyle = "#99f6e4";
    ctx.font = "600 26px 'IBM Plex Mono', monospace";
    ctx.fillText("ONNX CPU", w / 2, h / 2 + 44);
  });
}

/** Clean documentation page texture for RAG */
function makeDocPageTexture(isRetrieved: boolean, idx: number): THREE.CanvasTexture {
  return makeCanvasTexture(180, 240, (ctx, w, h) => {
    ctx.fillStyle = isRetrieved ? "#ffffff" : "#f1f5f9";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = isRetrieved ? "#2563eb" : "#cbd5e1";
    ctx.fillRect(0, 0, w, 18);

    ctx.fillStyle = isRetrieved ? "#0f172a" : "#94a3b8";
    ctx.beginPath();
    ctx.roundRect(14, 34, 92 + (idx % 3) * 18, 11, 5);
    ctx.fill();

    for (let i = 0; i < 6; i++) {
      const y = 62 + i * 25;
      const isCode = i === 2 || i === 3;
      if (isCode && isRetrieved) {
        ctx.fillStyle = "#eff6ff";
        ctx.beginPath();
        ctx.roundRect(12, y - 6, w - 24, 19, 5);
        ctx.fill();
        ctx.fillStyle = "#2563eb";
        ctx.beginPath();
        ctx.roundRect(20, y - 1, 44, 8, 4);
        ctx.fill();
        ctx.fillStyle = "#0ea5e9";
        ctx.beginPath();
        ctx.roundRect(70, y - 1, 56 + ((idx + i) % 3) * 12, 8, 4);
        ctx.fill();
      } else {
        ctx.fillStyle = isRetrieved ? "#94a3b8" : "#cbd5e1";
        ctx.beginPath();
        ctx.roundRect(14, y, 88 + ((idx * 17 + i * 23) % 58), 8, 4);
        ctx.fill();
      }
    }

    ctx.strokeStyle = isRetrieved ? "#3b82f6" : "#e2e8f0";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  });
}

/** Unmistakable, crisp 3D Chatbot Interface Screen texture (no scorecards!) */
function makeChatbotWindowTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(360, 290, (ctx, w, h) => {
    // Clean white window canvas
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    // Top Chatbot Header Bar
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, 54);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, 53, w, 2);

    // Bot avatar icon (rounded blue square with friendly 2 eyes)
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.roundRect(16, 12, 30, 30, 9);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(26, 26, 3.2, 0, Math.PI * 2);
    ctx.arc(36, 26, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(31, 30, 5, 0.2, Math.PI - 0.2);
    ctx.stroke();

    // Online green dot
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(44, 39, 5, 0, Math.PI * 2);
    ctx.fill();

    // Header title
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 16px 'Hanken Grotesk', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Transformers Docs Bot", 58, 22);
    ctx.fillStyle = "#64748b";
    ctx.font = "500 12px 'Hanken Grotesk', sans-serif";
    ctx.fillText("Answers from retrieved docs", 58, 39);

    // 1. User Question Bubble (right-aligned cobalt blue with rounded corner tail)
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.roundRect(108, 70, 236, 46, [16, 16, 4, 16]);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 14px 'Hanken Grotesk', sans-serif";
    ctx.fillText("How do I batch a pipeline?", 126, 94);

    // 2. Bot Reply Bubble (left-aligned soft light bubble with mini bot icon + code block + doc refs)
    // Mini bot circle on left
    ctx.fillStyle = "#dbeafe";
    ctx.beginPath();
    ctx.arc(28, 146, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.arc(24, 145, 2.2, 0, Math.PI * 2);
    ctx.arc(32, 145, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Reply bubble container
    ctx.fillStyle = "#f1f5f9";
    ctx.beginPath();
    ctx.roundRect(48, 128, 286, 102, [4, 16, 16, 16]);
    ctx.fill();

    ctx.fillStyle = "#1e293b";
    ctx.font = "600 13px 'Hanken Grotesk', sans-serif";
    ctx.fillText("Pass batch_size directly to pipeline():", 62, 148);

    // Code block inside reply
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(62, 162, 256, 32, 8);
    ctx.fill();
    ctx.fillStyle = "#93c5fd";
    ctx.font = "500 12px 'IBM Plex Mono', monospace";
    ctx.fillText("pipeline(task, batch_size=8)", 74, 179);

    // Small source citation pills
    const pills = ["doc #2", "doc #4", "doc #5"];
    pills.forEach((lbl, i) => {
      ctx.fillStyle = "#dbeafe";
      ctx.beginPath();
      ctx.roundRect(62 + i * 64, 202, 56, 20, 10);
      ctx.fill();
      ctx.fillStyle = "#1d4ed8";
      ctx.font = "600 11px 'IBM Plex Mono', monospace";
      ctx.fillText(lbl, 71 + i * 64, 212);
    });

    // Bottom Chat Input Bar (makes it 100% unmistakably a Chatbot!)
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.roundRect(16, 242, w - 32, 34, 17);
    ctx.fill();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 13px 'Hanken Grotesk', sans-serif";
    ctx.fillText("Ask about Transformers docs...", 32, 260);

    // Blue send arrow button on right of input
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.arc(w - 34, 259, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w - 38, 259);
    ctx.lineTo(w - 30, 259);
    ctx.moveTo(w - 34, 255);
    ctx.lineTo(w - 30, 259);
    ctx.lineTo(w - 34, 263);
    ctx.stroke();

    // Outer border
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  });
}

export function ProjectThreeScene({ slug }: ProjectThreeSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.className = "three-stage__canvas";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, 16 / 10, 0.1, 100);
    camera.position.set(0, 1.25, 6.7);
    camera.lookAt(0, -0.05, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.55));
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(5, 7, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x93c5fd, 1.2);
    rim.position.set(-6, 4, -4);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const textures: THREE.Texture[] = [];
    const animators: ((t: number) => void)[] = [];

    if (slug === "customer-churn-prediction") {
      // 1. PREMIUM CHURN STAGE: Multi-tier sleek frosted white/cobalt scanning deck + sculpted minimalist 3D human figures
      const stageY = -1.04;

      // Outer brushed-slate bevel plinth
      const outerDeck = new THREE.Mesh(
        new RoundedBoxGeometry(5.2, 0.12, 2.9, 4, 0.06),
        new THREE.MeshPhysicalMaterial({
          color: 0xdbeafe,
          roughness: 0.25,
          metalness: 0.1,
          clearcoat: 0.8,
        })
      );
      outerDeck.position.y = stageY - 0.04;
      root.add(outerDeck);

      // Crisp pure pearl-white recessed top stage deck
      const topDeck = new THREE.Mesh(
        new RoundedBoxGeometry(4.92, 0.08, 2.62, 4, 0.04),
        new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          roughness: 0.22,
          metalness: 0.02,
          clearcoat: 0.9,
        })
      );
      topDeck.position.y = stageY + 0.03;
      root.add(topDeck);

      // Three subtle sky-tinted cohort runway lanes inlaid on the white deck
      const laneGeo = new RoundedBoxGeometry(4.56, 0.012, 0.5, 2, 0.006);
      const laneMat = new THREE.MeshStandardMaterial({
        color: 0xeff6ff,
        roughness: 0.4,
      });
      [-0.66, 0, 0.66].forEach((lz) => {
        const lane = new THREE.Mesh(laneGeo, laneMat);
        lane.position.set(0, stageY + 0.072, lz);
        root.add(lane);
      });

      // Brushed cobalt track rails along front & back edges for the scanner portal
      const railGeo = new RoundedBoxGeometry(4.65, 0.032, 0.055, 2, 0.015);
      const railMat = new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        roughness: 0.22,
        metalness: 0.35,
        clearcoat: 0.85,
      });
      const railBack = new THREE.Mesh(railGeo, railMat);
      railBack.position.set(0, stageY + 0.085, -1.18);
      const railFront = new THREE.Mesh(railGeo, railMat);
      railFront.position.set(0, stageY + 0.085, 1.18);
      root.add(railBack, railFront);

      // Sculpted seamless 3D human character parts (connected shoulder yoke, tucked arms, subtle neck, clean stance)
      const headGeo = new THREE.SphereGeometry(0.132, 28, 28);
      const neckGeo = new THREE.CylinderGeometry(0.048, 0.056, 0.08, 16);
      const torsoGeo = new THREE.CylinderGeometry(0.145, 0.132, 0.32, 28);
      const shoulderYokeGeo = new THREE.CapsuleGeometry(0.072, 0.22, 10, 20);
      shoulderYokeGeo.rotateZ(Math.PI / 2);
      const hipGeo = new THREE.CapsuleGeometry(0.068, 0.16, 10, 20);
      hipGeo.rotateZ(Math.PI / 2);
      const armGeo = new THREE.CapsuleGeometry(0.05, 0.19, 10, 18);
      const legGeo = new THREE.CapsuleGeometry(0.056, 0.19, 10, 18);
      const shadowGeo = new THREE.CircleGeometry(0.24, 28);
      shadowGeo.rotateX(-Math.PI / 2);

      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.18,
      });
      const stayBodyMat = new THREE.MeshPhysicalMaterial({
        color: 0x3b82f6,
        roughness: 0.22,
        metalness: 0.04,
        clearcoat: 0.72,
      });
      const stayBodySoft = new THREE.MeshPhysicalMaterial({
        color: 0x60a5fa,
        roughness: 0.24,
        metalness: 0.04,
        clearcoat: 0.65,
      });
      const stayLegMat = new THREE.MeshStandardMaterial({
        color: 0x1e3a8a,
        roughness: 0.35,
      });
      const stayHeadMat = new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe,
        roughness: 0.26,
        clearcoat: 0.6,
      });

      const churnIndices = new Set([2, 5, 8, 10]);
      const floorY = stageY + 0.078;

      interface CustomerActor {
        bodyGroup: THREE.Group;
        isChurn: boolean;
        x: number;
        torsoMat?: THREE.MeshPhysicalMaterial;
        headMat?: THREE.MeshPhysicalMaterial;
        legMat?: THREE.MeshStandardMaterial;
        ringMat?: THREE.MeshBasicMaterial;
        ring?: THREE.Mesh;
        rippleMat?: THREE.MeshBasicMaterial;
        ripple?: THREE.Mesh;
        badge?: THREE.Group;
      }

      const customers: CustomerActor[] = [];

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const idx = r * 4 + c;
          const isChurn = churnIndices.has(idx);
          const x = -1.65 + c * 1.1;
          const z = -0.66 + r * 0.66;

          const anchor = new THREE.Group();
          anchor.position.set(x, floorY, z);
          root.add(anchor);

          const shadow = new THREE.Mesh(shadowGeo, shadowMat);
          shadow.position.y = 0.004;
          anchor.add(shadow);

          const bodyGroup = new THREE.Group();
          // Slight natural angle facing toward viewer-right
          bodyGroup.rotation.y = 0.28 + ((idx % 3) - 1) * 0.08;
          anchor.add(bodyGroup);

          let churnTorsoMat: THREE.MeshPhysicalMaterial | undefined;
          let churnHeadMat: THREE.MeshPhysicalMaterial | undefined;
          let churnLegMat: THREE.MeshStandardMaterial | undefined;
          let ringMat: THREE.MeshBasicMaterial | undefined;
          let ring: THREE.Mesh | undefined;
          let rippleMat: THREE.MeshBasicMaterial | undefined;
          let ripple: THREE.Mesh | undefined;
          let badgeGrp: THREE.Group | undefined;

          const tMat = isChurn
            ? (churnTorsoMat = new THREE.MeshPhysicalMaterial({
                color: 0x3b82f6,
                roughness: 0.2,
                metalness: 0.05,
                clearcoat: 0.8,
                emissive: new THREE.Color(0xf97316),
                emissiveIntensity: 0,
              }))
            : idx % 2 === 0
              ? stayBodyMat
              : stayBodySoft;

          const hMat = isChurn
            ? (churnHeadMat = new THREE.MeshPhysicalMaterial({
                color: 0xdbeafe,
                roughness: 0.24,
                clearcoat: 0.65,
                emissive: new THREE.Color(0xfb923c),
                emissiveIntensity: 0,
              }))
            : stayHeadMat;

          const lMat = isChurn
            ? (churnLegMat = new THREE.MeshStandardMaterial({
                color: 0x1e3a8a,
                roughness: 0.32,
              }))
            : stayLegMat;

          // Twin legs standing cleanly into the hip base
          const legL = new THREE.Mesh(legGeo, lMat);
          legL.position.set(-0.072, 0.15, 0);
          const legR = new THREE.Mesh(legGeo, lMat);
          legR.position.set(0.072, 0.15, 0);

          const hip = new THREE.Mesh(hipGeo, lMat);
          hip.position.set(0, 0.275, 0);

          // Smooth rounded torso + horizontal shoulder yoke (zero gap into arms!)
          const torso = new THREE.Mesh(torsoGeo, tMat);
          torso.scale.set(1, 1, 0.72);
          torso.position.set(0, 0.425, 0);

          const shoulders = new THREE.Mesh(shoulderYokeGeo, tMat);
          shoulders.scale.set(1, 0.88, 0.82);
          shoulders.position.set(0, 0.545, 0);

          // Arms pivoted directly inside the rounded shoulder sockets
          const armLPivot = new THREE.Group();
          armLPivot.position.set(-0.158, 0.545, 0);
          armLPivot.rotation.z = -0.1;
          const armL = new THREE.Mesh(armGeo, tMat);
          armL.position.set(0, -0.115, 0);
          armLPivot.add(armL);

          const armRPivot = new THREE.Group();
          armRPivot.position.set(0.158, 0.545, 0);
          armRPivot.rotation.z = 0.1;
          const armR = new THREE.Mesh(armGeo, tMat);
          armR.position.set(0, -0.115, 0);
          armRPivot.add(armR);

          // Subtle neck + head cleanly seated on shoulders
          const neck = new THREE.Mesh(neckGeo, hMat);
          neck.position.set(0, 0.625, 0);

          const head = new THREE.Mesh(headGeo, hMat);
          head.position.set(0, 0.745, 0);

          bodyGroup.add(legL, legR, hip, torso, shoulders, armLPivot, armRPivot, neck, head);

          if (isChurn) {
            ringMat = new THREE.MeshBasicMaterial({
              color: 0xf97316,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0,
            });
            ring = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.3, 36), ringMat);
            ring.rotation.x = -Math.PI / 2;
            ring.position.y = 0.01;
            anchor.add(ring);

            rippleMat = new THREE.MeshBasicMaterial({
              color: 0xf97316,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0,
            });
            ripple = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.295, 36), rippleMat);
            ripple.rotation.x = -Math.PI / 2;
            ripple.position.y = 0.012;
            anchor.add(ripple);

            badgeGrp = new THREE.Group();
            badgeGrp.position.y = 1.15;
            const pillMat = new THREE.MeshPhysicalMaterial({
              color: 0xf97316,
              emissive: 0xea580c,
              emissiveIntensity: 0.35,
              roughness: 0.18,
              clearcoat: 0.85,
            });
            const bar = new THREE.Mesh(
              new THREE.CapsuleGeometry(0.036, 0.1, 8, 16),
              pillMat
            );
            bar.position.y = 0.06;
            const dot = new THREE.Mesh(
              new THREE.SphereGeometry(0.036, 14, 14),
              pillMat
            );
            dot.position.y = -0.07;
            badgeGrp.add(bar, dot);
            badgeGrp.scale.setScalar(0.001);
            anchor.add(badgeGrp);
          }

          customers.push({
            bodyGroup,
            isChurn,
            x,
            torsoMat: churnTorsoMat,
            headMat: churnHeadMat,
            legMat: churnLegMat,
            ringMat,
            ring,
            rippleMat,
            ripple,
            badge: badgeGrp,
          });
        }
      }

      // Sleek Rounded Architectural Scanner Portal
      const scannerGroup = new THREE.Group();
      const portalMat = new THREE.MeshPhysicalMaterial({
        color: 0x1d4ed8,
        roughness: 0.14,
        metalness: 0.35,
        clearcoat: 0.95,
      });

      const archCurve = new THREE.CurvePath<THREE.Vector3>();
      archCurve.add(
        new THREE.LineCurve3(
          new THREE.Vector3(0, floorY, -1.18),
          new THREE.Vector3(0, 0.36, -1.18)
        )
      );
      archCurve.add(
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, 0.36, -1.18),
          new THREE.Vector3(0, 0.64, -1.18),
          new THREE.Vector3(0, 0.64, -0.9)
        )
      );
      archCurve.add(
        new THREE.LineCurve3(
          new THREE.Vector3(0, 0.64, -0.9),
          new THREE.Vector3(0, 0.64, 0.9)
        )
      );
      archCurve.add(
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, 0.64, 0.9),
          new THREE.Vector3(0, 0.64, 1.18),
          new THREE.Vector3(0, 0.36, 1.18)
        )
      );
      archCurve.add(
        new THREE.LineCurve3(
          new THREE.Vector3(0, 0.36, 1.18),
          new THREE.Vector3(0, floorY, 1.18)
        )
      );
      scannerGroup.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(archCurve, 64, 0.048, 16, false),
          portalMat
        )
      );

      const topLed = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 1.76, 12),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      topLed.rotation.x = Math.PI / 2;
      topLed.position.set(0, 0.58, 0);

      const floorLaser = new THREE.Mesh(
        new THREE.PlaneGeometry(0.05, 2.28),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.78,
          side: THREE.DoubleSide,
        })
      );
      floorLaser.rotation.x = -Math.PI / 2;
      floorLaser.position.set(0, floorY + 0.012, 0);

      const curtain = new THREE.Mesh(
        new THREE.PlaneGeometry(2.26, 1.5),
        new THREE.MeshBasicMaterial({
          color: 0x60a5fa,
          transparent: true,
          opacity: 0.14,
          side: THREE.DoubleSide,
        })
      );
      curtain.rotation.y = Math.PI / 2;
      curtain.position.set(0, -0.18, 0);

      scannerGroup.add(topLed, floorLaser, curtain);
      root.add(scannerGroup);

      const baseTorsoCol = new THREE.Color(0x3b82f6);
      const alertTorsoCol = new THREE.Color(0xf97316);
      const baseHeadCol = new THREE.Color(0xdbeafe);
      const alertHeadCol = new THREE.Color(0xffedd5);
      const baseLegCol = new THREE.Color(0x1e3a8a);
      const alertLegCol = new THREE.Color(0x9a3412);

      animators.push((t) => {
        const cycle = (t * 0.18) % 1;
        const sweepU = Math.min(1, cycle / 0.78);
        const scanX = -2.25 + sweepU * 4.5;
        scannerGroup.position.x = scanX;

        const resetFade = cycle > 0.92 ? 1 - (cycle - 0.92) / 0.08 : 1;

        customers.forEach((cust, i) => {
          const idleBob = Math.sin(t * 1.8 + i * 0.7) * 0.012;
          if (!cust.isChurn) {
            cust.bodyGroup.position.y = idleBob;
            return;
          }
          const passed = Math.max(0, Math.min(1, (scanX - cust.x + 0.3) / 0.45));
          const detected = passed * resetFade;

          if (cust.torsoMat) {
            cust.torsoMat.color.lerpColors(baseTorsoCol, alertTorsoCol, detected);
            cust.torsoMat.emissiveIntensity = detected * 0.25;
          }
          if (cust.headMat) {
            cust.headMat.color.lerpColors(baseHeadCol, alertHeadCol, detected);
            cust.headMat.emissiveIntensity = detected * 0.16;
          }
          if (cust.legMat) {
            cust.legMat.color.lerpColors(baseLegCol, alertLegCol, detected);
          }

          cust.bodyGroup.position.y =
            detected * (0.14 + Math.sin(t * 2.6 + i) * 0.028) + idleBob;

          if (cust.ringMat && cust.ring) {
            cust.ringMat.opacity = detected * 0.85;
            cust.ring.scale.setScalar(0.95 + detected * 0.08);
          }
          if (cust.rippleMat && cust.ripple) {
            const rp = (t * 0.9 + i * 0.25) % 1;
            cust.ripple.scale.setScalar(1 + rp * 0.85);
            cust.rippleMat.opacity = detected * (1 - rp) * 0.6;
          }
          if (cust.badge) {
            cust.badge.scale.setScalar(Math.max(0.001, detected));
            cust.badge.position.y = 1.15 + Math.sin(t * 2.8 + i) * 0.04;
          }
        });
      });

      root.rotation.y = -0.34;
      root.rotation.x = 0.16;
    } else if (slug === "butterfly-species-cnn") {
      // 2. Studio-Polished 4-Block CNN Pyramid (clean open-air studio, no grey baseplate!)

      const specs = [
        { size: 1.88, depth: 0.12, x: -1.78, color: 0x3b82f6, channels: 1 },
        { size: 1.48, depth: 0.12, x: -0.82, color: 0x2563eb, channels: 2 },
        { size: 1.12, depth: 0.12, x: 0.06, color: 0x4f46e5, channels: 3 },
        { size: 0.82, depth: 0.12, x: 0.86, color: 0x0ea5e9, channels: 4 },
      ];

      const blockGroups: THREE.Group[] = [];
      const bezelMats: THREE.MeshPhysicalMaterial[] = [];

      specs.forEach((s, idx) => {
        const grp = new THREE.Group();
        grp.position.set(s.x, -0.05, 0);

        const tex = makeFeatureMapTexture(idx);
        textures.push(tex);

        const bezelMat = new THREE.MeshPhysicalMaterial({
          color: s.color,
          roughness: 0.2,
          metalness: 0.15,
          clearcoat: 0.85,
          emissive: new THREE.Color(s.color),
          emissiveIntensity: 0.05,
        });
        bezelMats.push(bezelMat);

        const faceMat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.28,
          metalness: 0.04,
        });

        const mainSlab = new THREE.Mesh(
          new THREE.BoxGeometry(s.depth, s.size, s.size),
          [faceMat, faceMat, bezelMat, bezelMat, bezelMat, bezelMat]
        );
        grp.add(mainSlab);

        for (let c = 1; c < s.channels; c++) {
          const backPlate = new THREE.Mesh(
            new RoundedBoxGeometry(
              0.045,
              s.size * 0.96,
              s.size * 0.96,
              2,
              0.02
            ),
            new THREE.MeshPhysicalMaterial({
              color: s.color,
              roughness: 0.22,
              transparent: true,
              opacity: Math.max(0.22, 0.55 - c * 0.12),
              clearcoat: 0.6,
            })
          );
          backPlate.position.x = -c * 0.095;
          grp.add(backPlate);
        }

        root.add(grp);
        blockGroups.push(grp);
      });

      const kernelPatch = new THREE.Mesh(
        new RoundedBoxGeometry(0.05, 0.42, 0.42, 2, 0.02),
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.52,
          emissive: 0x10b981,
          emissiveIntensity: 0.4,
        })
      );
      kernelPatch.position.set(specs[0].x + 0.09, -0.05, 0);
      root.add(kernelPatch);

      const rayMats: THREE.LineBasicMaterial[] = [];
      const bridgePackets: {
        mesh: THREE.Mesh;
        x1: number;
        x2: number;
        y1: number;
        y2: number;
        z1: number;
        z2: number;
        bridgeIdx: number;
      }[] = [];
      const packetGeo = new THREE.SphereGeometry(0.042, 12, 12);
      const packetMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 0.85,
      });

      for (let i = 0; i < specs.length - 1; i++) {
        const a = specs[i];
        const b = specs[i + 1];
        const x1 = a.x + a.depth / 2;
        const x2 = b.x - b.depth / 2 - (b.channels - 1) * 0.095;
        const r1 = a.size * 0.26;
        const r2 = b.size * 0.16;
        const pairs: [number, number, number, number][] = [
          [r1, r1, r2, r2],
          [-r1, r1, -r2, r2],
          [r1, -r1, r2, -r2],
          [-r1, -r1, -r2, -r2],
        ];
        const pts: THREE.Vector3[] = [];
        pairs.forEach(([y1, z1, y2, z2]) => {
          pts.push(new THREE.Vector3(x1, y1 - 0.05, z1));
          pts.push(new THREE.Vector3(x2, y2 - 0.05, z2));
          const orb = new THREE.Mesh(packetGeo, packetMat);
          root.add(orb);
          bridgePackets.push({
            mesh: orb,
            x1,
            x2,
            y1: y1 - 0.05,
            y2: y2 - 0.05,
            z1,
            z2,
            bridgeIdx: i,
          });
        });

        const rMat = new THREE.LineBasicMaterial({
          color: 0x10b981,
          transparent: true,
          opacity: 0.25,
        });
        root.add(
          new THREE.LineSegments(
            new THREE.BufferGeometry().setFromPoints(pts),
            rMat
          )
        );
        rayMats.push(rMat);
      }

      const probGroup = new THREE.Group();
      probGroup.position.set(1.66, -0.05, 0);
      const probHeights = [0.24, 0.36, 0.96, 0.32, 0.22];
      const winnerBarMat = new THREE.MeshPhysicalMaterial({
        color: 0x10b981,
        roughness: 0.16,
        clearcoat: 0.9,
        emissive: 0x059669,
        emissiveIntensity: 0.25,
      });
      const probBars: THREE.Mesh[] = [];
      probHeights.forEach((h, i) => {
        const isWin = i === 2;
        const bar = new THREE.Mesh(
          new RoundedBoxGeometry(h, 0.16, 0.16, 3, 0.045),
          isWin
            ? winnerBarMat
            : new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35 })
        );
        bar.position.set(h / 2 - 0.18, (i - 2) * 0.26, 0);
        probGroup.add(bar);
        probBars.push(bar);
      });
      root.add(probGroup);

      animators.push((t) => {
        const cycle = (t * 0.62) % 4.6;
        kernelPatch.position.y = -0.05 + Math.sin(t * 2.0) * 0.44;
        kernelPatch.position.z = Math.cos(t * 1.4) * 0.44;

        blockGroups.forEach((grp, idx) => {
          const dist = Math.abs(cycle - idx);
          const active = Math.max(0, 1 - dist * 1.15);
          const ease = active * active;
          grp.position.y = -0.05 + ease * 0.15;
          const sc = 1 + ease * 0.055;
          grp.scale.set(1, sc, sc);
          bezelMats[idx].emissiveIntensity = 0.05 + ease * 0.38;
        });

        rayMats.forEach((mat, idx) => {
          const dist = Math.abs(cycle - (idx + 0.5));
          const active = Math.max(0, 1 - dist * 1.15);
          mat.opacity = 0.16 + active * 0.72;
        });

        bridgePackets.forEach((pk) => {
          const localU = Math.min(
            1,
            Math.max(0, cycle - pk.bridgeIdx - 0.1) / 0.8
          );
          const visible = localU > 0.02 && localU < 0.98;
          pk.mesh.visible = visible;
          if (visible) {
            pk.mesh.position.set(
              pk.x1 + (pk.x2 - pk.x1) * localU,
              pk.y1 + (pk.y2 - pk.y1) * localU,
              pk.z1 + (pk.z2 - pk.z1) * localU
            );
          }
        });

        const winActive = Math.max(0, 1 - Math.abs(cycle - 3.8) * 1.15);
        probBars[2].scale.x = 1 + winActive * 0.3;
        winnerBarMat.emissiveIntensity = 0.2 + winActive * 0.55;
      });

      root.rotation.y = -0.5;
      root.rotation.x = 0.16;
    } else if (slug === "edge-sentiment-lora-onnx") {
      // 3. Expanded Sentiment Review Word Stream (clean open-air studio, no baseplate!)

      const words: {
        text: string;
        tone: "pos" | "neg" | "neutral";
        x: number;
        y: number;
        z: number;
      }[] = [
        { text: "Great", tone: "pos", x: -2.18, y: 0.72, z: 0.24 },
        { text: "brilliant", tone: "pos", x: -1.32, y: 0.56, z: -0.34 },
        { text: "acting", tone: "neutral", x: -2.22, y: 0.24, z: -0.08 },
        { text: "slow", tone: "neg", x: -1.34, y: 0.04, z: 0.36 },
        { text: "superb", tone: "pos", x: -2.18, y: -0.26, z: 0.24 },
        { text: "boring", tone: "neg", x: -1.32, y: -0.46, z: -0.28 },
        { text: "ending", tone: "neutral", x: -2.06, y: -0.74, z: -0.02 },
      ];

      const wordCurves: THREE.CatmullRomCurve3[] = [];
      const tokenDots: THREE.Mesh[] = [];
      const tokenDotGeo = new THREE.SphereGeometry(0.048, 12, 12);

      words.forEach((w, idx) => {
        const tex = makeWordChipTexture(w.text, w.tone);
        textures.push(tex);
        const sideColor =
          w.tone === "pos"
            ? 0x10b981
            : w.tone === "neg"
              ? 0xf43f5e
              : 0x94a3b8;
        const sideMat = new THREE.MeshStandardMaterial({
          color: sideColor,
          roughness: 0.3,
        });
        const face = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.28,
        });
        const tile = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.28, 0.055), [
          sideMat,
          sideMat,
          sideMat,
          sideMat,
          face,
          face,
        ]);
        tile.position.set(w.x, w.y, w.z);
        tile.rotation.y = 0.28;
        root.add(tile);

        const c = new THREE.CatmullRomCurve3([
          new THREE.Vector3(w.x + 0.38, w.y, w.z),
          new THREE.Vector3(-0.88, w.y * 0.48, w.z * 0.45),
          new THREE.Vector3(-0.32, 0.02, -0.04),
        ]);
        wordCurves.push(c);

        root.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(c, 18, 0.012, 8, false),
            new THREE.MeshBasicMaterial({
              color: sideColor,
              transparent: true,
              opacity: w.tone === "neutral" ? 0.25 : 0.45,
            })
          )
        );

        const dot = new THREE.Mesh(
          tokenDotGeo,
          new THREE.MeshStandardMaterial({
            color: sideColor,
            emissive: sideColor,
            emissiveIntensity: w.tone === "neutral" ? 0.15 : 0.55,
          })
        );
        root.add(dot);
        tokenDots.push(dot);

        animators.push((t) => {
          tile.position.y = w.y + Math.sin(t * 1.5 + idx * 0.75) * 0.036;
        });
      });

      // Center: Sculptural Frozen DistilBERT Core + 2 Slim Indigo LoRA Bands
      const coreGroup = new THREE.Group();
      coreGroup.position.set(-0.04, 0.02, -0.06);
      const coreSphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.5, 3),
        new THREE.MeshPhysicalMaterial({
          color: 0x93c5fd,
          roughness: 0.2,
          metalness: 0.08,
          transparent: true,
          opacity: 0.72,
          clearcoat: 0.9,
        })
      );
      const coreWire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.51, 1),
        new THREE.MeshBasicMaterial({
          color: 0x2563eb,
          wireframe: true,
          transparent: true,
          opacity: 0.24,
        })
      );
      const loraBandMat = new THREE.MeshPhysicalMaterial({
        color: 0x4f46e5,
        roughness: 0.15,
        metalness: 0.2,
        clearcoat: 0.9,
        emissive: 0x4338ca,
        emissiveIntensity: 0.22,
      });
      const loraBandA = new THREE.Mesh(
        new THREE.TorusGeometry(0.66, 0.036, 16, 48),
        loraBandMat
      );
      loraBandA.rotation.set(0.65, 0.4, 0);
      const loraBandB = new THREE.Mesh(
        new THREE.TorusGeometry(0.66, 0.03, 16, 48),
        loraBandMat
      );
      loraBandB.rotation.set(-0.75, 1.1, 0.4);
      coreGroup.add(coreSphere, coreWire, loraBandA, loraBandB);
      root.add(coreGroup);

      // Quantization conduit from Core -> INT8 CPU Chip
      const pipeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.45, 0.08, -0.04),
        new THREE.Vector3(0.86, 0.24, 0.04),
        new THREE.Vector3(1.22, -0.18, 0.08),
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(pipeCurve, 28, 0.034, 12, false),
          new THREE.MeshPhysicalMaterial({
            color: 0x60a5fa,
            transparent: true,
            opacity: 0.5,
            roughness: 0.2,
          })
        )
      );

      const qPulses: THREE.Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const p = new THREE.Mesh(
          new THREE.SphereGeometry(0.072, 16, 16),
          new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0x10b981 : 0x4f46e5,
            emissive: i % 2 === 0 ? 0x10b981 : 0x4f46e5,
            emissiveIntensity: 0.45,
          })
        );
        root.add(p);
        qPulses.push(p);
      }

      // Right: Detailed 3D Edge CPU Microchip
      const chipGroup = new THREE.Group();
      chipGroup.position.set(1.56, -0.34, 0.08);

      const carrier = new THREE.Mesh(
        new RoundedBoxGeometry(1.36, 0.15, 1.36, 3, 0.05),
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.36,
          metalness: 0.28,
        })
      );
      chipGroup.add(carrier);

      const chipTex = makeInt8ChipTexture();
      textures.push(chipTex);
      const dieSide = new THREE.MeshStandardMaterial({
        color: 0x0f766e,
        roughness: 0.24,
        metalness: 0.3,
      });
      const dieTop = new THREE.MeshStandardMaterial({
        map: chipTex,
        roughness: 0.22,
        metalness: 0.2,
      });
      const die = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.9), [
        dieSide,
        dieSide,
        dieTop,
        dieSide,
        dieSide,
        dieSide,
      ]);
      die.position.y = 0.12;
      chipGroup.add(die);

      const ledMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 0.9,
      });
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), ledMat);
      led.position.set(0.54, 0.1, 0.54);
      chipGroup.add(led);

      const pinGeo = new RoundedBoxGeometry(0.06, 0.04, 0.17, 2, 0.01);
      const pinMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        roughness: 0.2,
        metalness: 0.85,
      });
      for (let i = -2; i <= 2; i++) {
        const off = i * 0.22;
        const pF = new THREE.Mesh(pinGeo, pinMat);
        pF.position.set(off, -0.02, 0.74);
        const pB = new THREE.Mesh(pinGeo, pinMat);
        pB.position.set(off, -0.02, -0.74);
        const pL = new THREE.Mesh(pinGeo, pinMat);
        pL.rotation.y = Math.PI / 2;
        pL.position.set(-0.74, -0.02, off);
        const pR = new THREE.Mesh(pinGeo, pinMat);
        pR.rotation.y = Math.PI / 2;
        pR.position.set(0.74, -0.02, off);
        chipGroup.add(pF, pB, pL, pR);
      }

      chipGroup.rotation.x = 0.46;
      chipGroup.rotation.y = -0.34;
      root.add(chipGroup);

      animators.push((t) => {
        coreGroup.position.y = 0.02 + Math.sin(t * 1.5 + 0.8) * 0.05;
        coreWire.rotation.y = t * 0.28;
        loraBandA.rotation.z = t * 0.55;
        loraBandB.rotation.x = -0.75 + t * 0.45;
        chipGroup.position.y = -0.34 + Math.sin(t * 1.4 + 1.4) * 0.05;
        ledMat.emissiveIntensity = 0.45 + (Math.sin(t * 4) * 0.5 + 0.5) * 0.9;

        tokenDots.forEach((d, idx) => {
          const u = (t * 0.52 + idx * 0.14) % 1;
          d.position.copy(wordCurves[idx].getPoint(u));
        });

        qPulses.forEach((p, i) => {
          const u = (t * 0.48 + i / 3) % 1;
          p.position.copy(pipeCurve.getPoint(u));
          p.scale.setScalar(1.3 - u * 0.72);
        });
      });

      root.rotation.y = -0.06;
      root.rotation.x = 0.08;
    } else {
      // 4. UNMISTAKABLE 3D RAG CHATBOT (clean open-air studio, no baseplate!)

      // Left Amphitheater Arc: 7 crisp Transformers documentation pages
      const retrievedSet = new Set([1, 2, 4, 5]);
      const chatEntry = new THREE.Vector3(0.24, -0.05, 0.14);
      const retrievalCurves: THREE.CatmullRomCurve3[] = [];
      const retrievalPulses: THREE.Mesh[] = [];
      const retrievedPages: { mesh: THREE.Mesh; baseX: number; baseY: number }[] = [];

      for (let i = 0; i < 7; i++) {
        const isRet = retrievedSet.has(i);
        const tex = makeDocPageTexture(isRet, i);
        textures.push(tex);

        const pageSide = new THREE.MeshStandardMaterial({
          color: isRet ? 0x3b82f6 : 0xe2e8f0,
          roughness: 0.35,
          emissive: isRet ? 0x2563eb : 0x000000,
          emissiveIntensity: isRet ? 0.14 : 0,
        });
        const pageFace = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.32,
        });
        const page = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.7, 0.044), [
          pageSide,
          pageSide,
          pageSide,
          pageSide,
          pageFace,
          pageFace,
        ]);

        const angle = -1.0 + (i / 6) * 2.0;
        const radius = isRet ? 1.28 : 1.66;
        const px = -0.78 - Math.cos(angle * 0.65) * radius * 0.82;
        const py = (isRet ? 0.14 : -0.18) + Math.cos(angle) * 0.24;
        const pz = Math.sin(angle) * radius * 0.72;

        page.position.set(px, py, pz);
        page.rotation.y = 0.56 - angle * 0.22;
        root.add(page);

        if (isRet) {
          retrievedPages.push({ mesh: page, baseX: px, baseY: py });

          const startPt = new THREE.Vector3(px + 0.22, py, pz);
          const midPt = new THREE.Vector3(
            (startPt.x + chatEntry.x) * 0.5,
            Math.max(startPt.y, chatEntry.y) + 0.24 + (i % 2) * 0.14,
            (startPt.z + chatEntry.z) * 0.5
          );
          const curve = new THREE.CatmullRomCurve3([startPt, midPt, chatEntry]);
          retrievalCurves.push(curve);

          root.add(
            new THREE.Mesh(
              new THREE.TubeGeometry(curve, 26, 0.017, 8, false),
              new THREE.MeshBasicMaterial({
                color: 0x3b82f6,
                transparent: true,
                opacity: 0.44,
              })
            )
          );

          const pulse = new THREE.Mesh(
            new THREE.SphereGeometry(0.058, 14, 14),
            new THREE.MeshStandardMaterial({
              color: 0x38bdf8,
              emissive: 0x2563eb,
              emissiveIntensity: 0.85,
            })
          );
          root.add(pulse);
          retrievalPulses.push(pulse);
        } else {
          animators.push((t) => {
            page.position.y = py + Math.sin(t * 1.1 + i) * 0.035;
          });
        }
      }

      // Right: Full Unmistakable 3D Chatbot Window Device + Cute Floating 3D Bot Mascot Head!
      const chatGroup = new THREE.Group();
      chatGroup.position.set(1.26, 0.02, 0.16);
      chatGroup.rotation.y = -0.3;

      // Sleek metallic-slate rounded tablet/window chassis
      const chassis = new THREE.Mesh(
        new RoundedBoxGeometry(2.14, 1.72, 0.11, 4, 0.06),
        new THREE.MeshPhysicalMaterial({
          color: 0xe2e8f0,
          roughness: 0.22,
          metalness: 0.25,
          clearcoat: 0.85,
        })
      );
      chatGroup.add(chassis);

      // Crisp Chatbot UI Screen facing viewer
      const chatTex = makeChatbotWindowTexture();
      textures.push(chatTex);
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(2.02, 1.6),
        new THREE.MeshStandardMaterial({
          map: chatTex,
          roughness: 0.24,
        })
      );
      screen.position.z = 0.058;
      chatGroup.add(screen);

      // Cute 3D Minimalist Chatbot Avatar Head hovering cleanly outside top-left corner of the chat window
      const botHead = new THREE.Group();
      botHead.position.set(-1.14, 0.96, 0.22);

      const botShell = new THREE.Mesh(
        new RoundedBoxGeometry(0.42, 0.34, 0.32, 4, 0.1),
        new THREE.MeshPhysicalMaterial({
          color: 0x2563eb,
          roughness: 0.18,
          metalness: 0.12,
          clearcoat: 0.9,
        })
      );
      const botVisor = new THREE.Mesh(
        new RoundedBoxGeometry(0.32, 0.18, 0.06, 3, 0.04),
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          roughness: 0.15,
        })
      );
      botVisor.position.z = 0.145;

      const eyeMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.95,
      });
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 14), eyeMat);
      eyeL.position.set(-0.075, 0, 0.18);
      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 14), eyeMat);
      eyeR.position.set(0.075, 0, 0.18);

      // Antenna + glowing tip
      const antStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.12, 10),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6 })
      );
      antStem.position.y = 0.21;
      const antTip = new THREE.Mesh(
        new THREE.SphereGeometry(0.038, 14, 14),
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x10b981,
          emissiveIntensity: 0.9,
        })
      );
      antTip.position.y = 0.28;

      botHead.add(botShell, botVisor, eyeL, eyeR, antStem, antTip);
      chatGroup.add(botHead);

      root.add(chatGroup);

      animators.push((t) => {
        chatGroup.position.y = 0.02 + Math.sin(t * 1.3) * 0.04;
        botHead.position.y = 0.96 + Math.sin(t * 2.2) * 0.055;
        botHead.rotation.y = 0.2 + Math.sin(t * 1.1) * 0.16;

        retrievedPages.forEach(({ mesh, baseX, baseY }, k) => {
          const wave = Math.sin(t * 1.5 - k * 0.75);
          mesh.position.y = baseY + wave * 0.055;
          mesh.position.x = baseX + Math.max(0, wave) * 0.08;
        });

        retrievalPulses.forEach((p, idx) => {
          const u = (t * 0.5 + idx * 0.25) % 1;
          p.position.copy(retrievalCurves[idx].getPoint(u));
        });
      });

      root.rotation.y = -0.04;
      root.rotation.x = 0.09;
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mq.matches;
    let isVisible = true;
    let rafId = 0;

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    const baseRotX = root.rotation.x;
    const baseRotY = root.rotation.y;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.render(scene, camera);
    };

    const clock = new THREE.Clock();
    const renderLoop = () => {
      if (!isVisible || reducedMotion) {
        rafId = 0;
        return;
      }
      const t = clock.getElapsedTime();
      for (const fn of animators) fn(t);

      currentRotX += (targetRotX - currentRotX) * 0.07;
      currentRotY += (targetRotY - currentRotY) * 0.07;
      root.rotation.x = baseRotX + currentRotX;
      root.rotation.y = baseRotY + currentRotY + Math.sin(t * 0.35) * 0.05;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !reducedMotion) {
        clock.start();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = nx * 0.22;
      targetRotX = ny * 0.13;
    };

    const onPointerLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    mq.addEventListener("change", onMotionChange);

    resize();
    for (const fn of animators) fn(2.4);
    renderer.render(scene, camera);
    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      mq.removeEventListener("change", onMotionChange);

      textures.forEach((tex) => tex.dispose());
      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.Line ||
          obj instanceof THREE.LineSegments
        ) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [slug]);

  const label = SCENE_ARIA_LABELS[slug] ?? "3D Visualization";

  return (
    <div
      ref={hostRef}
      className="three-stage"
      aria-label={`Interactive 3D illustration: ${label}`}
    />
  );
}
