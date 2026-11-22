import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Cake, Flower2, Heart, Sparkles } from 'lucide-react';
import {
  fetchLetterHearts,
  getLetterSentStatus,
  saveLetterHearts,
} from '../services/databaseService';

const BIRTHDAY_PARAGRAPHS = [
  'Cả một đời tận tụy với những chuyến đò, cô đã dành biết bao tâm huyết, yêu thương và sự kiên nhẫn để dìu dắt từng thế hệ học trò đến bến bờ tri thức. Cô Phượng ơi, đồng hành cùng một tập thể 12A2 đôi khi nghịch ngợm, bướng bỉnh, lắm trò và chẳng ít lần khiến cô phải đau đầu, chắc hẳn cô cũng đã có những lúc mệt mỏi lắm phải không ạ?',
  'Có lẽ chúng em chưa đủ trưởng thành để hiểu hết những vất vả phía sau công việc của cô. Chưa hiểu hết những lo lắng, những lần nhắc nhở, những lời trách mắng tưởng chừng nghiêm khắc nhưng lại chứa đựng biết bao yêu thương. Cảm ơn cô vì đã luôn kiên nhẫn, bao dung và đồng hành cùng chúng em trong những năm tháng thanh xuân đáng nhớ nhất. Dẫu 12A2 không phải là một tập thể hoàn hảo, nhưng thật may mắn vì trên hành trình ấy, chúng em có cô – một người giáo viên chủ nhiệm luôn dành cho học trò sự quan tâm chân thành.',
  'Nhân ngày sinh nhật cô Nguyễn Thị Phượng, Gái Xinh 12A2 xin gửi đến cô những lời chúc tốt đẹp và chân thành nhất. Chúc cô tuổi mới luôn mạnh khỏe, bình an, hạnh phúc, nhan sắc ngày càng thăng hạng, tiền tài rủng rỉnh, niềm vui luôn ngập tràn và mọi điều mong ước đều trở thành hiện thực. Mong cô sẽ luôn giữ được nụ cười rạng rỡ, sự trẻ trung và nhiệt huyết với nghề. Chúc những ngày tháng phía trước của cô không chỉ có phấn trắng, bảng đen và những trang giáo án mà còn có thật nhiều niềm vui, yêu thương và những khoảnh khắc bình yên.',
  'Cô ơi, chúng em không có món quà nào quá đắt tiền, cũng chẳng có điều gì lớn lao để đền đáp những tình cảm cô đã dành cho mình. Chúng em chỉ có một tập thể học trò đôi khi hơi ồn ào, một chút tinh nghịch và thật nhiều tình cảm chân thành muốn gửi đến cô. Mong rằng cô sẽ luôn tự hào vì đã từng có một 12A2 trong hành trình làm nghề của mình.',
  'Chúc mừng sinh nhật cô Phượng! Cảm ơn cô vì đã xuất hiện trong thanh xuân của chúng em. Sau này, dù mỗi người có đi về một phương trời khác nhau, chúng em vẫn mong cô luôn nhớ rằng đã từng có một tập thể 12A2 thương cô, quý cô và biết ơn cô rất nhiều!',
];

const TEACHERS_DAY_PARAGRAPHS = [
  'Có lẽ trong quãng đời học sinh, điều đáng nhớ nhất không chỉ là những bài học trên lớp, những giờ ra chơi hay những kỷ niệm cùng bạn bè, mà còn là sự xuất hiện của những người thầy, người cô đã âm thầm đồng hành và dìu dắt chúng em trưởng thành. Và đối với chúng em, cô chính là một người đặc biệt như thế.',
  'Nhân ngày Nhà giáo Việt Nam 20/11, chúng em muốn dành tặng cô những lời chúc chân thành nhất. Cảm ơn cô vì đã luôn tận tình dạy dỗ, quan tâm và đồng hành cùng tập thể 12A2. Cảm ơn cô vì những lần nhắc nhở, những lời khuyên, cả những lúc nghiêm khắc khi chúng em mắc lỗi.',
  'Ngày 20/11, chúng em chúc cô luôn mạnh khỏe, bình an và gặp thật nhiều may mắn trong cuộc sống. Chúc cô ngày càng xinh đẹp, trẻ trung, rạng rỡ, lúc nào cũng giữ được nụ cười thật tươi trên môi.',
  'Cô là thanh xuân của nghề giáo, là nét đẹp trong lòng học trò và là một phần ký ức không thể thiếu trong những năm tháng tuổi trẻ của 12A2.',
];

export default function SpecialLetterSection() {
  const [activeTab, setActiveTab] = useState('birthday'); // 'birthday' | '20-11'
  const [hearts, setHearts] = useState(122);
  const [sent, setSent] = useState(() => getLetterSentStatus());

  useEffect(() => {
    fetchLetterHearts().then((count) => setHearts(count));
  }, []);

  const handleSendHeart = () => {
    const nextHearts = hearts + 1;
    setHearts(nextHearts);
    setSent(true);
    saveLetterHearts(nextHearts);
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#C85A32', '#E8C57B', '#F28B82', '#1B3B2B'],
    });
  };

  const isBirthday = activeTab === 'birthday';
  const paragraphs = isBirthday ? BIRTHDAY_PARAGRAPHS : TEACHERS_DAY_PARAGRAPHS;

  return (
    <section
      id="thu-12a2"
      className="border-b border-[#1E1D1B]/10 bg-gradient-to-b from-[#FAF6EE] to-[#F3ECE0]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#C85A32]/25 bg-[#FFFDF9] p-7 shadow-lg sm:p-12">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C6933A]/20" />

          <div className="relative z-10">
            {/* Tab Switcher */}
            <div className="mb-7 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('birthday')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isBirthday
                    ? 'bg-[#C85A32] text-[#FAF6EE] shadow-sm'
                    : 'border border-[#1E1D1B]/15 bg-[#FAF6EE] text-[#57524C] hover:text-[#1E1D1B]'
                }`}
              >
                <Cake className="h-3.5 w-3.5" />
                Chúc Mừng Sinh Nhật Cô Phượng
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('20-11')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  !isBirthday
                    ? 'bg-[#1B3B2B] text-[#FAF6EE] shadow-sm'
                    : 'border border-[#1E1D1B]/15 bg-[#FAF6EE] text-[#57524C] hover:text-[#1E1D1B]'
                }`}
              >
                <Flower2 className="h-3.5 w-3.5" />
                Thư Tri Ân 20/11
              </button>
            </div>

            {/* Header */}
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C85A32]/25 bg-[#C85A32]/8 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#C85A32] uppercase">
                {isBirthday ? <Cake className="h-3.5 w-3.5" /> : <Flower2 className="h-3.5 w-3.5" />}
                {isBirthday ? 'Sinh Nhật Cô Nguyễn Thị Phượng • 12A2' : 'Thư Tri Ân Đặc Biệt • 12A2'}
              </span>

              <h2 className="mt-4 font-serif text-2xl font-bold tracking-tight text-[#1E1D1B] sm:text-4xl">
                {isBirthday
                  ? 'Chúc Mừng Sinh Nhật Cô Nguyễn Thị Phượng — Người Cô Đặc Biệt Của 12A2'
                  : 'Gửi Cô Giáo Chủ Nhiệm — Người Đặc Biệt Của 12A2'}
              </h2>
              <p className="mt-2 font-script text-2xl font-bold text-[#C85A32]">
                {isBirthday
                  ? 'Từ Gái Xinh 12A2 với tất cả yêu thương!'
                  : 'Thương gửi cô – Gái xinh 12A2!'}
              </p>
            </div>

            <div className="mx-auto my-7 h-px w-28 bg-[#C6933A]/50" />

            {/* Featured Photos */}
            <div className="mb-8 grid gap-5 sm:grid-cols-12 sm:items-center">
              <div className="overflow-hidden rounded-2xl border border-[#C6933A]/30 bg-[#FAF6EE] p-2 shadow-sm sm:col-span-7">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={
                      isBirthday
                        ? './images/co-phuong-sinh-nhat.jpg'
                        : './images/co-giao-12a2.jpg'
                    }
                    alt="Cô Nguyễn Thị Phượng — Giáo viên chủ nhiệm 12A2"
                    className="h-72 w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03] sm:h-80"
                  />
                </div>
                <p className="mt-2.5 text-center font-serif text-sm italic text-[#1B3B2B]">
                  Cô Nguyễn Thị Phượng — Người cô đặc biệt của tập thể 12A2
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#1B3B2B]/20 bg-[#FAF6EE] p-2 shadow-sm sm:col-span-5">
                <div className="overflow-hidden rounded-xl bg-[#0D1B2A]">
                  <img
                    src="./images/logo-12a2.jpg"
                    alt="Biểu trưng tập thể lớp 12A2 — Thanh xuân có nhau là đủ"
                    className="h-72 w-full object-contain transition-transform duration-500 hover:scale-[1.03] sm:h-80"
                  />
                </div>
                <p className="mt-2.5 text-center font-serif text-sm italic text-[#C85A32]">
                  “12A2 — Thanh xuân có nhau là đủ!”
                </p>
              </div>
            </div>

            {/* Letter Body */}
            <div className="space-y-4 text-base leading-relaxed text-[#383430] sm:text-[17px]">
              {paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === paragraphs.length - 1
                      ? 'rounded-2xl border-l-4 border-[#C85A32] bg-[#FAF6EE] px-5 py-4 font-serif text-lg italic text-[#1B3B2B]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Signature & Interactive Heart */}
            <div className="mt-9 flex flex-col items-center justify-between gap-6 border-t border-[#1E1D1B]/10 pt-7 sm:flex-row">
              <div className="text-center sm:text-left">
                <span className="block text-xs font-medium tracking-wider text-[#66615B] uppercase">
                  {isBirthday
                    ? 'Thương chúc cô một đời bình an, vạn điều như ý!'
                    : 'Thương chúc cô thật nhiều hạnh phúc!'}
                </span>
                <span className="mt-1 block font-script text-3xl font-bold text-[#1B3B2B]">
                  Gái Xinh 12A2 gửi cô Phượng
                </span>
              </div>

              <button
                type="button"
                onClick={handleSendHeart}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C85A32] px-6 py-3 text-sm font-semibold text-[#FAF6EE] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#B34D28] hover:shadow-lg"
              >
                <Heart className={`h-4 w-4 ${sent ? 'fill-[#FAF6EE]' : ''}`} />
                <span>{sent ? 'Đã gửi yêu thương đến Cô!' : 'Thả tim tặng Cô'}</span>
                <span className="rounded-full bg-[#FAF6EE]/20 px-2 py-0.5 text-xs">
                  {hearts}
                </span>
                <Sparkles className="h-3.5 w-3.5 text-[#E8C57B]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
