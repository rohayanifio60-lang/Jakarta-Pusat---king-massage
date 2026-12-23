import { useEffect, useRef } from 'react';
import { ArrowLeft, MessageCircle, X } from 'lucide-react';
import { ARTICLES } from '../data/content';
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  type ArticleItem,
} from '../utils/massage';
import { SafeImage } from './SafeImage';

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
  onOpenArticle: (article: ArticleItem) => void;
}

export function ArticleModal({
  article,
  onClose,
  onOpenArticle,
}: ArticleModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (article && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (!article && dialog.open) {
      dialog.close();
    }
  }, [article]);

  if (!article) return null;

  const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);
  const waUrl = buildWhatsAppUrl(
    `Halo King Massage Jakarta, saya membaca artikel "${article.title}" di massage.my.id dan ingin pesan layanan pijat panggilan 24 jam (Gratis Transportasi).`
  );

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="w-full max-w-3xl max-h-[90vh] overflow-y-auto p-0 bg-[#FAF9F7] text-[#171C19] border border-[#E3DFD7] shadow-2xl mx-auto my-auto"
    >
      {/* Top Reader Controls */}
      <div className="sticky top-0 z-10 bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E3DFD7] px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#515A55] hover:text-[#171C19] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Daftar Artikel</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup artikel"
          className="p-2 text-[#515A55] hover:text-[#171C19] border border-[#E3DFD7] cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Article Body */}
      <article className="px-5 sm:px-8 py-8 sm:py-10">
        <p className="text-xs text-[#6D7570] mb-3">
          {article.category}
          <span aria-hidden="true" className="mx-1.5">·</span>
          <time dateTime={article.isoDate}>{article.dateLabel}</time>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span>{article.readMinutes} menit baca</span>
        </p>

        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19] leading-tight mb-4">
          {article.title}
        </h2>

        <p className="text-base sm:text-lg text-[#515A55] leading-relaxed mb-6">
          {article.excerpt}
        </p>

        <p className="text-sm text-[#171C19] pb-6 border-b border-[#E3DFD7] mb-8">
          Penulis Blog: <span className="font-semibold">{article.author}</span>
          <span aria-hidden="true" className="mx-2 text-[#C9C4BA]">·</span>
          <span className="text-[#515A55]">King Massage Jakarta — massage.my.id</span>
        </p>

        {article.coverImage && (
          <div className="aspect-[16/10] bg-[#ECE9E2] overflow-hidden mb-8">
            <SafeImage
              src={article.coverImage}
              alt={article.coverAlt || article.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Table of Contents */}
        {article.sections.length > 1 && (
          <nav
            aria-label="Daftar isi artikel"
            className="bg-[#F2F0EC] border border-[#E3DFD7] p-5 mb-8"
          >
            <p className="text-xs font-semibold text-[#171C19] mb-2">
              Daftar Isi
            </p>
            <ol className="space-y-1.5 text-sm text-[#515A55] list-decimal list-inside">
              {article.sections.map((section) => (
                <li key={section.id}>{section.heading}</li>
              ))}
            </ol>
          </nav>
        )}

        {/* Multi-Section Content */}
        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#171C19] mb-3">
                {section.heading}
              </h3>
              <div className="space-y-4 text-base text-[#363E3A] leading-[1.75]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2 text-base text-[#363E3A] leading-relaxed">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="pl-4 border-b border-[#E3DFD7]/60 pb-2">
                      — {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Author Bio */}
        <div className="mt-10 pt-8 border-t border-[#E3DFD7]">
          <p className="text-xs text-[#8A6A3E] mb-1">Tentang Penulis</p>
          <p className="font-display text-2xl font-semibold text-[#171C19]">
            {article.author}
          </p>
          <p className="mt-2 text-sm text-[#515A55] leading-relaxed">
            Penulis dan pengelola konten Blog King Massage pada jaringan subdomain
            massage.my.id. Berfokus menyajikan panduan relaksasi, berita layanan 24 jam,
            dan informasi area Jakarta Pusat, Selatan, Timur, Barat, serta Utara.
          </p>
        </div>

        {/* Direct Conversion Banner */}
        <div className="mt-8 bg-[#1E4635] text-[#FAF9F7] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-semibold leading-snug">
              Siap Memesan Pijat Panggilan 24 Jam?
            </p>
            <p className="text-sm text-[#D5E1DA] mt-1">
              Gratis transportasi &amp; bebas pilih foto via WhatsApp {WHATSAPP_DISPLAY}
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#FAF9F7] text-[#1E4635] hover:bg-[#EAE7E0] transition-colors shrink-0 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Pesan Sekarang</span>
          </a>
        </div>

        {/* Related Articles */}
        <div className="mt-10 pt-8 border-t border-[#E3DFD7]">
          <p className="text-xs font-semibold text-[#171C19] mb-4">
            Baca Artikel Lainnya
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onOpenArticle(item);
                  if (dialogRef.current) dialogRef.current.scrollTop = 0;
                }}
                className="text-left p-4 bg-[#F2F0EC] border border-[#E3DFD7] hover:border-[#1E4635] transition-colors cursor-pointer"
              >
                <p className="text-xs text-[#6D7570] mb-1">
                  {item.category} · {item.readMinutes} menit baca
                </p>
                <p className="font-display text-xl font-semibold text-[#171C19] leading-snug">
                  {item.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </article>
    </dialog>
  );
}
