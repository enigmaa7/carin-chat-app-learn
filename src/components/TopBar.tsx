import type { NavSection } from '../types/research';

interface TopBarProps {
  activeSection: NavSection;
  savedCount: number;
  onSelectSection: (section: NavSection) => void;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'recent', label: 'Recent Research' },
  { id: 'disciplines', label: 'Disciplines' },
  { id: 'saved', label: 'Reading List' },
  { id: 'archive', label: 'Archive' },
];

export function TopBar({
  activeSection,
  savedCount,
  onSelectSection,
  onPrimaryAction,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-paper/95 backdrop-blur-xs border-b border-rule">
      <div className="h-full max-w-[1600px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection('recent');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-[22px] font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
        >
          Cairn Review
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const displayLabel =
              item.id === 'saved' && savedCount > 0
                ? `${item.label} (${savedCount})`
                : item.label;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis ${
                  isActive
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {displayLabel}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-lapis transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-lapis rounded-md hover:bg-lapis-hover transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lapis"
          >
            Ask a Question
          </button>
        </div>
      </div>
    </header>
  );
}
