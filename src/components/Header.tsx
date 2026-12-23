import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/massage';

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#terapis', label: 'Pilih Terapis' },
  { href: '#area-jakarta', label: 'Area Jakarta' },
  { href: '#blog', label: 'Artikel Blog' },
];

interface HeaderProps {
  activeRegionName: string;
}

export function Header({ activeRegionName }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const quickWaUrl = buildWhatsAppUrl(
    `Halo King Massage ${activeRegionName}, saya ingin melihat katalog foto terapis bertugas dan pesan pijat panggilan 24 jam (Gratis Transportasi).`
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#beranda"
          className="font-display text-2xl font-semibold tracking-tight text-[#171C19] whitespace-nowrap shrink-0"
        >
          King Massage
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#515A55]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1E4635] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1E4635]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#FAF9F7] bg-[#1E4635] hover:bg-[#153326] transition-colors whitespace-nowrap shrink-0"
          >
            Pesan WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#171C19] border border-[#E3DFD7] bg-white hover:bg-[#F2F0EC] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#E3DFD7] bg-[#FAF9F7] px-5 py-4 space-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-base font-medium text-[#171C19] border-b border-[#E3DFD7]/70 hover:text-[#1E4635]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-3 flex items-center justify-center w-full py-3 text-sm font-medium text-[#FAF9F7] bg-[#1E4635] hover:bg-[#153326]"
          >
            Pesan WhatsApp 0882-9779-9597
          </a>
        </nav>
      )}
    </header>
  );
}
