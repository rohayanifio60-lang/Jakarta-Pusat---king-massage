import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_IMAGE } from '../data/content';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY, type RegionInfo } from '../utils/massage';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  activeRegion: RegionInfo;
}

export function HeroSection({ activeRegion }: HeroSectionProps) {
  const waUrl = buildWhatsAppUrl(
    `Halo King Massage ${activeRegion.name}, saya ingin pesan pijat panggilan 24 jam (Gratis Transportasi) dan melihat foto terapis bertugas.`
  );

  return (
    <section id="beranda" className="border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#515A55] mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{activeRegion.subdomain}</span>
                <span aria-hidden="true" className="text-[#8A6A3E]">·</span>
                <span>Layanan Pijat Panggilan 24 Jam</span>
              </p>

              <h1
                className="font-display font-semibold text-[#171C19] tracking-[-0.02em] leading-[1.08] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 3.85vw, 3.45rem)' }}
              >
                King Massage {activeRegion.name.replace(' ', '\u00A0')}, Tenang &amp; Profesional di Lokasi Anda
              </h1>

              <p className="text-base sm:text-lg text-[#515A55] leading-relaxed max-w-xl mb-8">
                Hadir untuk rumah, apartemen, dan hotel di seluruh 5 wilayah DKI Jakarta.
                Buka 24 jam penuh dengan gratis biaya transportasi serta kebebasan memilih
                foto terapis sebelum jadwal dikonfirmasi.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#FAF9F7] bg-[#1E4635] hover:bg-[#153326] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Pesan via WhatsApp</span>
                </a>

                <a
                  href="#blog"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#171C19] border border-[#C9C4BA] hover:border-[#1E4635] hover:text-[#1E4635] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Baca Artikel Blog</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <p className="text-sm text-[#515A55] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>
                  Reservasi resmi WhatsApp:{' '}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#171C19] underline underline-offset-4 decoration-[#8A6A3E] hover:text-[#1E4635] tabular-nums whitespace-nowrap"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-[#C9C4BA]">·</span>
                <span className="whitespace-nowrap">Penulis Blog: Doni Manason</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] bg-[#ECE9E2] overflow-hidden">
              <SafeImage
                src={HERO_IMAGE}
                alt="Ruang perawatan King Massage Jakarta Pusat bernuansa kayu jati dan pencahayaan hangat"
                loading="eager"
                className="w-full h-full lg:h-full object-cover object-center"
                fallbackLabel="Suite Perawatan King Massage Jakarta Pusat"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111714]/75 via-[#111714]/35 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#FAF9F7]">
                <div>
                  <p className="text-xs text-[#E3DFD7]">Estimasi Tiba {activeRegion.name}</p>
                  <p className="font-display text-2xl font-medium tracking-tight tabular-nums">
                    {activeRegion.eta}
                  </p>
                </div>
                <p className="text-xs text-[#FAF9F7]/90 text-right">
                  Gratis Transportasi
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Commitment Strip */}
        <div className="mt-12 pt-8 border-t border-[#E3DFD7] grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-3xl font-semibold text-[#171C19] tabular-nums">
              24 Jam
            </p>
            <p className="mt-1 text-sm text-[#515A55]">
              Buka setiap hari termasuk akhir pekan dan libur nasional
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-[#171C19] tabular-nums">
              Rp 0
            </p>
            <p className="mt-1 text-sm text-[#515A55]">
              Gratis transportasi untuk zona Jakarta yang dijangkau
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-[#171C19]">
              Bebas Pilih
            </p>
            <p className="mt-1 text-sm text-[#515A55]">
              Tersedia katalog foto terapis bertugas sebelum konfirmasi
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-[#171C19] tabular-nums">
              5 Wilayah
            </p>
            <p className="mt-1 text-sm text-[#515A55]">
              Jakarta Pusat, Selatan, Timur, Barat, dan Utara
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
