export type RegionSlug =
  | 'jakarta-pusat'
  | 'jakarta-selatan'
  | 'jakarta-timur'
  | 'jakarta-barat'
  | 'jakarta-utara';

export type ArticleCategory =
  | 'Semua'
  | 'Jakarta Pusat'
  | 'Tips Pijat'
  | 'Berita Layanan'
  | 'Panduan Area';

export interface RegionInfo {
  slug: RegionSlug;
  name: string;
  subdomain: string;
  eta: string;
  highlight: string;
  districts: string[];
  landmarks: string;
  seoDescription: string;
}

export interface TherapistItem {
  id: string;
  name: string;
  experienceYears: number;
  specialty: string;
  regions: RegionSlug[];
  schedule: string;
  photo: string;
  alt: string;
  bio: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ArticleCategory, 'Semua'>;
  regionSlug: RegionSlug | 'semua';
  dateLabel: string;
  isoDate: string;
  readMinutes: number;
  author: string;
  excerpt: string;
  keywords: string[];
  coverImage?: string;
  coverAlt?: string;
  featured?: boolean;
  sections: ArticleSection[];
}

export interface BookingFormState {
  customerName: string;
  whatsapp: string;
  regionSlug: RegionSlug;
  serviceName: string;
  therapistName: string;
  address: string;
  preferredTime: string;
  notes: string;
}

export interface BookingValidationErrors {
  customerName?: string;
  whatsapp?: string;
  address?: string;
  serviceName?: string;
}

export const WHATSAPP_INTL = '6288297799597';
export const WHATSAPP_DISPLAY = '0882-9779-9597';
export const AUTHOR_NAME = 'Doni Manason';

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rp ${safeAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

export function validateBookingForm(form: BookingFormState): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!form.customerName.trim() || form.customerName.trim().length < 2) {
    errors.customerName = 'Mohon isi nama lengkap atau panggilan Anda (minimal 2 karakter).';
  }

  const normalizedPhone = normalizeIndonesianPhone(form.whatsapp);
  if (!normalizedPhone || normalizedPhone.length < 10 || normalizedPhone.length > 15) {
    errors.whatsapp = 'Masukkan nomor WhatsApp aktif yang valid (contoh: 088297799597).';
  }

  if (!form.serviceName.trim()) {
    errors.serviceName = 'Pilih paket layanan pijat terlebih dahulu.';
  }

  if (!form.address.trim() || form.address.trim().length < 8) {
    errors.address = 'Mohon tuliskan nama hotel, apartemen, atau alamat lengkap di Jakarta.';
  }

  return errors;
}

export function getRegionDisplayName(slug: RegionSlug): string {
  const map: Record<RegionSlug, string> = {
    'jakarta-pusat': 'Jakarta Pusat',
    'jakarta-selatan': 'Jakarta Selatan',
    'jakarta-timur': 'Jakarta Timur',
    'jakarta-barat': 'Jakarta Barat',
    'jakarta-utara': 'Jakarta Utara',
  };
  return map[slug];
}

export function formatBookingMessage(form: BookingFormState): string {
  const regionName = getRegionDisplayName(form.regionSlug);
  const therapistLine = form.therapistName.trim()
    ? form.therapistName.trim()
    : 'Minta kirim katalog foto terapis bertugas (Bebas Pilih Foto)';
  const timeLine = form.preferredTime.trim() || 'Secepatnya (Buka 24 Jam)';
  const lines = [
    'Halo King Massage Jakarta,',
    'Saya ingin memesan layanan pijat panggilan 24 jam (Gratis Transportasi):',
    '',
    `- Nama: ${form.customerName.trim()}`,
    `- No. WA: ${form.whatsapp.trim()}`,
    `- Wilayah: ${regionName}`,
    `- Paket Layanan: ${form.serviceName.trim()}`,
    `- Pilihan Terapis: ${therapistLine}`,
    `- Jadwal: ${timeLine}`,
    `- Alamat / Hotel: ${form.address.trim()}`,
  ];

  if (form.notes.trim()) {
    lines.push(`- Catatan: ${form.notes.trim()}`);
  }

  lines.push('', 'Mohon konfirmasi ketersediaan terapis dan total biaya. Terima kasih.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string, phoneIntl: string = WHATSAPP_INTL): string {
  const cleanPhone = phoneIntl.replace(/\D/g, '') || WHATSAPP_INTL;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function filterArticles(
  articles: ArticleItem[],
  category: ArticleCategory,
  searchQuery: string
): ArticleItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory = category === 'Semua' || article.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      article.title,
      article.excerpt,
      article.category,
      article.author,
      ...article.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterTherapists(
  therapists: TherapistItem[],
  regionFilter: RegionSlug | 'semua'
): TherapistItem[] {
  if (regionFilter === 'semua') return therapists;
  return therapists.filter((therapist) => therapist.regions.includes(regionFilter));
}

export function buildRegionSeoTitle(region: RegionInfo): string {
  return `King Massage ${region.name} 24 Jam — Blog massage.my.id`;
}
