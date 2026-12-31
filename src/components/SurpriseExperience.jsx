import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Film, Heart, MailOpen, Sparkles, X } from 'lucide-react';
import GalaxyScene3D from './GalaxyScene3D';
import PetalHeartsCanvas from './PetalHeartsCanvas';
import VideoMemoryModal from './VideoMemoryModal';
import { rootAsset } from '../utils/assetPath';

const TYPEWRITER_LINES = [
  'Cả một đời tận tụy với những chuyến đò, cô đã dành biết bao tâm huyết, yêu thương và sự kiên nhẫn để dìu dắt từng thế hệ học trò đến bến bờ tri thức. Cô Phượng ơi, đồng hành cùng một tập thể 12A2 đôi khi nghịch ngợm, bướng bỉnh, lắm trò và chẳng ít lần khiến cô phải đau đầu, chắc hẳn cô cũng đã có những lúc mệt mỏi lắm phải không ạ?',
  'Có lẽ chúng em chưa đủ trưởng thành để hiểu hết những vất vả phía sau công việc của cô. Chưa hiểu hết những lo lắng, những lần nhắc nhở, những lời trách mắng tưởng chừng nghiêm khắc nhưng lại chứa đựng biết bao yêu thương. Cảm ơn cô vì đã luôn kiên nhẫn, bao dung và đồng hành cùng chúng em trong những năm tháng thanh xuân đáng nhớ nhất. Dẫu 12A2 không phải là một tập thể hoàn hảo, nhưng thật may mắn vì trên hành trình ấy, chúng em có cô – một người giáo viên chủ nhiệm luôn dành cho học trò sự quan tâm chân thành.',
  'Nhân ngày sinh nhật cô Nguyễn Thị Phượng, Gái Xinh 12A2 xin gửi đến cô những lời chúc tốt đẹp và chân thành nhất. Chúc cô tuổi mới luôn mạnh khỏe, bình an, hạnh phúc, nhan sắc ngày càng thăng hạng, tiền tài rủng rỉnh, niềm vui luôn ngập tràn và mọi điều mong ước đều trở thành hiện thực. Mong cô sẽ luôn giữ được nụ cười rạng rỡ, sự trẻ trung và nhiệt huyết với nghề. Chúc những ngày tháng phía trước của cô không chỉ có phấn trắng, bảng đen và những trang giáo án mà còn có thật nhiều niềm vui, yêu thương và những khoảnh khắc bình yên.',
  'Cô ơi, chúng em không có món quà nào quá đắt tiền, cũng chẳng có điều gì lớn lao để đền đáp những tình cảm cô đã dành cho mình. Chúng em chỉ có một tập thể học trò đôi khi hơi ồn ào, một chút tinh nghịch và thật nhiều tình cảm chân thành muốn gửi đến cô. Mong rằng cô sẽ luôn tự hào vì đã từng có một 12A2 trong hành trình làm nghề của mình.',
  'Chúc mừng sinh nhật cô Phượng! Cảm ơn cô vì đã xuất hiện trong thanh xuân của chúng em. Sau này, dù mỗi người có đi về một phương trời khác nhau, chúng em vẫn mong cô luôn nhớ rằng đã từng có một tập thể 12A2 thương cô, quý cô và biết ơn cô rất nhiều!',
];

const ARCH_TITLE = '🌹 Chúc Mừng Sinh Nhật Cô Nguyễn Thị Phượng 🌹';

export default function SurpriseExperience({ onEnterMainSite }) {
  const [stage, setStage] = useState('bouquet'); // 'bouquet' | 'envelope' | 'letter' | 'galaxy'
  const [typedText, setTypedText] = useState('');
  const [typingDone, setTypingDone] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [archTyped, setArchTyped] = useState('');
  const [videoOpen, setVideoOpen] = useState(false);

  const fullLetter = TYPEWRITER_LINES.join('\n\n');

  // Stage 2 choreography: Envelope first -> Draw Heart -> Type Arch Title
  useEffect(() => {
    if (stage !== 'envelope') {
      setShowHeart(false);
      setArchTyped('');
      return;
    }

    const heartTimer = setTimeout(() => setShowHeart(true), 400);
    let typeTimer;
    const startTypingTimer = setTimeout(() => {
      let i = 0;
      typeTimer = setInterval(() => {
        i += 1;
        if (i >= ARCH_TITLE.length) {
          setArchTyped(ARCH_TITLE);
          clearInterval(typeTimer);
        } else {
          setArchTyped(ARCH_TITLE.slice(0, i));
        }
      }, 38);
    }, 850);

    return () => {
      clearTimeout(heartTimer);
      clearTimeout(startTypingTimer);
      if (typeTimer) clearInterval(typeTimer);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== 'letter') return;
    setTypedText('');
    setTypingDone(false);

    let index = 0;
    const timer = setInterval(() => {
      index += 12;
      if (index >= fullLetter.length) {
        setTypedText(fullLetter);
        setTypingDone(true);
        clearInterval(timer);
      } else {
        setTypedText(fullLetter.slice(0, index));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [stage, fullLetter]);

  const handleOpenBouquet = () => {
    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#E94E77', '#F7B2C4', '#E8C57B', '#FAF6EE'],
    });
    setStage('envelope');
  };

  if (stage === 'galaxy') {
    return (
      <GalaxyScene3D
        onBackToLetter={() => setStage('letter')}
        onEnterMainSite={onEnterMainSite}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-[radial-gradient(circle_at_50%_40%,#FFF5F7_0%,#FDECEF_48%,#F8D7E0_100%)] p-4">
      <PetalHeartsCanvas />

      {/* Skip / Enter Main Site button */}
      <button
        type="button"
        onClick={onEnterMainSite}
        className="fixed top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#8E354A]/20 bg-[#FFFDF9]/90 px-4 py-2 text-xs font-semibold text-[#6D2839] shadow-sm backdrop-blur transition hover:bg-[#8E354A] hover:text-[#FAF6EE] sm:top-6 sm:right-6"
      >
        <span>Vào Trang Lưu Bút 20/11</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      {/* STAGE 1: Realistic Rose Bouquet */}
      {stage === 'bouquet' && (
        <div className="relative z-10 flex flex-col items-center text-center animate-fade-in-up">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C85A32]/25 bg-[#FFFDF9]/90 px-4 py-1.5 text-xs font-semibold text-[#C85A32] shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[#E8C57B]" />
            Món Quà Đặc Biệt Từ 12A2
          </span>

          <button
            type="button"
            onClick={handleOpenBouquet}
            className="group relative my-2 cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
            aria-label="Chạm vào bó hoa để mở quà"
          >
            {/* Soft Glowing Aura Behind Bouquet */}
            <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#F48FB1]/45 via-[#FFE4EC]/60 to-[#E8C57B]/35 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <img
              src={rootAsset('images/rose-bouquet.jpg')}
              alt="Bó hoa hồng đỏ thắm tặng Cô Nguyễn Thị Phượng"
              className="relative h-72 w-72 object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,black_72%,transparent_100%)] sm:h-88 sm:w-88"
            />
          </button>

          <p className="mt-2 font-serif text-2xl font-bold text-[#7A2E3A] sm:text-3xl">
            Chạm vào bó hoa 🌹
          </p>
          <p className="mt-1.5 text-sm text-[#6D4C52]">
            Gái Xinh 12A2 có điều muốn gửi đến Cô Nguyễn Thị Phượng
          </p>
        </div>
      )}

      {/* STAGE 2: Envelope First -> Draw Heart -> Type Curved Arch Text */}
      {stage === 'envelope' && (
        <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center animate-fade-in-up">
          <div className="relative flex h-[470px] w-[360px] items-center justify-center sm:h-[510px] sm:w-[490px]">
            {/* Warm Pulsing Heart Glow */}
            <div className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-tr from-[#F48FB1]/35 via-[#FFF0F4]/60 to-[#E8C57B]/30 blur-3xl animate-pulse" />

            {/* Smooth Arch Text + Self-Drawing Heart */}
            <svg
              viewBox="0 0 480 470"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-sm"
              fill="none"
            >
              <defs>
                <path
                  id="smoothArchText"
                  d="M 40 168 A 208 158 0 0 1 440 168"
                />
              </defs>
              <text className="fill-[#B82746] font-serif text-[15px] font-bold tracking-[0.06em]">
                <textPath href="#smoothArchText" startOffset="50%" textAnchor="middle">
                  {archTyped}
                </textPath>
              </text>
              {showHeart && (
                <>
                  <path
                    d="M240 438 C240 438 56 322 56 202 C56 134 112 96 172 96 C205 96 227 116 240 138 C253 116 275 96 308 96 C368 96 424 134 424 202 C424 322 240 438 240 438 Z"
                    stroke="#E57A96"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="rgba(255,253,249,0.68)"
                    className="animate-draw-heart"
                  />
                  <path
                    d="M240 422 C240 422 70 314 70 202 C70 144 120 110 172 110 C202 110 226 128 240 150 C254 128 278 110 308 110 C360 110 410 144 410 202 C410 314 240 422 240 422 Z"
                    stroke="#E8C57B"
                    strokeWidth="1.2"
                    strokeDasharray="5 6"
                    opacity="0.7"
                    className="animate-draw-heart"
                  />
                </>
              )}
            </svg>

            {/* Realistic Folded Envelope */}
            <button
              type="button"
              onClick={() => setStage('letter')}
              className="group relative z-10 mt-14 w-72 cursor-pointer transition-transform duration-300 hover:-translate-y-2 sm:w-80"
            >
              {/* Peeking Cream Letter Card */}
              <div className="mx-auto -mb-10 w-[86%] rounded-t-xl border border-[#E8C57B]/70 bg-gradient-to-b from-[#FFFDF9] to-[#FAF3E6] px-4 pt-4 pb-12 shadow-md transition-transform duration-300 group-hover:-translate-y-4">
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-semibold tracking-widest text-[#C85A32] uppercase">
                  <Sparkles className="h-3 w-3 text-[#E8C57B]" />
                  <span>Thư Chúc Mừng • 12A2</span>
                </div>
                <p className="mt-1 font-serif text-base font-bold text-[#7A2E3A]">
                  Kính gửi Cô Phượng!
                </p>
              </div>

              {/* Envelope Pocket Body */}
              <div className="relative overflow-hidden rounded-b-2xl rounded-t-md border border-[#D87A90]/70 bg-gradient-to-b from-[#F9C6D2] via-[#F5B0C2] to-[#EE97AE] px-5 pt-10 pb-6 shadow-2xl">
                <svg
                  viewBox="0 0 320 120"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 0 L160 88 L320 0"
                    fill="rgba(255,255,255,0.32)"
                    stroke="#D87A90"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Wax Heart Seal with Pulse Ring */}
                <div className="relative z-10 mx-auto mb-3 flex h-12 w-12 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-[#C92A4A]/40 animate-ping" />
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FAF6EE]/90 bg-[#C92A4A] text-white shadow-md">
                    <Heart className="h-5 w-5 fill-current" />
                  </span>
                </div>

                <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9] px-5 py-2 text-xs font-bold text-[#B82746] shadow-md transition group-hover:bg-[#7A2E3A] group-hover:text-white">
                  <MailOpen className="h-3.5 w-3.5" />
                  Mở thư ngay
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: Wide Two-Column Letter Spread (Full Visibility Without Scrolling) */}
      {stage === 'letter' && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#1A0D12]/70 p-3 backdrop-blur-sm sm:p-6">
          <div className="relative w-full max-w-5xl rounded-3xl border-2 border-[#F2A6B8] bg-[#FFFDF9] p-5 shadow-2xl sm:p-8 animate-fade-in-up">
            <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-dashed border-[#E57A96]/45" />

            <button
              type="button"
              onClick={() => setStage('galaxy')}
              aria-label="Đóng thư và mở không gian 3D"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FDECEF] text-[#8E354A] transition hover:bg-[#D9385A] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 grid gap-6 md:grid-cols-12 md:items-center">
              {/* Left Column: Portrait & Title */}
              <div className="flex flex-col items-center text-center md:col-span-4 md:border-r md:border-[#E57A96]/25 md:pr-6">
                <div className="overflow-hidden rounded-2xl border-2 border-[#F2A6B8] bg-[#FAF6EE] p-1.5 shadow-md">
                  <img
                    src={rootAsset('images/co-phuong-sinh-nhat.jpg')}
                    alt="Cô Nguyễn Thị Phượng"
                    className="h-44 w-44 rounded-xl object-cover object-top sm:h-52 sm:w-52"
                  />
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-[#D9385A] uppercase">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  Chúc Mừng Sinh Nhật • 12A2
                </span>
                <h2 className="mt-1 font-serif text-xl font-bold text-[#7A2E3A] sm:text-2xl">
                  Cô Nguyễn Thị Phượng
                </h2>
                <p className="mt-1 font-script text-xl font-bold text-[#C85A32]">
                  Người cô đặc biệt của 12A2
                </p>

                <button
                  type="button"
                  onClick={() => setStage('galaxy')}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C85A32] to-[#D9385A] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:scale-[1.02]"
                >
                  <Sparkles className="h-4 w-4 text-[#E8C57B]" />
                  Mở Ngân Hà Kỷ Niệm 3D
                </button>

                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C85A32]/35 bg-[#FAF6EE] px-5 py-2.5 text-xs font-semibold text-[#7A2E3A] transition hover:bg-[#FDECEF]"
                >
                  <Film className="h-4 w-4 text-[#C85A32]" />
                  Xem Video Kỷ Niệm
                </button>
              </div>

              {/* Right Column: Full Letter Without Scrolling */}
              <div className="pt-4 md:col-span-8 md:pt-1 md:pr-10">
                <div className="max-h-[68vh] overflow-y-auto md:max-h-none md:overflow-visible whitespace-pre-line font-sans text-[13px] leading-[1.62] text-[#2F282B] sm:text-[13.8px]">
                  {typedText}
                  {!typingDone && (
                    <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[#D9385A]" />
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E57A96]/25 pt-3">
                  <span className="font-script text-lg font-bold text-[#7A2E3A] sm:text-xl">
                    💗 Thương chúc cô một đời bình an, vạn điều như ý — Gái Xinh 12A2!
                  </span>
                  {!typingDone && (
                    <button
                      type="button"
                      onClick={() => {
                        setTypedText(fullLetter);
                        setTypingDone(true);
                      }}
                      className="text-xs font-semibold text-[#8E354A] underline"
                    >
                      Hiện toàn bộ ngay
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <VideoMemoryModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
