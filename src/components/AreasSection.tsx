import { ArrowRight, Globe, MapPin } from 'lucide-react';
import { REGIONS } from '../data/content';
import type { RegionInfo } from '../utils/massage';

interface AreasSectionProps {
  activeRegion: RegionInfo;
  onSelectRegion: (region: RegionInfo) => void;
  onBookForRegion: (region: RegionInfo) => void;
}

export function AreasSection({
  activeRegion,
  onSelectRegion,
  onBookForRegion,
}: AreasSectionProps) {
  return (
    <section id="area-jakarta" className="py-16 lg:py-24 border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#8A6A3E] mb-3">
            Jaringan Subdomain massage.my.id
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19] leading-tight">
            Melayani 5 Wilayah DKI Jakarta Gratis Transportasi
          </h2>
          <p className="mt-3 text-base text-[#515A55] leading-relaxed">
            Pilih wilayah Anda untuk melihat estimasi kedatangan terapis, cakupan
            kecamatan, serta struktur subdomain regional dari domain utama massage.my.id.
          </p>
        </div>

        {/* Interactive 5-Region Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            role="tablist"
            aria-label="Daftar 5 wilayah layanan Jakarta"
            className="lg:col-span-4 border-t border-[#E3DFD7]"
          >
            {REGIONS.map((region) => {
              const isActive = activeRegion.slug === region.slug;
              return (
                <button
                  key={region.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectRegion(region)}
                  className={`w-full text-left py-4 px-4 border-b border-[#E3DFD7] flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1E4635] text-[#FAF9F7]'
                      : 'bg-transparent text-[#171C19] hover:bg-[#F2F0EC]'
                  }`}
                >
                  <div>
                    <p className="font-display text-2xl font-semibold leading-none">
                      {region.name}
                    </p>
                    <p
                      className={`mt-1.5 text-xs ${
                        isActive ? 'text-[#D5E1DA]' : 'text-[#6D7570]'
                      }`}
                    >
                      {region.subdomain}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium tabular-nums shrink-0 ${
                      isActive ? 'text-[#FAF9F7]' : 'text-[#515A55]'
                    }`}
                  >
                    {region.eta}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Region Editorial Detail Panel */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E3DFD7] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E3DFD7]">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6D7570] mb-1">
                  <Globe className="w-3.5 h-3.5 text-[#8A6A3E]" aria-hidden="true" />
                  <span>https://{activeRegion.subdomain}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19]">
                  King Massage {activeRegion.name}
                </h3>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-[#6D7570]">Estimasi Kedatangan</p>
                <p className="font-display text-2xl font-semibold text-[#1E4635] tabular-nums">
                  {activeRegion.eta}
                </p>
              </div>
            </div>

            <p className="mt-6 text-base text-[#515A55] leading-relaxed">
              {activeRegion.highlight}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold text-[#171C19] mb-3">
                  Kecamatan Terjangkau
                </p>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#515A55]">
                  {activeRegion.districts.map((district) => (
                    <li key={district} className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#8A6A3E] shrink-0" aria-hidden="true" />
                      <span>{district}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#171C19] mb-1.5">
                    Kawasan Hotel, Kantor &amp; Hunian Populer
                  </p>
                  <p className="text-sm text-[#515A55] leading-relaxed">
                    {activeRegion.landmarks}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#171C19] mb-1.5">
                    Ringkasan SEO Wilayah
                  </p>
                  <p className="text-xs text-[#6D7570] leading-relaxed">
                    {activeRegion.seoDescription}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3DFD7] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#515A55]">
                Buka 24 Jam
                <span aria-hidden="true" className="mx-2 text-[#C9C4BA]">·</span>
                Gratis Transportasi
                <span aria-hidden="true" className="mx-2 text-[#C9C4BA]">·</span>
                Bebas Pilih Foto
              </p>

              <button
                type="button"
                onClick={() => onBookForRegion(activeRegion)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1E4635] text-[#FAF9F7] hover:bg-[#153326] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Pesan Area {activeRegion.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
