import { REGIONS } from '../data/content';
import {
  AUTHOR_NAME,
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  type RegionInfo,
} from '../utils/massage';

interface FooterProps {
  onSelectRegion: (region: RegionInfo) => void;
}

export function Footer({ onSelectRegion }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    'Halo King Massage Jakarta Pusat, saya menghubungi dari website massage.my.id.'
  );

  return (
    <footer className="bg-[#171C19] text-[#E5E3DD]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2C332F]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#beranda"
              className="font-display text-3xl font-semibold text-[#FAF9F7] tracking-tight"
            >
              King Massage
            </a>
            <p className="text-sm text-[#B7BEB9] leading-relaxed max-w-sm">
              Subdomain resmi blog dan informasi layanan pijat panggilan 24 jam di bawah
              jaringan domain utama massage.my.id. Gratis transportasi dan bebas pilih
              foto terapis untuk 5 wilayah Jakarta.
            </p>
            <p className="text-sm text-[#E5E3DD]">
              WhatsApp 24 Jam:{' '}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#FAF9F7] underline underline-offset-4 decoration-[#8A6A3E] hover:text-[#D5E1DA] tabular-nums"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#FAF9F7] mb-3">
              Navigasi Halaman
            </p>
            <ul className="space-y-2.5 text-sm text-[#B7BEB9]">
              <li>
                <a href="#layanan" className="hover:text-[#FAF9F7] transition-colors">
                  Layanan &amp; Tarif
                </a>
              </li>
              <li>
                <a href="#terapis" className="hover:text-[#FAF9F7] transition-colors">
                  Bebas Pilih Foto
                </a>
              </li>
              <li>
                <a href="#area-jakarta" className="hover:text-[#FAF9F7] transition-colors">
                  Area 5 Wilayah Jakarta
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-[#FAF9F7] transition-colors">
                  Artikel &amp; Berita Blog
                </a>
              </li>
              <li>
                <a href="#pesan" className="hover:text-[#FAF9F7] transition-colors">
                  Formulir Pemesanan
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#FAF9F7] mb-3">
              Jaringan Subdomain massage.my.id
            </p>
            <ul className="space-y-2.5 text-sm text-[#B7BEB9]">
              {REGIONS.map((region) => (
                <li key={region.slug}>
                  <a
                    href="#area-jakarta"
                    onClick={() => onSelectRegion(region)}
                    className="hover:text-[#FAF9F7] transition-colors inline-flex items-baseline gap-2"
                  >
                    <span>{region.name}</span>
                    <span aria-hidden="true" className="text-[#59615D]">·</span>
                    <span className="text-xs text-[#919994]">{region.subdomain}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9AA29D]">
          <p>
            &copy; 2026 King Massage Jakarta · Bagian dari jaringan massage.my.id
          </p>
          <p>
            Penulis Blog: <span className="text-[#E5E3DD] font-medium">{AUTHOR_NAME}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
