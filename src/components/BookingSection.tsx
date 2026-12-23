import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle, RotateCcw } from 'lucide-react';
import { REGIONS, SERVICES, THERAPISTS } from '../data/content';
import {
  buildWhatsAppUrl,
  formatBookingMessage,
  formatRupiah,
  validateBookingForm,
  WHATSAPP_DISPLAY,
  type BookingFormState,
  type BookingValidationErrors,
  type RegionSlug,
} from '../utils/massage';

interface BookingSectionProps {
  regionSlug: RegionSlug;
  serviceName: string;
  therapistName: string;
  onRegionChange: (slug: RegionSlug) => void;
  onServiceChange: (name: string) => void;
  onTherapistChange: (name: string) => void;
}

export function BookingSection({
  regionSlug,
  serviceName,
  therapistName,
  onRegionChange,
  onServiceChange,
  onTherapistChange,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedMessage, setConfirmedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync errors cleanly when selected service/region changes
  useEffect(() => {
    if (serviceName && errors.serviceName) {
      setErrors((prev) => ({ ...prev, serviceName: undefined }));
    }
  }, [serviceName, errors.serviceName]);

  const currentFormState: BookingFormState = {
    customerName,
    whatsapp,
    regionSlug,
    serviceName,
    therapistName,
    address,
    preferredTime,
    notes,
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(currentFormState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setConfirmedMessage(null);
      return;
    }

    setErrors({});
    setConfirmedMessage(formatBookingMessage(currentFormState));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!confirmedMessage) return;
    try {
      await navigator.clipboard.writeText(confirmedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetConfirmation = () => {
    setConfirmedMessage(null);
    setCopied(false);
  };

  const waUrl = confirmedMessage ? buildWhatsAppUrl(confirmedMessage) : '';

  return (
    <section id="pesan" className="py-16 lg:py-24 border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Assurance */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#8A6A3E] mb-3">
                Formulir Pemesanan Cepat 24 Jam
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19] leading-tight">
                Jadwalkan Pijat Panggilan ke Lokasi Anda
              </h2>
              <p className="mt-4 text-base text-[#515A55] leading-relaxed">
                Lengkapi detail singkat di samping agar pesan reservasi WhatsApp Anda
                otomatis tersusun rapi lengkap dengan permintaan gratis transportasi dan
                pilihan foto terapis.
              </p>
            </div>

            <div className="border-t border-[#E3DFD7] pt-6 space-y-4 text-sm text-[#515A55]">
              <div>
                <p className="font-semibold text-[#171C19]">WhatsApp Resmi 24 Jam</p>
                <p className="mt-0.5 tabular-nums text-base font-medium text-[#1E4635]">
                  {WHATSAPP_DISPLAY}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#171C19]">Gratis Biaya Transportasi</p>
                <p className="mt-0.5">
                  Berlaku untuk seluruh 5 wilayah Jakarta: Pusat, Selatan, Timur, Barat, dan Utara.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#171C19]">Privasi &amp; Pembayaran Aman</p>
                <p className="mt-0.5">
                  Data pemesanan Anda tidak disimpan di situs ini dan dikirim langsung ke admin resmi WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form or Confirmation Panel */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3DFD7] p-6 sm:p-8">
            {confirmedMessage ? (
              <div className="space-y-6" data-testid="booking-confirmation">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-[#E9EFEA] text-[#1E4635] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#171C19]">
                      Pesan Pemesanan Siap Dikirim
                    </h3>
                    <p className="text-sm text-[#515A55] mt-1">
                      Klik tombol di bawah untuk melanjutkan konfirmasi ke WhatsApp resmi{' '}
                      <span className="tabular-nums font-medium">{WHATSAPP_DISPLAY}</span>.
                    </p>
                  </div>
                </div>

                <pre className="p-4 bg-[#F2F0EC] border border-[#E3DFD7] text-sm text-[#171C19] whitespace-pre-wrap font-sans leading-relaxed">
                  {confirmedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#1E4635] text-[#FAF9F7] hover:bg-[#153326] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Kirim via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-[#C9C4BA] text-[#171C19] hover:border-[#1E4635] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1E4635]" aria-hidden="true" />
                        <span>Pesan Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Salin Teks</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetConfirmation}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#515A55] hover:text-[#171C19] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Ubah Detail</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-xs font-semibold text-[#171C19] mb-1.5"
                    >
                      Nama Lengkap / Panggilan *
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.customerName) {
                          setErrors((prev) => ({ ...prev, customerName: undefined }));
                        }
                      }}
                      placeholder="Contoh: Budi Santoso"
                      aria-invalid={Boolean(errors.customerName)}
                      aria-describedby={errors.customerName ? 'err-customer-name' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] placeholder:text-[#6D7570] focus:border-[#1E4635]"
                    />
                    {errors.customerName && (
                      <p id="err-customer-name" className="mt-1 text-xs text-[#9E2A2B]">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="customer-wa"
                      className="block text-xs font-semibold text-[#171C19] mb-1.5"
                    >
                      Nomor WhatsApp Aktif *
                    </label>
                    <input
                      id="customer-wa"
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        if (errors.whatsapp) {
                          setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                        }
                      }}
                      placeholder="Contoh: 081234567890"
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={errors.whatsapp ? 'err-customer-wa' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] placeholder:text-[#6D7570] focus:border-[#1E4635] tabular-nums"
                    />
                    {errors.whatsapp && (
                      <p id="err-customer-wa" className="mt-1 text-xs text-[#9E2A2B]">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-region"
                      className="block text-xs font-semibold text-[#171C19] mb-1.5"
                    >
                      Wilayah Jakarta *
                    </label>
                    <select
                      id="booking-region"
                      value={regionSlug}
                      onChange={(e) => onRegionChange(e.target.value as RegionSlug)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] focus:border-[#1E4635]"
                    >
                      {REGIONS.map((region) => (
                        <option key={region.slug} value={region.slug}>
                          {region.name} ({region.eta})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-therapist"
                      className="block text-xs font-semibold text-[#171C19] mb-1.5"
                    >
                      Pilihan Terapis (Bebas Pilih Foto)
                    </label>
                    <select
                      id="booking-therapist"
                      value={therapistName}
                      onChange={(e) => onTherapistChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] focus:border-[#1E4635]"
                    >
                      <option value="">Kirim Katalog Foto via WhatsApp</option>
                      {THERAPISTS.map((therapist) => (
                        <option key={therapist.id} value={therapist.name}>
                          {therapist.name} — {therapist.specialty}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold text-[#171C19] mb-1.5"
                  >
                    Paket Layanan Pijat *
                  </label>
                  <select
                    id="booking-service"
                    value={serviceName}
                    onChange={(e) => onServiceChange(e.target.value)}
                    aria-invalid={Boolean(errors.serviceName)}
                    aria-describedby={errors.serviceName ? 'err-booking-service' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] focus:border-[#1E4635]"
                  >
                    <option value="">Pilih paket layanan...</option>
                    {SERVICES.map((pkg) => {
                      const val = `${pkg.name} (${pkg.duration})`;
                      return (
                        <option key={pkg.id} value={val}>
                          {pkg.name} · {pkg.duration} · {formatRupiah(pkg.price)}
                        </option>
                      );
                    })}
                  </select>
                  {errors.serviceName && (
                    <p id="err-booking-service" className="mt-1 text-xs text-[#9E2A2B]">
                      {errors.serviceName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-xs font-semibold text-[#171C19] mb-1.5"
                    >
                      Nama Hotel / Apartemen / Alamat *
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) {
                          setErrors((prev) => ({ ...prev, address: undefined }));
                        }
                      }}
                      placeholder="Contoh: Menteng Residence / No. Kamar"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'err-booking-address' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] placeholder:text-[#6D7570] focus:border-[#1E4635]"
                    />
                    {errors.address && (
                      <p id="err-booking-address" className="mt-1 text-xs text-[#9E2A2B]">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold text-[#171C19] mb-1.5"
                    >
                      Jadwal Kunjungan (24 Jam)
                    </label>
                    <input
                      id="booking-time"
                      type="text"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      placeholder="Contoh: Secepatnya / Malam pukul 21.00"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] placeholder:text-[#6D7570] focus:border-[#1E4635]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#171C19] mb-1.5"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Tekanan pijat sedang, fokus area bahu dan punggung bawah."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] placeholder:text-[#6D7570] focus:border-[#1E4635] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6D7570]">
                    Sudah termasuk gratis transportasi seluruh area Jakarta.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#1E4635] text-[#FAF9F7] hover:bg-[#153326] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Siapkan Pesan WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
