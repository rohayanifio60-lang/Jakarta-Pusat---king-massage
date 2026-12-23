import { useEffect, useRef, useState } from 'react';
import { Check, Eye, MessageCircle, X } from 'lucide-react';
import { REGIONS, THERAPISTS } from '../data/content';
import {
  buildWhatsAppUrl,
  filterTherapists,
  getRegionDisplayName,
  type RegionSlug,
  type TherapistItem,
} from '../utils/massage';
import { SafeImage } from './SafeImage';

interface TherapistsSectionProps {
  selectedTherapistName: string;
  onSelectTherapist: (therapist: TherapistItem) => void;
  activeRegionSlug: RegionSlug;
}

export function TherapistsSection({
  selectedTherapistName,
  onSelectTherapist,
  activeRegionSlug,
}: TherapistsSectionProps) {
  const [regionFilter, setRegionFilter] = useState<RegionSlug | 'semua'>('semua');
  const [previewTherapist, setPreviewTherapist] = useState<TherapistItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (previewTherapist && !dialog.open) {
      dialog.showModal();
    } else if (!previewTherapist && dialog.open) {
      dialog.close();
    }
  }, [previewTherapist]);

  const filtered = filterTherapists(THERAPISTS, regionFilter);
  const catalogRegionLabel =
    regionFilter === 'semua'
      ? getRegionDisplayName(activeRegionSlug)
      : getRegionDisplayName(regionFilter);
  const catalogWaUrl = buildWhatsAppUrl(
    `Halo King Massage ${catalogRegionLabel}, boleh kirimkan katalog lengkap foto terapis yang sedang bertugas hari ini? (Bebas Pilih Foto)`
  );

  return (
    <section id="terapis" className="py-16 lg:py-24 bg-[#F2F0EC] border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#8A6A3E] mb-3">
              Bebas Pilih Foto Terapis
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19] leading-tight">
              Profil Terapis Berpengalaman &amp; Terverifikasi
            </h2>
            <p className="mt-3 text-base text-[#515A55] leading-relaxed">
              Pilih langsung terapis pilihan Anda di bawah ini, atau minta katalog foto
              terbaru terapis yang sedang bertugas di area terdekat melalui WhatsApp.
            </p>
          </div>

          {/* Interactive Region Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter terapis berdasarkan wilayah Jakarta"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 bg-[#E7E4DC] border border-[#DBD6CB] shrink-0 w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={regionFilter === 'semua'}
              onClick={() => setRegionFilter('semua')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                regionFilter === 'semua'
                  ? 'bg-[#FAF9F7] text-[#171C19] shadow-xs'
                  : 'text-[#515A55] hover:text-[#171C19]'
              }`}
            >
              Semua Area
            </button>
            {REGIONS.map((region) => (
              <button
                key={region.slug}
                type="button"
                role="tab"
                aria-selected={regionFilter === region.slug}
                onClick={() => setRegionFilter(region.slug)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regionFilter === region.slug
                    ? 'bg-[#FAF9F7] text-[#171C19] shadow-xs'
                    : 'text-[#515A55] hover:text-[#171C19]'
                }`}
              >
                {region.name.replace('Jakarta ', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Therapist Grid + Live WhatsApp Catalog Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filtered.map((therapist) => {
            const isSelected = selectedTherapistName === therapist.name;
            return (
              <article
                key={therapist.id}
                className="flex flex-col bg-[#FAF9F7] border border-[#E3DFD7] overflow-hidden"
              >
                <div className="relative aspect-[3/4] bg-[#E5E2DA] overflow-hidden group">
                  <SafeImage
                    src={therapist.photo}
                    alt={therapist.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={`Foto ${therapist.name}`}
                  />
                  <button
                    type="button"
                    onClick={() => setPreviewTherapist(therapist)}
                    aria-label={`Perbesar foto ${therapist.name}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#171C19]/80 text-[#FAF9F7] hover:bg-[#1E4635] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Lihat Foto</span>
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#6D7570] mb-1">
                      Pengalaman {therapist.experienceYears} tahun
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>Siap 24 Jam</span>
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#171C19] leading-snug">
                      {therapist.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1E4635]">
                      {therapist.specialty}
                    </p>
                    <p className="mt-2.5 text-xs text-[#515A55] leading-relaxed">
                      {therapist.bio}
                    </p>
                    <p className="mt-3 text-xs text-[#6D7570]">
                      Area: {therapist.regions.map(getRegionDisplayName).join(', ')}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTherapist(therapist)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#1E4635] text-[#FAF9F7]'
                        : 'border border-[#171C19] text-[#171C19] hover:bg-[#1E4635] hover:border-[#1E4635] hover:text-[#FAF9F7]'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4" aria-hidden="true" />}
                    <span>{isSelected ? 'Terapis Dipilih' : 'Pilih Terapis Ini'}</span>
                  </button>
                </div>
              </article>
            );
          })}

          {/* Honest Full Catalog Card for WhatsApp Photo Request */}
          <article className="flex flex-col justify-between bg-[#1E4635] text-[#FAF9F7] p-6 border border-[#1E4635]">
            <div className="space-y-4">
              <p className="text-xs text-[#D5E1DA]">
                Katalog Langsung WhatsApp
              </p>
              <h3 className="font-display text-3xl font-semibold leading-tight">
                Minta Foto Terapis Terbaru Bertugas
              </h3>
              <p className="text-sm text-[#E2EBE5] leading-relaxed">
                Untuk menjaga privasi seluruh tim kami, daftar lengkap foto terapis yang
                siaga pada jam pemesanan Anda dikirimkan langsung melalui WhatsApp resmi.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#FAF9F7]/20 space-y-3">
              <p className="text-xs text-[#D5E1DA]">
                Area aktif: {catalogRegionLabel}
              </p>
              <a
                href={catalogWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium bg-[#FAF9F7] text-[#1E4635] hover:bg-[#EAE7E0] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Minta Katalog Foto</span>
              </a>
            </div>
          </article>
        </div>
      </div>

      {/* Photo Preview Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={() => setPreviewTherapist(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setPreviewTherapist(null);
        }}
        className="w-full max-w-2xl p-0 bg-[#FAF9F7] text-[#171C19] border border-[#E3DFD7] shadow-2xl mx-auto my-auto"
      >
        {previewTherapist && (
          <div className="grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-6 bg-[#E5E2DA] aspect-[3/4] sm:aspect-auto">
              <SafeImage
                src={previewTherapist.photo}
                alt={previewTherapist.alt}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="sm:col-span-6 p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs text-[#6D7570]">
                      Pengalaman {previewTherapist.experienceYears} tahun
                    </p>
                    <h3 className="font-display text-3xl font-semibold text-[#171C19]">
                      {previewTherapist.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewTherapist(null)}
                    aria-label="Tutup pratinjau foto"
                    className="p-2 text-[#515A55] hover:text-[#171C19] border border-[#E3DFD7] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-sm font-medium text-[#1E4635] mb-3">
                  {previewTherapist.specialty}
                </p>
                <p className="text-sm text-[#515A55] leading-relaxed mb-4">
                  {previewTherapist.bio}
                </p>
                <p className="text-xs text-[#6D7570]">
                  Jadwal: {previewTherapist.schedule}
                </p>
                <p className="text-xs text-[#6D7570] mt-1">
                  Jangkauan: {previewTherapist.regions.map(getRegionDisplayName).join(', ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectTherapist(previewTherapist);
                  setPreviewTherapist(null);
                }}
                className="w-full py-3 px-4 text-sm font-medium bg-[#1E4635] text-[#FAF9F7] hover:bg-[#153326] transition-colors cursor-pointer"
              >
                Pilih {previewTherapist.name} untuk Pemesanan
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
