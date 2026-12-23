import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatRupiah,
  normalizeIndonesianPhone,
  validateBookingForm,
  formatBookingMessage,
  buildWhatsAppUrl,
  filterArticles,
  filterTherapists,
  buildRegionSeoTitle,
  type ArticleItem,
  type TherapistItem,
  type BookingFormState,
} from './massage';

test('formatRupiah formats Indonesian currency with dot separators', () => {
  assert.equal(formatRupiah(250000), 'Rp 250.000');
  assert.equal(formatRupiah(1250000), 'Rp 1.250.000');
  assert.equal(formatRupiah(0), 'Rp 0');
});

test('normalizeIndonesianPhone converts local 08 numbers to 628 format', () => {
  assert.equal(normalizeIndonesianPhone('0882-9779-9597'), '6288297799597');
  assert.equal(normalizeIndonesianPhone('+62 882 9779 9597'), '6288297799597');
  assert.equal(normalizeIndonesianPhone('88297799597'), '6288297799597');
});

test('validateBookingForm catches missing required fields and accepts valid input', () => {
  const emptyForm: BookingFormState = {
    customerName: '',
    whatsapp: '',
    regionSlug: 'jakarta-pusat',
    serviceName: '',
    therapistName: '',
    address: '',
    preferredTime: '',
    notes: '',
  };
  const emptyErrors = validateBookingForm(emptyForm);
  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.whatsapp);
  assert.ok(emptyErrors.serviceName);
  assert.ok(emptyErrors.address);

  const validForm: BookingFormState = {
    customerName: 'Budi Santoso',
    whatsapp: '081234567890',
    regionSlug: 'jakarta-pusat',
    serviceName: 'Traditional Full Body Massage (90 Menit)',
    therapistName: 'Nadia Sari',
    address: 'Hotel Indonesia Kempinski, Kamar 1204',
    preferredTime: 'Malam ini pukul 21.00',
    notes: 'Tekanan sedang',
  };
  assert.deepEqual(validateBookingForm(validForm), {});
});

test('formatBookingMessage and buildWhatsAppUrl include free transport and phone', () => {
  const form: BookingFormState = {
    customerName: 'Andi Wijaya',
    whatsapp: '088297799597',
    regionSlug: 'jakarta-selatan',
    serviceName: 'Deep Tissue & Totok Wajah (120 Menit)',
    therapistName: '',
    address: 'Apartemen Senopati Suites Tower A',
    preferredTime: '',
    notes: '',
  };
  const message = formatBookingMessage(form);
  assert.match(message, /Gratis Transportasi/);
  assert.match(message, /Jakarta Selatan/);
  assert.match(message, /Bebas Pilih Foto/);

  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/6288297799597?text='));
  assert.ok(url.includes(encodeURIComponent('Jakarta Selatan')));
});

test('filterArticles filters by category and search query case-insensitively', () => {
  const sample: ArticleItem[] = [
    {
      id: '1',
      slug: 'a1',
      title: 'Massage Panggilan Jakarta Pusat Menteng',
      category: 'Jakarta Pusat',
      regionSlug: 'jakarta-pusat',
      dateLabel: '18 Desember 2026',
      isoDate: '2026-12-18',
      readMinutes: 5,
      author: 'Doni Manason',
      excerpt: 'Layanan 24 jam gratis transportasi.',
      keywords: ['menteng', 'thamrin'],
      sections: [],
    },
    {
      id: '2',
      slug: 'a2',
      title: 'Tips Memilih Minyak Aromatherapy',
      category: 'Tips Pijat',
      regionSlug: 'semua',
      dateLabel: '15 Desember 2026',
      isoDate: '2026-12-15',
      readMinutes: 4,
      author: 'Doni Manason',
      excerpt: 'Panduan relaksasi tubuh pekerja kantor.',
      keywords: ['aromatherapy', 'relaksasi'],
      sections: [],
    },
  ];

  assert.equal(filterArticles(sample, 'Semua', '').length, 2);
  assert.equal(filterArticles(sample, 'Jakarta Pusat', '').length, 1);
  assert.equal(filterArticles(sample, 'Semua', 'thamrin').length, 1);
  assert.equal(filterArticles(sample, 'Tips Pijat', 'menteng').length, 0);
});

test('filterTherapists matches covered regions', () => {
  const therapists: TherapistItem[] = [
    {
      id: 't1',
      name: 'Nadia Sari',
      experienceYears: 5,
      specialty: 'Traditional Massage',
      regions: ['jakarta-pusat', 'jakarta-selatan'],
      schedule: 'Siap 24 Jam',
      photo: '/a.jpg',
      alt: 'Nadia',
      bio: 'Terapis',
    },
    {
      id: 't2',
      name: 'Rina Pratiwi',
      experienceYears: 4,
      specialty: 'Reflexology',
      regions: ['jakarta-barat', 'jakarta-utara'],
      schedule: 'Siap 24 Jam',
      photo: '/b.jpg',
      alt: 'Rina',
      bio: 'Terapis',
    },
  ];

  assert.equal(filterTherapists(therapists, 'semua').length, 2);
  assert.equal(filterTherapists(therapists, 'jakarta-pusat').length, 1);
  assert.equal(filterTherapists(therapists, 'jakarta-barat')[0]?.name, 'Rina Pratiwi');
});

test('buildRegionSeoTitle includes region name and main domain', () => {
  const title = buildRegionSeoTitle({
    slug: 'jakarta-utara',
    name: 'Jakarta Utara',
    subdomain: 'jakartautara.massage.my.id',
    eta: '35-45 menit',
    highlight: 'PIK, Pluit, Kelapa Gading',
    districts: [],
    landmarks: '',
    seoDescription: '',
  });
  assert.equal(title, 'King Massage Jakarta Utara 24 Jam — Blog massage.my.id');
});
