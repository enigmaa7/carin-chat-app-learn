import { useEffect, useState } from 'react';
import { Bookmark, Check, Copy, MessageSquare, X } from 'lucide-react';
import type { ResearchArticle } from '../types/research';
import { FigureImage } from './FigureImage';

interface ArticleReaderModalProps {
  article: ResearchArticle | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (articleId: string) => void;
  onDiscussInChat: (article: ResearchArticle) => void;
}

export function ArticleReaderModal({
  article,
  isSaved,
  onClose,
  onToggleSave,
  onDiscussInChat,
}: ArticleReaderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [article?.id]);

  if (!article) return null;

  const formattedCitation = `${article.authors.join(', ')} (${article.publishedDate.slice(-4)}). "${article.title}." Cairn Review, ${article.accessionNumber}. https://doi.org/${article.doi}`;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(formattedCitation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-article-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-paper border border-rule flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top utility strip */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-rule bg-paper-soft">
          <div className="flex items-center gap-2 text-xs font-mono text-ink-muted tabular-nums min-w-0">
            <span className="shrink-0">{article.accessionNumber}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">DOI {article.doi}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isSaved
                  ? 'border-lapis/30 bg-lapis-soft text-lapis'
                  : 'border-rule bg-paper text-ink-muted hover:text-ink hover:border-rule-strong'
              }`}
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={isSaved ? 'currentColor' : 'none'}
              />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article view"
              className="p-2 text-ink-muted hover:text-ink rounded-md hover:bg-paper-tint transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable editorial reading column */}
        <div className="flex-1 overflow-y-auto editorial-scroll px-6 sm:px-10 py-8 sm:py-10">
          <div className="max-w-2xl mx-auto">
            {/* Unboxed metadata line */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-medium text-lapis">{article.discipline}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.citations} citations</span>
            </div>

            <h2
              id="reader-article-title"
              className="mt-3 font-serif text-2xl sm:text-[34px] font-medium leading-[1.2] tracking-tight text-ink"
            >
              {article.title}
            </h2>

            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              {article.subtitle}
            </p>

            {/* Authors & Institution */}
            <div className="mt-5 pt-5 border-t border-rule text-sm">
              <p className="font-medium text-ink">{article.authors.join(', ')}</p>
              <p className="mt-0.5 text-xs text-ink-muted">{article.institution}</p>
            </div>

            {article.imageUrl && (
              <div className="mt-7">
                <FigureImage
                  src={article.imageUrl}
                  alt={article.imageAlt ?? article.title}
                  caption={article.figureCaption}
                  title={article.title}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            )}

            {/* Abstract with editorial drop cap */}
            <section className="mt-8">
              <h3 className="text-xs font-medium tracking-wider uppercase text-ink-subtle mb-3">
                Abstract
              </h3>
              <p className="text-[15.5px] leading-[1.8] text-ink first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-lapis">
                {article.abstract}
              </p>
            </section>

            {/* Pull Quote separated by subtle top/bottom hairlines (no thick left bar) */}
            {article.pullQuote && (
              <blockquote className="my-8 py-6 border-y border-rule text-center">
                <p className="font-serif italic text-xl sm:text-2xl leading-snug text-ink max-w-xl mx-auto">
                  “{article.pullQuote}”
                </p>
              </blockquote>
            )}

            {/* Key Findings */}
            <section className="mt-8">
              <h3 className="text-xs font-medium tracking-wider uppercase text-ink-subtle mb-4">
                Principal Findings
              </h3>
              <ol className="space-y-3.5">
                {article.keyFindings.map((finding, index) => (
                  <li
                    key={finding}
                    className="flex items-baseline gap-3.5 text-[15px] leading-relaxed text-ink"
                  >
                    <span className="font-mono text-xs text-lapis tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Methodology */}
            <section className="mt-8 pt-6 border-t border-rule">
              <h3 className="text-xs font-medium tracking-wider uppercase text-ink-subtle mb-2.5">
                Methods &amp; Instrumentation
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {article.methodology}
              </p>
            </section>

            {/* Archival Citation */}
            <section className="mt-8 pt-6 border-t border-rule">
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <h3 className="text-xs font-medium tracking-wider uppercase text-ink-subtle">
                  Suggested Citation
                </h3>
                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:text-lapis-hover transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Citation
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-xs leading-relaxed text-ink-muted bg-paper-soft border border-rule p-4">
                {formattedCitation}
              </p>
            </section>
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="px-6 sm:px-8 py-4 border-t border-rule bg-paper-soft flex items-center justify-between gap-4">
          <p className="text-xs text-ink-muted hidden sm:block">
            Have a question about the data or methodology?
          </p>
          <button
            type="button"
            onClick={() => {
              onDiscussInChat(article);
              onClose();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-lapis rounded-md hover:bg-lapis-hover transition-colors duration-150 cursor-pointer ml-auto"
          >
            <MessageSquare className="w-4 h-4" />
            Discuss in Chat
          </button>
        </div>
      </div>
    </div>
  );
}
