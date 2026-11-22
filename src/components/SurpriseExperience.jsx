import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Heart, MailOpen, Sparkles, X } from 'lucide-react';
import GalaxyScene3D from './GalaxyScene3D';

const TYPEWRITER_LINES = [
  '🌷 CHÚC MỪNG SINH NHẬT CÔ NGUYỄN THỊ PHƯỢNG – NGƯỜI CÔ ĐẶC BIỆT CỦA 12A2 💗',
  'Cả một đời tận tụy với những chuyến đò, cô đã dành biết bao tâm huyết, yêu thương và sự kiên nhẫn để dìu dắt từng thế hệ học trò đến bến bờ tri thức. Cô Phượng ơi, đồng hành cùng một tập thể 12A2 đôi khi nghịch ngợm, bướng bỉnh, lắm trò và chẳng ít lần khiến cô phải đau đầu, chắc hẳn cô cũng đã có những lúc mệt mỏi lắm phải không ạ?',
  'Có lẽ chúng em chưa đủ trưởng thành để hiểu hết những vất vả phía sau công việc của cô. Chưa hiểu hết những lo lắng, những lần nhắc nhở, những lời trách mắng tưởng chừng nghiêm khắc nhưng lại chứa đựng biết bao yêu thương. Cảm ơn cô vì đã luôn kiên nhẫn, bao dung và đồng hành cùng chúng em trong những năm tháng thanh xuân đáng nhớ nhất. Dẫu 12A2 không phải là một tập thể hoàn hảo, nhưng thật may mắn vì trên hành trình ấy, chúng em có cô – một người giáo viên chủ nhiệm luôn dành cho học trò sự quan tâm chân thành.',
  'Nhân ngày sinh nhật cô Nguyễn Thị Phượng, Gái Xinh 12A2 xin gửi đến cô những lời chúc tốt đẹp và chân thành nhất. Chúc cô tuổi mới luôn mạnh khỏe, bình an, hạnh phúc, nhan sắc ngày càng thăng hạng, tiền tài rủng rỉnh, niềm vui luôn ngập tràn và mọi điều mong ước đều trở thành hiện thực. Mong cô sẽ luôn giữ được nụ cười rạng rỡ, sự trẻ trung và nhiệt huyết với nghề. Chúc những ngày tháng phía trước của cô không chỉ có phấn trắng, bảng đen và những trang giáo án mà còn có thật nhiều niềm vui, yêu thương và những khoảnh khắc bình yên.',
  'Cô ơi, chúng em không có món quà nào quá đắt tiền, cũng chẳng có điều gì lớn lao để đền đáp những tình cảm cô đã dành cho mình. Chúng em chỉ có một tập thể học trò đôi khi hơi ồn ào, một chút tinh nghịch và thật nhiều tình cảm chân thành muốn gửi đến cô. Mong rằng cô sẽ luôn tự hào vì đã từng có một 12A2 trong hành trình làm nghề của mình.',
  'Chúc mừng sinh nhật cô Phượng! Cảm ơn cô vì đã xuất hiện trong thanh xuân của chúng em. Sau này, dù mỗi người có đi về một phương trời khác nhau, chúng em vẫn mong cô luôn nhớ rằng đã từng có một tập thể 12A2 thương cô, quý cô và biết ơn cô rất nhiều!',
  '💗 Thương chúc cô một đời bình an, vạn điều như ý. Từ Gái Xinh 12A2 với tất cả yêu thương! 💗',
];

export default function SurpriseExperience({ onEnterMainSite }) {
  const [stage, setStage] = useState('bouquet'); // 'bouquet' | 'envelope' | 'letter' | 'galaxy'
  const [typedText, setTypedText] = useState('');
  const [typingDone, setTypingDone] = useState(false);

  const fullLetter = TYPEWRITER_LINES.join('\n\n');

  useEffect(() => {
    if (stage !== 'letter') return;
    setTypedText('');
    setTypingDone(false);

    let index = 0;
    const timer = setInterval(() => {
      index += 2;
      if (index >= fullLetter.length) {
        setTypedText(fullLetter);
        setTypingDone(true);
        clearInterval(timer);
      } else {
        setTypedText(fullLetter.slice(0, index));
      }
    }, 24);

    return () => clearInterval(timer);
  }, [stage, fullLetter]);

  const handleOpenBouquet = () => {
    confetti({
      particleCount: 45,
      spread: 60,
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
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-gradient-to-br from-[#FDECEF] via-[#FAF6EE] to-[#F9E1E5] p-4">
      {/* Skip / Enter Main Site button */}
      <button
        type="button"
        onClick={onEnterMainSite}
        className="fixed top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#8E354A]/20 bg-[#FFFDF9]/90 px-4 py-2 text-xs font-semibold text-[#6D2839] shadow-sm backdrop-blur transition hover:bg-[#8E354A] hover:text-[#FAF6EE] sm:top-6 sm:right-6"
      >
        <span>Vào Trang Lưu Bút 20/11</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      {/* STAGE 1: Interactive Rose Bouquet */}
      {stage === 'bouquet' && (
        <div className="flex flex-col items-center text-center animate-fade-in-up">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C85A32]/25 bg-[#FFFDF9]/80 px-3.5 py-1 text-xs font-semibold text-[#C85A32]">
            <Sparkles className="h-3.5 w-3.5" />
            Món Quà Đặc Biệt Từ 12A2
          </span>

          <button
            type="button"
            onClick={handleOpenBouquet}
            className="group relative my-4 cursor-pointer rounded-3xl p-4 transition-transform duration-300 hover:scale-105 active:scale-95"
            aria-label="Chạm vào bó hoa để mở quà 20/11"
          >
            {/* Illustrated Rose Bouquet SVG */}
            <svg
              viewBox="0 0 240 260"
              className="h-60 w-56 drop-shadow-xl sm:h-72 sm:w-64"
              fill="none"
            >
              {/* Pink Wrapping Paper */}
              <path
                d="M48 110 L120 240 L192 110 C165 92 75 92 48 110 Z"
                fill="#F7B2C4"
                stroke="#D46A84"
                strokeWidth="3"
              />
              <path
                d="M72 105 L120 240 L168 105"
                fill="#FCE1E8"
                opacity="0.7"
              />
              {/* Leaves */}
              <ellipse cx="75" cy="95" rx="22" ry="11" transform="rotate(-30 75 95)" fill="#3A7D56" />
              <ellipse cx="165" cy="95" rx="22" ry="11" transform="rotate(30 165 95)" fill="#3A7D56" />
              <ellipse cx="120" cy="70" rx="18" ry="12" fill="#2D6A4F" />
              {/* Roses */}
              <circle cx="92" cy="94" r="24" fill="#D9385A" />
              <circle cx="92" cy="94" r="14" fill="#F0627E" />
              <circle cx="148" cy="94" r="24" fill="#C83250" />
              <circle cx="148" cy="94" r="14" fill="#EB5A77" />
              <circle cx="120" cy="76" r="26" fill="#E6395B" />
              <circle cx="120" cy="76" r="15" fill="#FF758F" />
              <circle cx="120" cy="112" r="22" fill="#C92A4A" />
              <circle cx="120" cy="112" r="12" fill="#F25C79" />
              {/* Ribbon */}
              <path
                d="M95 186 Q120 198 145 186 L138 202 Q120 212 102 202 Z"
                fill="#C85A32"
              />
              <circle cx="120" cy="194" r="8" fill="#E8C57B" />
            </svg>
          </button>

          <p className="mt-2 font-serif text-2xl font-bold text-[#7A2E3A] sm:text-3xl">
            Chạm vào bó hoa 🌹
          </p>
          <p className="mt-1.5 text-sm text-[#6D4C52]">
            Gái xinh 12A2 có điều muốn gửi đến Cô nhân ngày 20/11
          </p>
        </div>
      )}

      {/* STAGE 2: Heart-Framed Envelope */}
      {stage === 'envelope' && (
        <div className="relative flex flex-col items-center justify-center p-6 text-center animate-fade-in-up">
          {/* Dotted Heart Frame & Curved Text */}
          <div className="relative flex h-[370px] w-[340px] items-center justify-center sm:h-[430px] sm:w-[420px]">
            <svg
              viewBox="0 0 400 380"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <defs>
                <path
                  id="heartCurveText"
                  d="M 55 150 C 55 55, 175 40, 200 105 C 225 40, 345 55, 345 150"
                />
              </defs>
              <path
                d="M200 352 C200 352 38 248 38 138 C38 72 92 36 146 36 C176 36 194 54 200 72 C206 54 224 36 254 36 C308 36 362 72 362 138 C362 248 200 352 200 352 Z"
                stroke="#E57A96"
                strokeWidth="3"
                strokeDasharray="7 7"
                fill="rgba(255,253,249,0.55)"
              />
              <text className="fill-[#C93B5B] font-serif text-[13px] font-semibold tracking-wider">
                <textPath href="#heartCurveText" startOffset="50%" textAnchor="middle">
                  🌹 Chúc Mừng Sinh Nhật Cô Nguyễn Thị Phượng 🌹
                </textPath>
              </text>
            </svg>

            {/* Interactive Envelope Card */}
            <button
              type="button"
              onClick={() => setStage('letter')}
              className="group relative z-10 mt-8 w-64 cursor-pointer rounded-2xl border-2 border-[#E57A96] bg-[#FFFDF9] p-5 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl sm:w-72"
            >
              <div className="rounded-xl border border-dashed border-[#E57A96]/60 bg-[#FAF6EE] px-4 py-5">
                <div className="mb-2 flex justify-center gap-1.5 text-[#D9385A]">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <Heart className="h-5 w-5 fill-current" />
                  <Heart className="h-3.5 w-3.5 fill-current" />
                </div>
                <p className="font-serif text-lg font-bold text-[#7A2E3A]">
                  Gửi Cô Phượng 12A2!
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#D9385A] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition group-hover:bg-[#B82746]">
                  <MailOpen className="h-3.5 w-3.5" />
                  Mở thư
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: Typewriter Letter Modal */}
      {stage === 'letter' && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#1A0D12]/65 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-xl rotate-[-0.8deg] rounded-3xl border-2 border-[#F2A6B8] bg-[#FFFDF9] p-6 shadow-2xl sm:p-9 animate-fade-in-up">
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-[#E57A96]/55" />

            <button
              type="button"
              onClick={() => setStage('galaxy')}
              aria-label="Đóng thư và mở không gian 3D"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FDECEF] text-[#8E354A] transition hover:bg-[#D9385A] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10">
              <div className="mb-4 flex items-center gap-3">
                <img
                  src="./images/co-phuong-sinh-nhat.jpg"
                  alt="Cô Nguyễn Thị Phượng"
                  className="h-14 w-14 rounded-2xl border-2 border-[#F2A6B8] object-cover object-top shadow-sm"
                />
                <div>
                  <div className="flex items-center gap-1.5 text-[#D9385A]">
                    <Heart className="h-3.5 w-3.5 fill-current" />
                    <span className="text-[11px] font-semibold tracking-widest uppercase">
                      Sinh Nhật Cô Phượng • 12A2
                    </span>
                  </div>
                  <p className="font-serif text-base font-bold text-[#7A2E3A]">
                    Cô Nguyễn Thị Phượng
                  </p>
                </div>
              </div>

              <div className="max-h-[48vh] overflow-y-auto pr-2 whitespace-pre-line font-sans text-sm leading-relaxed text-[#332B2E] sm:text-base">
                {typedText}
                {!typingDone && (
                  <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-[#D9385A]" />
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E57A96]/25 pt-4">
                {!typingDone ? (
                  <button
                    type="button"
                    onClick={() => {
                      setTypedText(fullLetter);
                      setTypingDone(true);
                    }}
                    className="text-xs font-semibold text-[#8E354A] underline"
                  >
                    Hiện toàn bộ thư
                  </button>
                ) : (
                  <span className="font-script text-xl font-bold text-[#C85A32]">
                    Gái xinh 12A2 gửi cô!
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setStage('galaxy')}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C85A32] to-[#D9385A] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:scale-[1.02]"
                >
                  <Sparkles className="h-4 w-4 text-[#E8C57B]" />
                  Mở Ngân Hà Kỷ Niệm 3D
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
