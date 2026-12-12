import { useCallback, useEffect, useState } from 'react';
import { RESEARCH_ARTICLES } from './data/articles';
import type { NavSection, ResearchArticle } from './types/research';
import { TopBar } from './components/TopBar';
import { ResearchFeed } from './components/ResearchFeed';
import { ChatSidebar } from './components/ChatSidebar';
import { ArticleReaderModal } from './components/ArticleReaderModal';

const STORAGE_KEY_SAVED = 'cairn-review:saved-articles';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('recent');
  const [selectedArticle, setSelectedArticle] =
    useState<ResearchArticle | null>(null);
  const [attachedArticle, setAttachedArticle] =
    useState<ResearchArticle | null>(null);
  const [chatFocusTrigger, setChatFocusTrigger] = useState(0);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_SAVED);
      if (!raw) return ['art-hydrothermal-gradients'];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [savedIds]);

  const handleToggleSave = useCallback((articleId: string) => {
    setSavedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  }, []);

  const handleDiscussInChat = useCallback((article: ResearchArticle) => {
    setAttachedArticle(article);
    setMobileChatOpen(true);
    setChatFocusTrigger((n) => n + 1);
  }, []);

  const handlePrimaryChatAction = useCallback(() => {
    setMobileChatOpen(true);
    setChatFocusTrigger((n) => n + 1);
  }, []);

  const handleOpenArticleById = useCallback((articleId: string) => {
    const match = RESEARCH_ARTICLES.find((a) => a.id === articleId);
    if (match) {
      setSelectedArticle(match);
    }
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <TopBar
        activeSection={activeSection}
        savedCount={savedIds.length}
        onSelectSection={setActiveSection}
        onPrimaryAction={handlePrimaryChatAction}
      />

      <div className="flex-1 w-full max-w-[1600px] mx-auto flex items-start">
        <ResearchFeed
          articles={RESEARCH_ARTICLES}
          activeSection={activeSection}
          savedIds={savedIds}
          onSelectSection={setActiveSection}
          onOpenArticle={setSelectedArticle}
          onDiscussInChat={handleDiscussInChat}
          onToggleSave={handleToggleSave}
        />

        <ChatSidebar
          attachedArticle={attachedArticle}
          onClearAttachedArticle={() => setAttachedArticle(null)}
          onOpenArticleById={handleOpenArticleById}
          focusTrigger={chatFocusTrigger}
          mobileOpen={mobileChatOpen}
          onCloseMobile={() => setMobileChatOpen(false)}
        />
      </div>

      <ArticleReaderModal
        article={selectedArticle}
        isSaved={
          selectedArticle ? savedIds.includes(selectedArticle.id) : false
        }
        onClose={() => setSelectedArticle(null)}
        onToggleSave={handleToggleSave}
        onDiscussInChat={handleDiscussInChat}
      />
    </div>
  );
}
