import { Film, X } from 'lucide-react';
import { rootAsset } from '../utils/assetPath';

export default function VideoMemoryModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#070510]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E8C57B]/35 bg-[#12101A] p-4 shadow-2xl sm:p-6 animate-fade-in-up">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[#E8C57B]">
            <Film className="h-5 w-5" />
            <h3 id="video-modal-title" className="font-serif text-lg font-bold text-[#FAF6EE] sm:text-xl">
              Video Kỷ Niệm Cô Phượng & Tập Thể 12A2
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng video kỷ niệm"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF6EE]/10 text-[#FAF6EE] transition hover:bg-[#C85A32]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#FAF6EE]/10 bg-black">
          <video
            src={rootAsset('videos/ky-niem-12a2.mp4')}
            controls
            autoPlay
            playsInline
            className="max-h-[72vh] w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
