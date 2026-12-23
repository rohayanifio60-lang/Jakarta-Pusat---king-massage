import { useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ARTICLES } from '../data/content';
import {
  AUTHOR_NAME,
  filterArticles,
  type ArticleCategory,
  type ArticleItem,
} from '../utils/massage';
import { SafeImage } from './SafeImage';

interface BlogSectionProps {
  onOpenArticle: (article: ArticleItem) => void;
}

const CATEGORIES: ArticleCategory[] = [
  'Semua',
  'Jakarta Pusat',
  'Tips Pijat',
  'Berita Layanan',
  'Panduan Area',
];

export function BlogSection({ onOpenArticle }: BlogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterArticles(ARTICLES, activeCategory, searchQuery);
  const visualArticles = filtered.filter((a) => Boolean(a.coverImage));
  const typographicArticles = filtered.filter((a) => !a.coverImage);

  const handleReset = () => {
    setActiveCategory('Semua');
    setSearchQuery('');
  };

  return (
    <section id="blog" className="py-16 lg:py-24 bg-[#F2F0EC] border-b border-[#E3DFD7]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Blog Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8A6A3E] mb-3">
              Artikel &amp; Berita King Massage
              <span aria-hidden="true" className="mx-2 text-[#C9C4BA]">·</span>
              <span>Penulis: {AUTHOR_NAME}</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19] leading-tight">
              Panduan Relaksasi &amp; Informasi Pijat Jakarta
            </h2>
            <p className="mt-3 text-base text-[#515A55] leading-relaxed">
              Kumpulan artikel informatif seputar layanan massage panggilan 24 jam,
              panduan memilih terapis, serta cakupan wilayah Jakarta Pusat hingga Utara.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-72 relative">
            <label htmlFor="blog-search" className="sr-only">
              Cari artikel berita King Massage
            </label>
            <Search
              className="w-4 h-4 text-[#6D7570] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari artikel atau area..."
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FAF9F7] border border-[#D4CFC5] text-[#171C19] placeholder:text-[#6D7570] focus:border-[#1E4635]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus kata kunci pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6D7570] hover:text-[#171C19] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori artikel blog"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#E7E4DC] border border-[#DBD6CB] mb-10 w-fit"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === category
                  ? 'bg-[#FAF9F7] text-[#171C19] shadow-xs'
                  : 'text-[#515A55] hover:text-[#171C19]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="bg-[#FAF9F7] border border-[#E3DFD7] py-16 px-6 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#171C19]">
              Artikel Tidak Ditemukan
            </h3>
            <p className="mt-2 text-sm text-[#515A55]">
              Tidak ada artikel untuk kata kunci &ldquo;{searchQuery}&rdquo; pada kategori{' '}
              {activeCategory}.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-5 py-2.5 text-sm font-medium bg-[#1E4635] text-[#FAF9F7] hover:bg-[#153326] transition-colors cursor-pointer"
            >
              Tampilkan Semua Artikel
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured Photo Articles */}
            {visualArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {visualArticles.map((article) => (
                  <article
                    key={article.id}
                    className="flex flex-col bg-[#FAF9F7] border border-[#E3DFD7] overflow-hidden group"
                  >
                    {article.coverImage && (
                      <div className="aspect-[4/3] bg-[#E5E2DA] overflow-hidden">
                        <SafeImage
                          src={article.coverImage}
                          alt={article.coverAlt || article.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          fallbackLabel={article.title}
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-xs text-[#6D7570] mb-2">
                          {article.category}
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <time dateTime={article.isoDate}>{article.dateLabel}</time>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{article.readMinutes} menit baca</span>
                        </p>
                        <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#171C19] leading-snug">
                          {article.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#515A55] leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E3DFD7] flex items-center justify-between gap-4">
                        <span className="text-xs text-[#515A55]">
                          Oleh {article.author}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(article)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E4635] hover:text-[#153326] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Baca Selengkapnya</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Secondary Editorial Typographic Article Cards */}
            {typographicArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {typographicArticles.map((article) => (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between bg-[#FAF9F7] border border-[#E3DFD7] p-6"
                  >
                    <div>
                      <p className="text-xs text-[#6D7570] mb-2.5">
                        {article.category}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <time dateTime={article.isoDate}>{article.dateLabel}</time>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{article.readMinutes} menit baca</span>
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#171C19] leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#515A55] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E3DFD7] flex items-center justify-between gap-4">
                      <span className="text-xs text-[#515A55]">
                        Oleh {article.author}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E4635] hover:text-[#153326] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Baca Artikel</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
