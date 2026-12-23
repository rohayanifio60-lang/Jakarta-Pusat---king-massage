import { ArrowRight } from 'lucide-react';
import { SERVICE_IMAGE, SERVICES, type ServicePackage } from '../data/content';
import { formatRupiah } from '../utils/massage';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  selectedServiceName: string;
  onSelectService: (pkg: ServicePackage) => void;
}

export function ServicesSection({
  selectedServiceName,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="layanan" className="py-16 lg:py-24 border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Lead + Still Life Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#8A6A3E] mb-3">
                Daftar Paket &amp; Tarif Transparan
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19] leading-tight">
                Layanan Pijat Panggilan Tanpa Biaya Tersembunyi
              </h2>
              <p className="mt-4 text-base text-[#515A55] leading-relaxed">
                Seluruh paket di bawah ini sudah mencakup perlengkapan handuk bersih,
                minyak pijat pilihan, serta gratis transportasi untuk wilayah Jakarta.
              </p>
            </div>

            <div className="aspect-[4/3] bg-[#ECE9E2] overflow-hidden">
              <SafeImage
                src={SERVICE_IMAGE}
                alt="Persiapan pijat tradisional Indonesia dengan batu hangat, minyak aromatherapy, dan handuk putih bersih"
                className="w-full h-full object-cover"
                fallbackLabel="Perlengkapan Pijat Tradisional & Aromatherapy"
              />
            </div>

            <p className="text-xs text-[#6D7570] leading-relaxed">
              Catatan: Harga berlaku untuk 1 sesi standar. Pembayaran dilakukan secara aman
              setelah terapis tiba atau sesi selesai.
            </p>
          </div>

          {/* Right Editorial Numbered Service List */}
          <div className="lg:col-span-7 divide-y divide-[#E3DFD7] border-t border-b border-[#E3DFD7]">
            {SERVICES.map((pkg) => {
              const labelValue = `${pkg.name} (${pkg.duration})`;
              const isSelected = selectedServiceName === labelValue;
              return (
                <article
                  key={pkg.id}
                  className={`py-7 sm:py-8 transition-colors ${
                    isSelected ? 'bg-[#E9EFEA]/55 px-4 sm:px-6 -mx-4 sm:-mx-6' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#171C19]">
                      <span className="text-[#8A6A3E] mr-2 font-sans text-sm font-semibold tabular-nums">
                        {pkg.number}{' '}
                      </span>
                      {pkg.name}
                    </h3>
                    <div className="flex items-baseline gap-2 shrink-0 tabular-nums">
                      <span className="text-sm text-[#515A55]">{pkg.duration}</span>
                      <span aria-hidden="true" className="text-[#C9C4BA]">·</span>
                      <span className="text-lg font-semibold text-[#1E4635]">
                        {formatRupiah(pkg.price)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#515A55] leading-relaxed max-w-2xl mb-4">
                    {pkg.summary}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    <ul className="space-y-1 text-xs sm:text-sm text-[#515A55]">
                      {pkg.highlights.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onSelectService(pkg)}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E4635] text-[#FAF9F7]'
                          : 'border border-[#171C19] text-[#171C19] hover:bg-[#1E4635] hover:border-[#1E4635] hover:text-[#FAF9F7]'
                      }`}
                    >
                      <span>{isSelected ? 'Paket Dipilih' : 'Pilih Paket'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
