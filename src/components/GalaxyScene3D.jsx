import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowLeft, Film, Home, Volume2, VolumeX } from 'lucide-react';
import VideoMemoryModal from './VideoMemoryModal';
import { rootAsset } from '../utils/assetPath';
import { createBirthdayMusicPlayer } from '../utils/birthdayMusic';

function createRoundedPhotoTexture(imageSrc, borderColor = '#E8C57B') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1B3B2B';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const radius = 36;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(12, 12, canvas.width - 24, canvas.height - 24, radius);
    ctx.clip();

    const imgRatio = img.width / img.height;
    const boxRatio = (canvas.width - 24) / (canvas.height - 24);
    let drawW, drawH, offsetX, offsetY;
    if (imgRatio > boxRatio) {
      drawH = canvas.height - 24;
      drawW = drawH * imgRatio;
      offsetX = 12 - (drawW - (canvas.width - 24)) / 2;
      offsetY = 12;
    } else {
      drawW = canvas.width - 24;
      drawH = drawW / imgRatio;
      offsetX = 12;
      offsetY = 12;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    ctx.restore();

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(12, 12, canvas.width - 24, canvas.height - 24, radius);
    ctx.stroke();

    texture.needsUpdate = true;
  };
  img.src = imageSrc;
  return texture;
}

function createSphereWrapTexture(imageSrc) {
  const canvas = document.createElement('canvas');
  canvas.width = 1536;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#2B1422';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    // Tile 3x around the equator with 1:1 aspect ratio so Cô Phượng's portrait is crisp and undistorted
    const tileW = canvas.width / 3;
    const tileH = canvas.height;
    const imgRatio = img.width / img.height;
    const boxRatio = tileW / tileH;
    let sx = 0;
    let sy = 0;
    let sw = img.width;
    let sh = img.height;

    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = 0; // keep top so face is centered nicely
    }

    for (let i = 0; i < 3; i++) {
      ctx.drawImage(img, sx, sy, sw, sh, i * tileW, 0, tileW, tileH);
    }

    texture.needsUpdate = true;
  };
  img.src = imageSrc;
  return texture;
}

function createOrbitalTextTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#FAF6EE';
  ctx.font = 'bold 64px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(232, 197, 123, 0.85)';
  ctx.shadowBlur = 18;
  ctx.fillText(
    '✦  CHÚC MỪNG SINH NHẬT CÔ NGUYỄN THỊ PHƯỢNG  •  12A2  ✦',
    canvas.width / 2,
    canvas.height / 2
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

export default function GalaxyScene3D({ onBackToLetter, onEnterMainSite }) {
  const mountRef = useRef(null);
  const zoomTargetRef = useRef(26);
  const musicPlayerRef = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [musicPlaying, setMusicPlaying] = useState(true);

  useEffect(() => {
    const player = createBirthdayMusicPlayer(rootAsset('audio/chuc-mung-sinh-nhat.mp3'));
    musicPlayerRef.current = player;
    player.start();

    const unlockAudio = () => player.resumeIfNeeded();
    window.addEventListener('pointerdown', unlockAudio);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      player.dispose();
      musicPlayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const player = musicPlayerRef.current;
    if (!player) return;
    if (musicPlaying && !videoOpen) {
      player.start();
    } else {
      player.pause();
    }
  }, [musicPlaying, videoOpen]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  const adjustZoom = (delta) => {
    zoomTargetRef.current = Math.max(9, Math.min(58, zoomTargetRef.current + delta));
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070510, 0.01);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      400
    );
    camera.position.set(0, 7, 26);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x070510, 1);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);
    const coreLight = new THREE.PointLight(0xffb6c1, 3, 90);
    scene.add(coreLight);

    // Central Photo-Wrapped Planet (Ảnh Cô Phượng bọc quanh quả cầu)
    const sphereGeo = new THREE.SphereGeometry(3.2, 64, 64);
    const sphereMat = new THREE.MeshBasicMaterial({
      map: createSphereWrapTexture(rootAsset('images/co-phuong-sinh-nhat.jpg')),
    });
    const planet = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(planet);

    // Soft Golden Outer Halo
    const haloGeo = new THREE.SphereGeometry(3.75, 32, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xe8c57b,
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(haloGeo, haloMat));

    // Tilted Orbital Text Ring
    const ringGeo = new THREE.CylinderGeometry(5.8, 5.8, 1.25, 64, 1, true);
    const ringMat = new THREE.MeshBasicMaterial({
      map: createOrbitalTextTexture(),
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const textRing = new THREE.Mesh(ringGeo, ringMat);
    textRing.rotation.z = 0.22;
    textRing.rotation.x = 0.18;
    scene.add(textRing);

    // Galaxy Particle Disk
    const particleCount = 2600;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color('#E8C57B'),
      new THREE.Color('#F48FB1'),
      new THREE.Color('#C85A32'),
      new THREE.Color('#90CAF9'),
      new THREE.Color('#FAF6EE'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 4.6 + Math.pow(Math.random(), 0.7) * 36;
      const angle = Math.random() * Math.PI * 2;
      const spreadY = (Math.random() - 0.5) * (1.2 + radius * 0.12);

      positions[i3] = Math.cos(angle) * radius;
      positions[i3 + 1] = spreadY;
      positions[i3 + 2] = Math.sin(angle) * radius;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const galaxyPoints = new THREE.Points(starGeo, starMat);
    scene.add(galaxyPoints);

    // Orbiting 3D Photo Cards (Cô Phượng & 55 ảnh kỷ niệm 12A2)
    const galaxyPhotos = [
      rootAsset('images/co-phuong-sinh-nhat.jpg'),
      rootAsset('images/co-giao-12a2.jpg'),
      rootAsset('images/logo-12a2.jpg'),
      ...Array.from({ length: 55 }, (_, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return rootAsset(`images/galaxy/mem-${num}.jpg`);
      }),
    ];
    const borderPalette = ['#F48FB1', '#E8C57B', '#90CAF9', '#FAF6EE'];
    const cardTextures = galaxyPhotos.map((src, idx) =>
      createRoundedPhotoTexture(src, borderPalette[idx % borderPalette.length])
    );

    const cardGeo = new THREE.PlaneGeometry(2.2, 2.75);
    const photoGroup = new THREE.Group();
    const cardData = [];
    const uniqueCount = cardTextures.length;
    const totalCards = uniqueCount * 2; // 2 copies per photo, placed on opposite sides
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalCards; i++) {
      const pass = Math.floor(i / uniqueCount);
      const photoIdx = i % uniqueCount;
      const photoSrc = galaxyPhotos[photoIdx];
      const mat = new THREE.MeshBasicMaterial({
        map: cardTextures[photoIdx],
        side: THREE.DoubleSide,
        transparent: true,
      });
      const mesh = new THREE.Mesh(cardGeo, mat);
      mesh.userData = { photoSrc };
      const tNorm =
        pass === 0
          ? photoIdx / uniqueCount
          : (uniqueCount - 1 - photoIdx) / uniqueCount;
      const orbitRadius = 8.8 + Math.sqrt(tNorm) * 26;
      const baseAngle = photoIdx * goldenAngle + pass * Math.PI;
      const yOffset = ((i % 7) - 3) * 1.1 + (Math.random() - 0.5) * 0.8;

      mesh.position.set(
        Math.cos(baseAngle) * orbitRadius,
        yOffset,
        Math.sin(baseAngle) * orbitRadius
      );
      photoGroup.add(mesh);
      cardData.push({
        mesh,
        orbitRadius,
        baseAngle,
        yOffset,
        speed: 0.09 + (1 - tNorm) * 0.08,
      });
    }
    scene.add(photoGroup);

    // Pointer drag + click-to-zoom + wheel + pinch-to-zoom interaction
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0;
    let targetRotX = 0.15;
    let currentCamRadius = zoomTargetRef.current;
    let pinchStartDist = null;

    const onPointerDown = (e) => {
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.005;
      targetRotX = Math.max(-0.6, Math.min(0.8, targetRotX + (e.clientY - prevY) * 0.004));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;

      // Detect clean tap/click (not drag) to enlarge clicked photo
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
        const rect = dom.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(photoGroup.children, false);
        if (hits.length > 0 && hits[0].object.userData?.photoSrc) {
          setSelectedPhoto(hits[0].object.userData.photoSrc);
        }
      }
    };
    const onWheel = (e) => {
      e.preventDefault();
      adjustZoom(e.deltaY * 0.02);
    };
    const onTouchMove = (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        if (pinchStartDist !== null) {
          adjustZoom((pinchStartDist - dist) * 0.08);
        }
        pinchStartDist = dist;
      }
    };
    const onTouchEnd = () => {
      pinchStartDist = null;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('wheel', onWheel, { passive: false });
    dom.addEventListener('touchmove', onTouchMove, { passive: true });
    dom.addEventListener('touchend', onTouchEnd);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      planet.rotation.y = t * 0.22;
      textRing.rotation.y = -t * 0.32;
      galaxyPoints.rotation.y = t * 0.04;

      if (!isDragging) {
        targetRotY += 0.0018;
      }

      // Smoothly interpolate zoom radius
      currentCamRadius += (zoomTargetRef.current - currentCamRadius) * 0.08;
      camera.position.x = Math.sin(targetRotY) * currentCamRadius;
      camera.position.z = Math.cos(targetRotY) * currentCamRadius;
      camera.position.y = 3.5 + targetRotX * (currentCamRadius * 0.5);
      camera.lookAt(0, 0, 0);

      for (const item of cardData) {
        const a = item.baseAngle + t * item.speed;
        item.mesh.position.x = Math.cos(a) * item.orbitRadius;
        item.mesh.position.z = Math.sin(a) * item.orbitRadius;
        item.mesh.position.y = item.yOffset + Math.sin(t * 1.2 + item.baseAngle) * 0.35;
        item.mesh.lookAt(camera.position);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('wheel', onWheel);
      dom.removeEventListener('touchmove', onTouchMove);
      dom.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#070510]">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Top Overlay Controls */}
      <div className="pointer-events-none fixed inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-5">
        <button
          type="button"
          onClick={onBackToLetter}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#FAF6EE]/20 bg-[#12281D]/75 px-3.5 py-2 text-xs font-semibold text-[#FAF6EE] backdrop-blur-md transition hover:bg-[#1B3B2B]"
        >
          <ArrowLeft className="h-4 w-4 text-[#E8C57B]" />
          <span className="hidden sm:inline">Đọc lại thư 12A2</span>
          <span className="sm:hidden">Thư</span>
        </button>

        {/* Top MV Music Player Pill (MV Cover + Mute/Unmute Toggle) */}
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#E8C57B]/40 bg-[#120F1C]/80 py-1.5 pr-2 pl-1.5 shadow-lg backdrop-blur-md">
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#E8C57B]/70">
            <img
              src={rootAsset('images/co-phuong-sinh-nhat.jpg')}
              alt="Ảnh MV Chúc Mừng Sinh Nhật"
              className={`h-full w-full object-cover object-top ${
                musicPlaying && !videoOpen ? 'animate-[spin_8s_linear_infinite]' : ''
              }`}
            />
          </div>

          <div className="hidden leading-tight sm:block">
            <p className="text-[11px] font-semibold text-[#FAF6EE]">
              Khúc Hát Mừng Sinh Nhật
            </p>
            <p className="text-[10px] text-[#E8C57B]">
              {musicPlaying && !videoOpen ? '♪ Đang phát nhạc MV' : 'Đã tạm dừng nhạc'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMusicPlaying((prev) => !prev)}
            aria-label={musicPlaying ? 'Tắt nhạc chúc mừng sinh nhật' : 'Bật nhạc chúc mừng sinh nhật'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              musicPlaying
                ? 'bg-[#E8C57B] text-[#120F1C] hover:bg-[#f2d493]'
                : 'bg-[#FAF6EE]/15 text-[#FAF6EE] hover:bg-[#FAF6EE]/25'
            }`}
          >
            {musicPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span>Tắt nhạc</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span>Bật nhạc</span>
              </>
            )}
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#E8C57B]/40 bg-[#1B3B2B]/85 px-3.5 py-2 text-xs font-semibold text-[#FAF6EE] shadow-lg backdrop-blur-md transition hover:bg-[#254E39]"
          >
            <Film className="h-4 w-4 text-[#E8C57B]" />
            <span className="hidden md:inline">Xem Video Kỷ Niệm</span>
            <span className="md:hidden">Video</span>
          </button>

          <button
            type="button"
            onClick={onEnterMainSite}
            className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-3.5 py-2 text-xs font-semibold text-[#FAF6EE] shadow-lg transition hover:bg-[#B24B26]"
          >
            <Home className="h-4 w-4" />
            <span className="hidden md:inline">Vào Trang Lưu Bút 20/11</span>
            <span className="md:hidden">20/11</span>
          </button>
        </div>
      </div>

      <VideoMemoryModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />

      {/* Enlarged Photo Lightbox (galaxy keeps spinning behind) */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-[#070510]/35 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Ảnh kỷ niệm phóng to"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] max-w-[90vw] cursor-default overflow-hidden rounded-2xl border-2 border-[#E8C57B]/75 bg-[#120F1C]/90 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.75)] animate-fade-in-up"
          >
            <img
              src={selectedPhoto}
              alt="Ảnh kỷ niệm 12A2 phóng to"
              className="max-h-[78vh] max-w-[85vw] rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
