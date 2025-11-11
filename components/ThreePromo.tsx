"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VOICEOVER_TEXT =
  "नमस्कार! स्वागत है Excel Service Hub में — जहाँ हर डेटा का हल है आसान और भरोसेमंद। Here, we make data work smarter for you! Our team specializes in Data Entry, Data Validation, and Bulk Data Import into Google Sheets — fast, secure, and accurate. From small businesses to large enterprises — Excel Service Hub ensures your data stays clean, organized, and ready to use. Because here, Your Data is Our Responsibility! If you’re looking for reliable data management — choose Excel Service Hub and experience professional excellence today.";

type SceneDefinition = {
  start: number;
  end: number;
  onEnter?: () => void;
  onExit?: () => void;
  update: (progress: number, delta: number) => void;
};

const TOTAL_DURATION = 45;

export default function ThreePromo() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const initiatedAudioRef = useRef(false);
  const speechStartedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const container = containerRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#05060b");

    const camera = new THREE.PerspectiveCamera(55, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(6, 4, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xbfd7ff, 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(6, 10, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x6ef5c5, 1.5, 50, 2);
    rimLight.position.set(-6, 5, -2);
    scene.add(rimLight);

    const officeGroup = new THREE.Group();
    const dataStreamGroup = new THREE.Group();
    const finaleGroup = new THREE.Group();

    scene.add(officeGroup);
    scene.add(dataStreamGroup);
    scene.add(finaleGroup);

    const createFloor = () => {
      const floorGeometry = new THREE.PlaneGeometry(25, 25);
      const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x0c101a,
        emissive: 0x06080d,
        roughness: 0.3,
        metalness: 0.2
      });
      const floor = new THREE.Mesh(floorGeometry, floorMaterial);
      floor.receiveShadow = true;
      floor.rotation.x = -Math.PI / 2;
      officeGroup.add(floor);
    };

    const addDeskCluster = (x: number, z: number, rotation = 0) => {
      const deskGroup = new THREE.Group();
      deskGroup.position.set(x, 0, z);
      deskGroup.rotation.y = rotation;

      const deskGeometry = new THREE.BoxGeometry(3.6, 0.15, 1.6);
      const deskMaterial = new THREE.MeshStandardMaterial({ color: 0x202a36, metalness: 0.5, roughness: 0.4 });
      const desk = new THREE.Mesh(deskGeometry, deskMaterial);
      desk.castShadow = true;
      desk.receiveShadow = true;
      desk.position.y = 0.8;
      deskGroup.add(desk);

      const legGeometry = new THREE.BoxGeometry(0.15, 0.8, 0.15);
      const legMaterial = new THREE.MeshStandardMaterial({ color: 0x141b24 });
      const legPositions = [
        [-1.6, 0, -0.6],
        [1.6, 0, -0.6],
        [-1.6, 0, 0.6],
        [1.6, 0, 0.6]
      ];
      legPositions.forEach(([lx, _, lz]) => {
        const leg = new THREE.Mesh(legGeometry, legMaterial);
        leg.position.set(lx, 0.4, lz);
        leg.castShadow = true;
        deskGroup.add(leg);
      });

      const monitorGeometry = new THREE.BoxGeometry(1.3, 0.75, 0.05);
      const monitorMaterial = new THREE.MeshStandardMaterial({
        color: 0x0f141d,
        emissive: 0x1b2845,
        roughness: 0.2,
        metalness: 0.4
      });

      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#05060b";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = "bold 42px Inter";
        ctx.fillStyle = "#5af8c4";
        ctx.fillText("Insights", 30, 70);
        const bars = [
          { color: "#5af8c4", height: 180 },
          { color: "#f5d56e", height: 140 },
          { color: "#ff6b6b", height: 120 },
          { color: "#5af8c4", height: 200 },
          { color: "#f5d56e", height: 160 }
        ];
        bars.forEach((bar, i) => {
          ctx.fillStyle = bar.color;
          ctx.fillRect(60 + i * 80, 220 - bar.height, 40, bar.height);
        });
        ctx.strokeStyle = "rgba(90, 248, 196, 0.6)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(60, 200);
        ctx.lineTo(140, 140);
        ctx.lineTo(220, 180);
        ctx.lineTo(300, 120);
        ctx.lineTo(380, 110);
        ctx.stroke();
      }

      const screenTexture = new THREE.CanvasTexture(canvas);
      screenTexture.anisotropy = 8;
      screenTexture.colorSpace = THREE.SRGBColorSpace;

      [new THREE.Vector3(-0.9, 1.45, 0), new THREE.Vector3(0.9, 1.45, 0)].forEach((position, index) => {
        const monitor = new THREE.Mesh(monitorGeometry, monitorMaterial);
        monitor.position.copy(position);
        monitor.castShadow = true;

        const screenGeometry = new THREE.PlaneGeometry(1.22, 0.68);
        const screenMaterial = new THREE.MeshBasicMaterial({ map: screenTexture });
        const screen = new THREE.Mesh(screenGeometry, screenMaterial);
        screen.position.set(0, 0, 0.028);
        monitor.add(screen);

        const standGeometry = new THREE.CylinderGeometry(0.06, 0.08, 0.5, 16);
        const standMaterial = new THREE.MeshStandardMaterial({ color: 0x111722, metalness: 0.6, roughness: 0.3 });
        const stand = new THREE.Mesh(standGeometry, standMaterial);
        stand.position.set(0, -0.6, 0);
        stand.castShadow = true;
        monitor.add(stand);

        if (ctx) {
          ctx.globalAlpha = 0.4 + index * 0.2;
          ctx.fillStyle = index === 0 ? "#6ef5c5" : "#f5d56e";
          ctx.fillRect(330, 70 + index * 50, 140, 40);
          ctx.globalAlpha = 1;
          screenTexture.needsUpdate = true;
        }

        deskGroup.add(monitor);
      });

      const keyboardGeometry = new THREE.BoxGeometry(1.2, 0.05, 0.4);
      const keyboardMaterial = new THREE.MeshStandardMaterial({ color: 0x181f2d });
      const keyboard = new THREE.Mesh(keyboardGeometry, keyboardMaterial);
      keyboard.position.set(0.8, 1.05, 0.1);
      keyboard.castShadow = true;
      deskGroup.add(keyboard);

      const mouseGeometry = new THREE.SphereGeometry(0.12, 24, 24);
      const mouseMaterial = new THREE.MeshStandardMaterial({ color: 0x5af8c4 });
      const mouse = new THREE.Mesh(mouseGeometry, mouseMaterial);
      mouse.position.set(1.4, 1.1, 0.25);
      mouse.castShadow = true;
      deskGroup.add(mouse);

      const createPerson = (offset: number) => {
        const person = new THREE.Group();
        const bodyGeometry = new THREE.CylinderGeometry(0.25, 0.35, 1.2, 24);
        const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x24324a, roughness: 0.6, metalness: 0.2 });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.position.y = 1.1;

        const headGeometry = new THREE.SphereGeometry(0.28, 32, 32);
        const headMaterial = new THREE.MeshStandardMaterial({ color: 0xffd3a1, roughness: 0.8 });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 1.9;
        head.castShadow = true;

        const armGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.9, 16);
        const armMaterial = new THREE.MeshStandardMaterial({ color: 0x2d3d57 });
        const leftArm = new THREE.Mesh(armGeometry, armMaterial);
        leftArm.position.set(-0.32, 1.15, 0);
        leftArm.rotation.z = Math.PI / 4;
        leftArm.castShadow = true;
        const rightArm = leftArm.clone();
        rightArm.position.x = 0.32;
        rightArm.rotation.z = -Math.PI / 5;

        person.add(body, head, leftArm, rightArm);
        person.position.set(offset, 0, 0.6);
        return person;
      };

      const workerLeft = createPerson(-1.1);
      const workerRight = createPerson(1.1);

      deskGroup.add(workerLeft);
      deskGroup.add(workerRight);

      officeGroup.add(deskGroup);
    };

    const createOffice = () => {
      createFloor();
      addDeskCluster(-3.2, 1.5, Math.PI / 10);
      addDeskCluster(3.4, -0.5, -Math.PI / 9);
      addDeskCluster(0.5, 3.5, Math.PI / 4);

      const glassGeometry = new THREE.PlaneGeometry(16, 6);
      const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x0c141f,
        transmission: 0.92,
        opacity: 0.4,
        transparent: true,
        roughness: 0.08,
        thickness: 0.2,
        metalness: 0.0
      });
      const glassWall = new THREE.Mesh(glassGeometry, glassMaterial);
      glassWall.position.set(0, 3, -6);
      officeGroup.add(glassWall);

      const cityLightsGeometry = new THREE.PlaneGeometry(18, 7);
      const cityCanvas = document.createElement("canvas");
      cityCanvas.width = 512;
      cityCanvas.height = 256;
      const cityCtx = cityCanvas.getContext("2d");
      if (cityCtx) {
        cityCtx.fillStyle = "#020309";
        cityCtx.fillRect(0, 0, cityCanvas.width, cityCanvas.height);
        for (let i = 0; i < 120; i += 1) {
          cityCtx.fillStyle = Math.random() > 0.5 ? "#6ef5c5" : "#f5d56e";
          const w = 6 + Math.random() * 12;
          const h = 20 + Math.random() * 80;
          const x = Math.random() * cityCanvas.width;
          const y = cityCanvas.height - h - Math.random() * 40;
          cityCtx.fillRect(x, y, w, h);
        }
      }
      const cityTexture = new THREE.CanvasTexture(cityCanvas);
      cityTexture.colorSpace = THREE.SRGBColorSpace;
      const cityBackdrop = new THREE.Mesh(cityLightsGeometry, new THREE.MeshBasicMaterial({ map: cityTexture }));
      cityBackdrop.position.set(0, 3, -8.5);
      officeGroup.add(cityBackdrop);
    };

    const createDataStream = () => {
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(1.1, 48, 48),
        new THREE.MeshPhysicalMaterial({
          color: 0x101e2e,
          emissive: 0x162f4e,
          metalness: 0.7,
          roughness: 0.15,
          transmission: 0.5,
          transparent: true
        })
      );
      core.castShadow = true;
      core.receiveShadow = true;
      dataStreamGroup.add(core);

      const rings: THREE.Line[] = [];
      for (let i = 0; i < 5; i += 1) {
        const ringGeo = new THREE.TorusGeometry(1.8 + i * 0.4, 0.02, 16, 200);
        const ringMat = new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0x6ef5c5 : 0xf5d56e,
          transparent: true,
          opacity: 0.65
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = (Math.PI / 9) * i;
        dataStreamGroup.add(ring);
      }

      const pointGeometry = new THREE.BufferGeometry();
      const particleCount = 1200;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const color = new THREE.Color();
      for (let i = 0; i < particleCount; i += 1) {
        const radius = 6 * Math.random();
        const angle = Math.random() * Math.PI * 2;
        const height = (Math.random() - 0.5) * 4;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = height;
        positions[i * 3 + 2] = Math.sin(angle) * radius;
        if (Math.random() > 0.5) {
          color.set(0x5af8c4);
        } else if (Math.random() > 0.5) {
          color.set(0xf5d56e);
        } else {
          color.set(0xff6b6b);
        }
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
      pointGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      pointGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const points = new THREE.Points(
        pointGeometry,
        new THREE.PointsMaterial({
          size: 0.08,
          vertexColors: true,
          transparent: true,
          opacity: 0.8,
          depthWrite: false
        })
      );
      dataStreamGroup.add(points);

      const pipelines: THREE.Mesh[] = [];
      for (let i = 0; i < 3; i += 1) {
        const pipeGeometry = new THREE.CylinderGeometry(0.05, 0.05, 8, 32, 1, true);
        const pipeMaterial = new THREE.MeshStandardMaterial({
          color: i === 0 ? 0x6ef5c5 : i === 1 ? 0xf5d56e : 0xff6b6b,
          emissive: 0x09121f,
          roughness: 0.2,
          metalness: 0.9,
          transparent: true,
          opacity: 0.85
        });
        const pipe = new THREE.Mesh(pipeGeometry, pipeMaterial);
        pipe.rotation.z = Math.PI / 2;
        pipe.position.set(0, -0.2 + i * 0.4, 0);
        pipelines.push(pipe);
        dataStreamGroup.add(pipe);
      }

      dataStreamGroup.position.set(0, 2.2, 4);

      return { pipelines, points };
    };

    const createFinale = () => {
      const panelGeometry = new THREE.PlaneGeometry(8, 4.5);
      const panelCanvas = document.createElement("canvas");
      panelCanvas.width = 1024;
      panelCanvas.height = 576;
      const context = panelCanvas.getContext("2d");
      if (context) {
        context.fillStyle = "#05070e";
        context.fillRect(0, 0, panelCanvas.width, panelCanvas.height);
        const gradient = context.createLinearGradient(0, 0, panelCanvas.width, panelCanvas.height);
        gradient.addColorStop(0, "rgba(26, 184, 156, 0.4)");
        gradient.addColorStop(1, "rgba(32, 44, 86, 0.9)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, panelCanvas.width, panelCanvas.height);

        context.fillStyle = "#e5f9ff";
        context.font = "bold 72px Inter";
        context.fillText("Excel Service Hub", 80, 190);
        context.font = "48px Inter";
        context.fillStyle = "rgba(229, 249, 255, 0.85)";
        context.fillText("Your Data. Our Responsibility.", 80, 270);

        context.font = "32px Inter";
        context.fillStyle = "rgba(229, 249, 255, 0.75)";
        context.fillText("Data Entry • Validation • Bulk Import", 80, 360);

        context.strokeStyle = "rgba(106, 245, 197, 0.7)";
        context.lineWidth = 6;
        context.beginPath();
        context.moveTo(60, 400);
        context.lineTo(960, 400);
        context.stroke();

        context.fillStyle = "rgba(245, 213, 110, 0.8)";
        context.fillRect(80, 420, 360, 60);
        context.fillStyle = "#020309";
        context.font = "bold 28px Inter";
        context.fillText("Transform Excel into Business Intelligence", 95, 460);
      }
      const panelTexture = new THREE.CanvasTexture(panelCanvas);
      panelTexture.colorSpace = THREE.SRGBColorSpace;

      const panel = new THREE.Mesh(
        panelGeometry,
        new THREE.MeshStandardMaterial({
          map: panelTexture,
          emissive: new THREE.Color(0x111b28),
          emissiveIntensity: 0.5
        })
      );
      panel.position.set(0, 3.2, 0);
      finaleGroup.add(panel);

      const logoGeometry = new THREE.CircleGeometry(1.1, 64);
      const logoCanvas = document.createElement("canvas");
      logoCanvas.width = 512;
      logoCanvas.height = 512;
      const logoCtx = logoCanvas.getContext("2d");
      if (logoCtx) {
        logoCtx.fillStyle = "#04121c";
        logoCtx.fillRect(0, 0, 512, 512);
        const gradient = logoCtx.createRadialGradient(256, 256, 30, 256, 256, 250);
        gradient.addColorStop(0, "#6ef5c5");
        gradient.addColorStop(1, "#0b1726");
        logoCtx.fillStyle = gradient;
        logoCtx.beginPath();
        logoCtx.arc(256, 256, 240, 0, Math.PI * 2);
        logoCtx.fill();
        logoCtx.fillStyle = "#04121c";
        logoCtx.fillRect(150, 150, 70, 220);
        logoCtx.fillRect(220, 150, 70, 150);
        logoCtx.fillRect(290, 150, 70, 180);
      }
      const logoTexture = new THREE.CanvasTexture(logoCanvas);
      logoTexture.colorSpace = THREE.SRGBColorSpace;
      const logo = new THREE.Mesh(
        logoGeometry,
        new THREE.MeshStandardMaterial({
          map: logoTexture,
          emissive: new THREE.Color(0x12253c),
          emissiveIntensity: 0.8,
          metalness: 0.6,
          roughness: 0.2
        })
      );
      logo.position.set(0, 1.5, -2.6);
      logo.scale.set(0.8, 0.8, 0.8);
      finaleGroup.add(logo);
    };

    createOffice();
    const dataAssets = createDataStream();
    createFinale();

    dataStreamGroup.visible = false;
    finaleGroup.visible = false;

    const clock = new THREE.Clock();
    let animationFrameId = 0;
    let activeScene = -1;

    const scenes: SceneDefinition[] = [
      {
        start: 0,
        end: 18,
        onEnter: () => {
          officeGroup.visible = true;
          dataStreamGroup.visible = false;
          finaleGroup.visible = false;
        },
        update: (progress, delta) => {
          const eased = THREE.MathUtils.smoothstep(progress, 0, 1);
          const angle = eased * Math.PI * 1.4;
          const radius = THREE.MathUtils.lerp(8, 5.5, eased);
          camera.position.x = Math.cos(angle) * radius;
          camera.position.z = Math.sin(angle) * radius - 1.2;
          camera.position.y = THREE.MathUtils.lerp(3.5, 2.4, eased);
          camera.lookAt(0, 1.5, 0);
          rimLight.intensity = 1.2 + Math.sin(clock.elapsedTime * 2) * 0.4;

          officeGroup.children.forEach((child) => {
            child.rotation.y += delta * 0.02;
          });
        }
      },
      {
        start: 18,
        end: 32,
        onEnter: () => {
          officeGroup.visible = true;
          dataStreamGroup.visible = true;
          dataStreamGroup.position.y = 2.2;
        },
        update: (progress, delta) => {
          const eased = THREE.MathUtils.smoothstep(progress, 0, 1);
          const radius = THREE.MathUtils.lerp(7, 4.4, eased);
          const angle = THREE.MathUtils.lerp(Math.PI * 1.2, Math.PI * 0.6, eased);
          camera.position.set(Math.cos(angle) * radius, THREE.MathUtils.lerp(3.4, 3.8, eased), Math.sin(angle) * radius + 1.6);
          camera.lookAt(dataStreamGroup.position);
          officeGroup.visible = eased < 0.8;
          dataStreamGroup.children.forEach((child, index) => {
            if (child instanceof THREE.Points) {
              child.rotation.y += delta * 0.35;
              child.rotation.x += delta * 0.18;
            } else if (child instanceof THREE.Mesh) {
              child.rotation.y += delta * 0.25 * (index % 2 === 0 ? 1 : -1);
            }
          });
          dataAssets.pipelines.forEach((pipe, idx) => {
            const material = pipe.material as THREE.MeshStandardMaterial;
            material.opacity = 0.5 + Math.sin(clock.elapsedTime * (1.5 + idx * 0.3)) * 0.35;
          });
        }
      },
      {
        start: 32,
        end: TOTAL_DURATION,
        onEnter: () => {
          officeGroup.visible = false;
          dataStreamGroup.visible = false;
          finaleGroup.visible = true;
        },
        update: (progress, delta) => {
          const eased = THREE.MathUtils.smoothstep(progress, 0, 1);
          camera.position.set(0, THREE.MathUtils.lerp(3.6, 3.1, eased), THREE.MathUtils.lerp(10, 6.5, eased));
          camera.lookAt(0, 2.6, 0);
          finaleGroup.rotation.y = eased * Math.PI * 0.08;
          finaleGroup.position.y = THREE.MathUtils.lerp(2.6, 2.9, Math.sin(clock.elapsedTime * 0.6) * 0.5 + 0.5);
          keyLight.intensity = 1.2 + Math.sin(clock.elapsedTime * 0.8) * 0.3;
        }
      }
    ];

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const time = elapsed % TOTAL_DURATION;
      const sceneIndex = scenes.findIndex((scene) => time >= scene.start && time < scene.end);
      if (sceneIndex !== activeScene) {
        scenes[activeScene]?.onExit?.();
        scenes[sceneIndex]?.onEnter?.();
        activeScene = sceneIndex;
      }
      const sceneInfo = scenes[sceneIndex];
      if (sceneInfo) {
        const localProgress = (time - sceneInfo.start) / (sceneInfo.end - sceneInfo.start);
        sceneInfo.update(localProgress, clock.getDelta());
      }
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    const startAudio = () => {
      if (initiatedAudioRef.current) {
        return;
      }
      initiatedAudioRef.current = true;
      startAmbientPad();
      triggerVoiceOver();
    };

    container.addEventListener("pointerdown", startAudio, { once: true });
    container.addEventListener("touchstart", startAudio, { once: true });
    container.addEventListener("keydown", startAudio, { once: true });

    const cleanup = () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointerdown", startAudio);
      container.removeEventListener("touchstart", startAudio);
      container.removeEventListener("keydown", startAudio);
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((mat) => mat.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      speechSynthesis.cancel();
      stopAmbientPad();
    };

    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const speechQueueRef = useRef<{ speak: () => void; cleanup: () => void } | null>(null);
  const ambientAudioRef = useRef<{ context: AudioContext; stop: () => void } | null>(null);

  const triggerVoiceOver = () => {
    if (speechStartedRef.current) {
      return;
    }
    speechStartedRef.current = true;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    const synth = window.speechSynthesis;
    const speak = () => {
      const utterance = new SpeechSynthesisUtterance(VOICEOVER_TEXT);
      const availableVoices = synth.getVoices();
      const preferredVoice =
        availableVoices.find((voice) => voice.lang.toLowerCase().includes("hi")) ??
        availableVoices.find((voice) => voice.lang.toLowerCase().includes("en-in")) ??
        availableVoices.find((voice) => voice.lang.toLowerCase().includes("en")) ??
        null;
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 1;
      synth.cancel();
      synth.speak(utterance);
    };

    if (synth.getVoices().length === 0) {
      const handler = () => {
        speak();
        synth.removeEventListener("voiceschanged", handler);
      };
      synth.addEventListener("voiceschanged", handler);
    } else {
      speak();
    }

    speechQueueRef.current = {
      speak,
      cleanup: () => {
        window.speechSynthesis.cancel();
      }
    };
  };

  const startAmbientPad = () => {
    if (ambientAudioRef.current) {
      return;
    }

    const AudioContextConstructor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioContext = new AudioContextConstructor();
    const masterGain = audioContext.createGain();
    masterGain.gain.value = 0.18;
    masterGain.connect(audioContext.destination);

    const chords = [
      [196.0, 246.9, 293.7],
      [174.6, 220.0, 261.6],
      [207.7, 261.6, 329.6],
      [184.9, 233.1, 293.7]
    ];

    let chordIndex = 0;
    const startChord = () => {
      const chord = chords[chordIndex % chords.length];
      chordIndex += 1;

      const chordGain = audioContext.createGain();
      chordGain.gain.setValueAtTime(0, audioContext.currentTime);
      chordGain.gain.linearRampToValueAtTime(0.8, audioContext.currentTime + 1.5);
      chordGain.gain.linearRampToValueAtTime(0.0, audioContext.currentTime + 8.6);
      chordGain.connect(masterGain);

      chord.forEach((frequency, idx) => {
        const oscillator = audioContext.createOscillator();
        oscillator.type = idx === 0 ? "sine" : idx === 1 ? "triangle" : "square";
        oscillator.frequency.value = frequency;
        oscillator.connect(chordGain);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 8.6);
      });
    };

    startChord();
    const interval = window.setInterval(startChord, 7000);

    ambientAudioRef.current = {
      context: audioContext,
      stop: () => {
        window.clearInterval(interval);
        masterGain.disconnect();
        if (audioContext.state !== "closed") {
          audioContext.close().catch(() => {
            /* noop */
          });
        }
      }
    };
  };

  const stopAmbientPad = () => {
    ambientAudioRef.current?.stop();
    ambientAudioRef.current = null;
  };

  return (
    <div className="promo-root">
      <div className="overlay">
        <div className="title">Excel Service Hub</div>
        <div className="subtitle">Cinematic Data Excellence</div>
        <div className="hint">Tap or click to play the immersive experience</div>
      </div>
      <div ref={containerRef} className="scene-container" tabIndex={0} aria-label="Excel Service Hub cinematic showcase" />
      <div className="footer">
        <span>Data Entry</span>
        <span>Data Validation</span>
        <span>Bulk Import</span>
        <span>Google Sheets Automation</span>
      </div>
      <style jsx>{`
        .promo-root {
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle, rgba(20, 50, 90, 0.35), rgba(5, 7, 14, 0.95));
        }

        .scene-container {
          width: min(1280px, 95vw);
          height: min(720px, 80vh);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 30px 120px rgba(4, 18, 28, 0.65);
          outline: none;
        }

        .overlay {
          position: absolute;
          top: 5%;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          z-index: 2;
          pointer-events: none;
        }

        .title {
          font-size: clamp(2.4rem, 4vw, 4.4rem);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-weight: 800;
          color: #f5f9ff;
          text-shadow: 0 12px 40px rgba(22, 52, 88, 0.6);
        }

        .subtitle {
          margin-top: 0.6rem;
          font-size: clamp(1.4rem, 2vw, 2rem);
          font-weight: 500;
          color: rgba(221, 236, 255, 0.8);
          letter-spacing: 0.06em;
        }

        .hint {
          margin-top: 1.6rem;
          padding: 0.6rem 1.6rem;
          display: inline-block;
          border-radius: 999px;
          background: rgba(110, 245, 197, 0.16);
          border: 1px solid rgba(110, 245, 197, 0.55);
          color: rgba(211, 246, 238, 0.85);
          font-size: clamp(1.1rem, 1.6vw, 1.4rem);
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }

        .footer {
          position: absolute;
          bottom: 4%;
          display: flex;
          gap: clamp(1rem, 2vw, 2.2rem);
          font-size: clamp(1.1rem, 1.6vw, 1.6rem);
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(214, 233, 255, 0.6);
        }

        .footer span {
          position: relative;
        }

        .footer span::after {
          content: "";
          position: absolute;
          right: -0.9rem;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(110, 245, 197, 0.8);
        }

        .footer span:last-child::after {
          display: none;
        }

        @media (max-width: 768px) {
          .scene-container {
            height: 65vh;
          }

          .footer {
            flex-direction: column;
            align-items: center;
            gap: 0.6rem;
            letter-spacing: 0.1em;
          }
        }
      `}</style>
    </div>
  );
}
