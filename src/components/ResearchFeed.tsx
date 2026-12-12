import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  MessageSquare,
  Search,
  X,
} from 'lucide-react';
import type {
  Discipline,
  NavSection,
  ResearchArticle,
  SortOption,
} from '../types/research';
import { DISCIPLINES } from '../data/articles';
import { FigureImage } from './FigureImage';

interface ResearchFeedProps {
  articles: ResearchArticle[];
  activeSection: NavSection;
  savedIds: string[];
  onSelectSection: (section: NavSection) => void;
  onOpenArticle: (article: ResearchArticle) => void;
  onDiscussInChat: (article: ResearchArticle) => void;
  onToggleSave: (articleId: string) => void;
}

export function ResearchFeed({
  articles,
  activeSection,
  savedIds,
  onSelectSection,
  onOpenArticle,
  onDiscussInChat,
  onToggleSave,
}: ResearchFeedProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('latest');

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let list = articles.filter((article) => {
      if (activeSection === 'saved' && !savedIds.includes(article.id)) {
        return false;
      }
      if (
        selectedDiscipline !== 'All' &&
        article.discipline !== selectedDiscipline
      ) {
        return false;
      }
      if (!query) return true;

      return (
        article.title.toLowerCase().includes(query) ||
        article.subtitle.toLowerCase().includes(query) ||
        article.discipline.toLowerCase().includes(query) ||
        article.institution.toLowerCase().includes(query) ||
        article.authors.some((a) => a.toLowerCase().includes(query)) ||
        article.abstract.toLowerCase().includes(query)
      );
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'cited') return b.citations - a.citations;
      if (sortBy === 'readingTime') return a.readMinutes - b.readMinutes;
      return b.publishedTimestamp - a.publishedTimestamp;
    });

    return list;
  }, [articles, activeSection, savedIds, selectedDiscipline, searchQuery, sortBy]);

  const showEditorialTiers =
    activeSection === 'recent' &&
    selectedDiscipline === 'All' &&
    searchQuery.trim() === '' &&
    sortBy === 'latest';

  const leadArticle = showEditorialTiers
    ? filteredArticles.find((a) => a.tier === 'lead')
    : undefined;

  const featuredPair = showEditorialTiers
    ? filteredArticles.filter((a) => a.tier === 'featured').slice(0, 2)
    : [];

  const fieldDispatch = showEditorialTiers
    ? filteredArticles.filter((a) => a.tier === 'featured')[2]
    : undefined;

  const indexArticles = showEditorialTiers
    ? filteredArticles.filter((a) => a.tier === 'index')
    : filteredArticles;

  const disciplinesBreakdown = useMemo(() => {
    return DISCIPLINES.filter((d) => d !== 'All').map((discipline) => {
      const items = articles.filter((a) => a.discipline === discipline);
      return {
        discipline,
        items,
      };
    });
  }, [articles]);

  const resetFilters = () => {
    setSelectedDiscipline('All');
    setSearchQuery('');
    setSortBy('latest');
  };

  const sectionHeading: Record<NavSection, { title: string; lead: string }> = {
    recent: {
      title: 'Recent Research',
      lead: 'Peer-reviewed monographs, field notes, and interdisciplinary dispatches curated for curious readers.',
    },
    disciplines: {
      title: 'Research by Discipline',
      lead: 'Browse recent inquiries organized across earth sciences, neuroscience, astrophysics, computation, and archival history.',
    },
    saved: {
      title: 'Reading List',
      lead: 'Papers bookmarked for closer reading and follow-up discussion in the inquiry desk.',
    },
    archive: {
      title: 'Publication Archive',
      lead: 'Complete indexed register of Volume XIV monographs with accession codes, citations, and direct discussion links.',
    },
  };

  return (
    <main id="top" className="flex-1 min-w-0 bg-paper">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
        {/* Editorial Masthead Band */}
        <section className="pb-7 border-b border-rule">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-subtle tabular-nums">
            <span>Volume XIV</span>
            <span aria-hidden="true">·</span>
            <span>Winter 2026</span>
            <span aria-hidden="true">·</span>
            <span>{articles.length} Indexed Studies</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-[40px] font-medium leading-[1.15] tracking-tight text-ink">
            {sectionHeading[activeSection].title}
          </h1>

          <p className="mt-2.5 text-[15px] text-ink-muted max-w-2xl leading-relaxed">
            {sectionHeading[activeSection].lead}
          </p>

          {/* Mobile section switcher so all 4 sections work cleanly on small viewports */}
          <div className="mt-5 flex md:hidden items-center gap-1 p-1 bg-paper-soft border border-rule rounded-lg overflow-x-auto">
            {(
              [
                ['recent', 'Recent'],
                ['disciplines', 'Disciplines'],
                ['saved', `Saved (${savedIds.length})`],
                ['archive', 'Archive'],
              ] as [NavSection, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onSelectSection(id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeSection === id
                    ? 'bg-paper text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search, Discipline Filters & Sort Controls (shown on Recent, Saved, Archive) */}
          {activeSection !== 'disciplines' && (
            <div className="mt-6 space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search papers, authors, or topics..."
                    aria-label="Search research articles"
                    className="w-full h-10 pl-10 pr-9 text-sm bg-paper-soft border border-rule rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:border-lapis focus:bg-paper transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-subtle hover:text-ink cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label
                    htmlFor="sort-articles"
                    className="text-xs text-ink-subtle whitespace-nowrap"
                  >
                    Sort by
                  </label>
                  <select
                    id="sort-articles"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-10 px-3 text-xs font-medium bg-paper border border-rule rounded-md text-ink focus:outline-none focus:border-lapis cursor-pointer"
                  >
                    <option value="latest">Latest Published</option>
                    <option value="cited">Most Cited</option>
                    <option value="readingTime">Shortest Read</option>
                  </select>
                </div>
              </div>

              {/* Interactive Discipline Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter by discipline"
                className="flex items-center gap-1.5 overflow-x-auto pb-1"
              >
                {DISCIPLINES.map((discipline) => {
                  const isActive = selectedDiscipline === discipline;
                  return (
                    <button
                      key={discipline}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedDiscipline(discipline)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-ink text-white'
                          : 'bg-paper-soft text-ink-muted hover:text-ink hover:bg-paper-tint'
                      }`}
                    >
                      {discipline}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* DISCIPLINES DIRECTORY VIEW */}
        {activeSection === 'disciplines' && (
          <div className="divide-y divide-rule">
            {disciplinesBreakdown.map(({ discipline, items }) => (
              <section key={discipline} className="py-8">
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-ink">
                      {discipline}
                    </h2>
                    <p className="mt-1 text-xs font-mono text-ink-subtle tabular-nums">
                      {items.length} {items.length === 1 ? 'monograph' : 'monographs'} in Volume XIV
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDiscipline(discipline);
                      onSelectSection('recent');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-lapis hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Filter feed
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-5">
                  {items.map((article) => {
                    const isSaved = savedIds.includes(article.id);
                    return (
                      <article
                        key={article.id}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 py-3 border-t border-rule/70 first:border-t-0"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                            <span className="font-mono tabular-nums">
                              {article.accessionNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedDate}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {article.readMinutes} min read
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-serif text-lg font-medium text-ink leading-snug">
                            <button
                              type="button"
                              onClick={() => onOpenArticle(article)}
                              className="text-left hover:text-lapis transition-colors cursor-pointer"
                            >
                              {article.title}
                            </button>
                          </h3>
                          <p className="mt-1 text-xs text-ink-muted">
                            {article.authors.join(', ')} — {article.institution}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 pt-1">
                          <button
                            type="button"
                            onClick={() => onDiscussInChat(article)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline whitespace-nowrap cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            Discuss
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleSave(article.id)}
                            aria-label={
                              isSaved ? 'Remove from reading list' : 'Save to reading list'
                            }
                            className="p-1.5 text-ink-muted hover:text-lapis transition-colors cursor-pointer"
                          >
                            <Bookmark
                              className="w-4 h-4"
                              fill={isSaved ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* ARCHIVE CATALOG REGISTER VIEW */}
        {activeSection === 'archive' && (
          <section className="py-6">
            {filteredArticles.length === 0 ? (
              <EmptyState onReset={resetFilters} />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-rule text-xs text-ink-subtle font-medium">
                      <th className="py-3 pr-4 font-mono font-normal">Accession</th>
                      <th className="py-3 pr-6 font-normal">Title &amp; Authors</th>
                      <th className="py-3 pr-4 font-normal hidden sm:table-cell">
                        Discipline
                      </th>
                      <th className="py-3 pr-4 font-mono font-normal text-right tabular-nums">
                        Citations
                      </th>
                      <th className="py-3 font-normal text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {filteredArticles.map((article) => (
                      <tr
                        key={article.id}
                        className="group hover:bg-paper-soft/70 transition-colors"
                      >
                        <td className="py-4 pr-4 align-top font-mono text-xs text-ink-muted whitespace-nowrap tabular-nums">
                          {article.accessionNumber}
                          <div className="mt-1 text-[11px] text-ink-subtle">
                            {article.publishedDate}
                          </div>
                        </td>
                        <td className="py-4 pr-6 align-top">
                          <button
                            type="button"
                            onClick={() => onOpenArticle(article)}
                            className="font-serif text-base font-medium text-ink hover:text-lapis text-left leading-snug transition-colors cursor-pointer"
                          >
                            {article.title}
                          </button>
                          <p className="mt-1 text-xs text-ink-muted">
                            {article.authors.join(', ')} ·{' '}
                            <span className="font-mono text-[11px]">
                              DOI {article.doi}
                            </span>
                          </p>
                        </td>
                        <td className="py-4 pr-4 align-top text-xs text-ink-muted whitespace-nowrap hidden sm:table-cell">
                          {article.discipline}
                        </td>
                        <td className="py-4 pr-4 align-top font-mono text-xs text-ink text-right tabular-nums">
                          {article.citations}
                        </td>
                        <td className="py-4 align-top text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onDiscussInChat(article)}
                            className="text-xs font-medium text-lapis hover:underline cursor-pointer"
                          >
                            Discuss
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* RECENT RESEARCH & READING LIST VIEWS */}
        {(activeSection === 'recent' || activeSection === 'saved') && (
          <>
            {filteredArticles.length === 0 ? (
              activeSection === 'saved' && savedIds.length === 0 ? (
                <div className="py-16 text-center max-w-md mx-auto">
                  <p className="font-serif text-2xl text-ink">
                    Your reading list is empty
                  </p>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    Bookmark any paper from Recent Research to collect abstracts for
                    deeper study and side-by-side discussion.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectSection('recent')}
                    className="mt-6 px-4 py-2 text-xs font-medium text-white bg-lapis rounded-md hover:bg-lapis-hover transition-colors cursor-pointer"
                  >
                    Browse Recent Research
                  </button>
                </div>
              ) : (
                <EmptyState onReset={resetFilters} />
              )
            ) : (
              <div className="space-y-12 py-8">
                {/* TIER 1: LEAD MONOGRAPH */}
                {leadArticle && (
                  <article className="group pb-10 border-b border-rule">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(leadArticle)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
                    >
                      <FigureImage
                        src={leadArticle.imageUrl}
                        alt={leadArticle.imageAlt ?? leadArticle.title}
                        caption={leadArticle.figureCaption}
                        title={leadArticle.title}
                        aspectClass="aspect-[16/9]"
                      />
                    </button>

                    <div className="mt-6 max-w-3xl">
                      {/* Unboxed metadata with typographic separators */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                        <span className="font-medium text-lapis">
                          {leadArticle.discipline}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{leadArticle.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {leadArticle.readMinutes} min read
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-ink-subtle">
                          {leadArticle.citations} citations
                        </span>
                      </div>

                      <h2 className="mt-3 font-serif text-2xl sm:text-[34px] font-medium leading-[1.18] tracking-tight text-ink">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(leadArticle)}
                          className="text-left hover:text-lapis transition-colors duration-150 cursor-pointer"
                        >
                          {leadArticle.title}
                        </button>
                      </h2>

                      <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">
                        {leadArticle.subtitle}
                      </p>

                      <p className="mt-4 text-xs text-ink-subtle">
                        <span className="font-medium text-ink">
                          {leadArticle.authors.join(', ')}
                        </span>{' '}
                        · {leadArticle.institution}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(leadArticle)}
                          className="px-4 py-2 text-xs font-medium text-white bg-ink rounded-md hover:bg-ink/85 transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          Read Abstract
                        </button>
                        <button
                          type="button"
                          onClick={() => onDiscussInChat(leadArticle)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-lapis border border-lapis/30 rounded-md hover:bg-lapis-soft transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Discuss in Chat
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(leadArticle.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          <Bookmark
                            className="w-3.5 h-3.5"
                            fill={
                              savedIds.includes(leadArticle.id)
                                ? 'currentColor'
                                : 'none'
                            }
                          />
                          {savedIds.includes(leadArticle.id)
                            ? 'Saved'
                            : 'Save'}
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {/* TIER 2A: SECONDARY FEATURED MONOGRAPHS (2-column split) */}
                {featuredPair.length > 0 && (
                  <section aria-label="Featured studies" className="pb-10 border-b border-rule">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                      {featuredPair.map((article) => {
                        const isSaved = savedIds.includes(article.id);
                        return (
                          <article
                            key={article.id}
                            className="group flex flex-col justify-between"
                          >
                            <div>
                              <button
                                type="button"
                                onClick={() => onOpenArticle(article)}
                                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
                              >
                                <FigureImage
                                  src={article.imageUrl}
                                  alt={article.imageAlt ?? article.title}
                                  caption={article.figureCaption}
                                  title={article.title}
                                  aspectClass="aspect-[4/3]"
                                />
                              </button>

                              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                                <span className="font-medium text-lapis">
                                  {article.discipline}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{article.publishedDate}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  {article.readMinutes} min read
                                </span>
                              </div>

                              <h3 className="mt-2 font-serif text-[22px] font-medium leading-[1.25] text-ink">
                                <button
                                  type="button"
                                  onClick={() => onOpenArticle(article)}
                                  className="text-left hover:text-lapis transition-colors duration-150 cursor-pointer"
                                >
                                  {article.title}
                                </button>
                              </h3>

                              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                                {article.subtitle}
                              </p>
                            </div>

                            <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between gap-3">
                              <span className="text-xs text-ink-subtle truncate">
                                {article.authors[0]}
                                {article.authors.length > 1 ? ' et al.' : ''}
                              </span>
                              <div className="flex items-center gap-3.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => onDiscussInChat(article)}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline cursor-pointer whitespace-nowrap"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" />
                                  Discuss
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onToggleSave(article.id)}
                                  aria-label={
                                    isSaved
                                      ? 'Remove from reading list'
                                      : 'Save to reading list'
                                  }
                                  className="text-ink-muted hover:text-lapis transition-colors cursor-pointer"
                                >
                                  <Bookmark
                                    className="w-4 h-4"
                                    fill={isSaved ? 'currentColor' : 'none'}
                                  />
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* TIER 2B: ASYMMETRIC OBSERVATORY FIELD DISPATCH */}
                {fieldDispatch && (
                  <article className="group pb-10 border-b border-rule grid grid-cols-1 md:grid-cols-12 gap-7 items-stretch">
                    <div className="md:col-span-6 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                          <span className="font-medium text-lapis">
                            {fieldDispatch.discipline}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{fieldDispatch.publishedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {fieldDispatch.readMinutes} min read
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-serif text-2xl font-medium leading-[1.24] text-ink">
                          <button
                            type="button"
                            onClick={() => onOpenArticle(fieldDispatch)}
                            className="text-left hover:text-lapis transition-colors duration-150 cursor-pointer"
                          >
                            {fieldDispatch.title}
                          </button>
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                          {fieldDispatch.subtitle}
                        </p>

                        <p className="mt-4 text-xs text-ink-subtle">
                          <span className="font-medium text-ink">
                            {fieldDispatch.authors.join(', ')}
                          </span>{' '}
                          · {fieldDispatch.institution}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(fieldDispatch)}
                          className="text-xs font-medium text-ink underline underline-offset-4 hover:text-lapis transition-colors cursor-pointer"
                        >
                          Read Abstract
                        </button>
                        <button
                          type="button"
                          onClick={() => onDiscussInChat(fieldDispatch)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Discuss in Chat
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(fieldDispatch.id)}
                          aria-label={
                            savedIds.includes(fieldDispatch.id)
                              ? 'Remove from reading list'
                              : 'Save to reading list'
                          }
                          className="ml-auto text-ink-muted hover:text-lapis transition-colors cursor-pointer"
                        >
                          <Bookmark
                            className="w-4 h-4"
                            fill={
                              savedIds.includes(fieldDispatch.id)
                                ? 'currentColor'
                                : 'none'
                            }
                          />
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-6">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(fieldDispatch)}
                        className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
                      >
                        <FigureImage
                          src={fieldDispatch.imageUrl}
                          alt={fieldDispatch.imageAlt ?? fieldDispatch.title}
                          caption={fieldDispatch.figureCaption}
                          title={fieldDispatch.title}
                          aspectClass="aspect-[4/3]"
                        />
                      </button>
                    </div>
                  </article>
                )}

                {/* TIER 3: COMPACT TEXT-LED RESEARCH INDEX */}
                {indexArticles.length > 0 && (
                  <section aria-label="Recent research index">
                    <div className="flex items-baseline justify-between gap-4 mb-5">
                      <h2 className="font-serif text-xl font-medium text-ink">
                        {showEditorialTiers
                          ? 'Recent Papers & Notes'
                          : `${indexArticles.length} Matching ${
                              indexArticles.length === 1 ? 'Paper' : 'Papers'
                            }`}
                      </h2>
                      {showEditorialTiers && (
                        <button
                          type="button"
                          onClick={() => onSelectSection('archive')}
                          className="text-xs font-medium text-lapis hover:underline cursor-pointer whitespace-nowrap"
                        >
                          View Full Archive
                        </button>
                      )}
                    </div>

                    <ol className="divide-y divide-rule border-t border-rule">
                      {indexArticles.map((article, idx) => {
                        const isSaved = savedIds.includes(article.id);
                        return (
                          <li key={article.id} className="py-6">
                            <article className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                              <span className="font-mono text-xs text-ink-subtle tabular-nums pt-1 shrink-0 w-7">
                                {String(idx + 1).padStart(2, '0')}.
                              </span>

                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                                  <span className="font-medium text-lapis">
                                    {article.discipline}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{article.publishedDate}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {article.readMinutes} min read
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums text-ink-subtle">
                                    {article.citations} citations
                                  </span>
                                </div>

                                <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-ink">
                                  <button
                                    type="button"
                                    onClick={() => onOpenArticle(article)}
                                    className="text-left hover:text-lapis transition-colors duration-150 cursor-pointer"
                                  >
                                    {article.title}
                                  </button>
                                </h3>

                                <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-2xl">
                                  {article.subtitle}
                                </p>

                                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                                  <span className="text-xs text-ink-subtle">
                                    {article.authors.join(', ')} ·{' '}
                                    {article.institution}
                                  </span>

                                  <div className="flex items-center gap-4 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => onOpenArticle(article)}
                                      className="text-xs font-medium text-ink hover:text-lapis transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      Read
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => onDiscussInChat(article)}
                                      className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline cursor-pointer whitespace-nowrap"
                                    >
                                      <MessageSquare className="w-3.5 h-3.5" />
                                      Discuss
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => onToggleSave(article.id)}
                                      aria-label={
                                        isSaved
                                          ? 'Remove from reading list'
                                          : 'Save to reading list'
                                      }
                                      className="text-ink-muted hover:text-lapis transition-colors cursor-pointer"
                                    >
                                      <Bookmark
                                        className="w-4 h-4"
                                        fill={isSaved ? 'currentColor' : 'none'}
                                      />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </article>
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                )}
              </div>
            )}
          </>
        )}

        {/* Quiet Editorial Footer */}
        <footer className="mt-14 pt-6 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-subtle">
          <p>
            Cairn Review · Independent Interdisciplinary Research Publication ·
            ISSN 2994-8120
          </p>
          <p className="font-mono tabular-nums">© 2026 Cairn Review</p>
        </footer>
      </div>
    </main>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="py-16 text-center max-w-md mx-auto">
      <p className="font-serif text-2xl text-ink">No matching research found</p>
      <p className="mt-2 text-sm text-ink-muted leading-relaxed">
        Try broadening your search terms or clearing the active discipline
        filter.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 px-4 py-2 text-xs font-medium text-white bg-ink rounded-md hover:bg-ink/85 transition-colors cursor-pointer"
      >
        Reset Filters
      </button>
    </div>
  );
}
