import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  FileText,
  RotateCcw,
  X,
} from 'lucide-react';
import type { ChatMessage, ResearchArticle } from '../types/research';
import {
  INITIAL_CHAT_MESSAGES,
  SUGGESTED_INQUIRIES,
  sendChatInquiry,
} from '../services/chatAdapter';

interface ChatSidebarProps {
  attachedArticle: ResearchArticle | null;
  onClearAttachedArticle: () => void;
  onOpenArticleById: (articleId: string) => void;
  focusTrigger: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function formatCurrentTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function ChatSidebar({
  attachedArticle,
  onClearAttachedArticle,
  onOpenArticleById,
  focusTrigger,
  mobileOpen,
  onCloseMobile,
}: ChatSidebarProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSending]);

  useEffect(() => {
    if (focusTrigger > 0) {
      textareaRef.current?.focus();
    }
  }, [focusTrigger]);

  // Keep textarea height comfortable as the user types multi-line questions
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 148)}px`;
  }, [draft]);

  const handleSubmit = async (customText?: string) => {
    const text = (customText ?? draft).trim();
    if (!text || isSending) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: formatCurrentTime(),
      referencedArticleId: attachedArticle?.id,
      referencedArticleTitle: attachedArticle?.title,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setDraft('');
    setIsSending(true);

    try {
      const response = await sendChatInquiry({
        prompt: text,
        history: nextHistory,
        attachedArticle,
      });

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: formatCurrentTime(),
        referencedArticleId: response.referencedArticleId,
        referencedArticleTitle: response.referencedArticleTitle,
        isPreviewPlaceholder: response.isPreviewPlaceholder,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content:
          'Unable to reach the inquiry service right now. Please try again once your chat API endpoint is connected.',
        timestamp: formatCurrentTime(),
        isPreviewPlaceholder: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsSending(false);
    }
  };

  const handleResetThread = () => {
    setMessages([]);
    setDraft('');
    onClearAttachedArticle();
    textareaRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void handleSubmit();
    }
  };

  const sidebarBody = (
    <div className="flex flex-col h-full bg-paper-soft">
      {/* Sidebar Header */}
      <div className="px-6 py-5 border-b border-rule bg-paper-soft flex items-start justify-between gap-4 shrink-0">
        <div className="min-w-0">
          <h2 className="font-serif text-lg font-semibold text-ink tracking-tight">
            Inquiry Desk
          </h2>
          <p className="mt-1 text-xs text-ink-muted leading-relaxed">
            Ask about recent studies, methods, or wider curiosities.
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleResetThread}
            title="Start a new thread"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:text-ink hover:bg-paper-tint rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Thread
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close inquiry desk"
            className="lg:hidden p-2 text-ink-muted hover:text-ink rounded-md hover:bg-paper-tint transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Conversation Area */}
      <div className="flex-1 overflow-y-auto editorial-scroll px-6 py-6 space-y-6">
        {messages.length === 0 ? (
          <div className="py-4">
            <p className="font-serif text-xl text-ink leading-snug">
              What are you curious about today?
            </p>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
              Ask a question across disciplines, or select “Discuss in Chat” on any
              paper in the feed to bring its abstract into your thread.
            </p>

            <div className="mt-6">
              <p className="text-xs font-medium text-ink-subtle mb-3">
                Suggested starting questions
              </p>
              <div className="space-y-2">
                {SUGGESTED_INQUIRIES.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void handleSubmit(prompt)}
                    className="w-full text-left px-3.5 py-2.5 text-[13.5px] leading-snug text-ink bg-paper border border-rule rounded-md hover:border-lapis/40 hover:bg-lapis-soft/40 transition-colors duration-150 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((message) => {
            const isUser = message.role === 'user';

            return (
              <article
                key={message.id}
                className={
                  isUser
                    ? 'bg-paper border border-rule rounded-lg p-4'
                    : 'px-1'
                }
              >
                <div className="flex items-center justify-between gap-2 text-[11.5px] text-ink-subtle mb-2">
                  <span className="font-medium text-ink-muted">
                    {isUser ? 'You' : 'Cairn Inquiry'}
                  </span>
                  <time className="font-mono tabular-nums">{message.timestamp}</time>
                </div>

                {message.referencedArticleId && message.referencedArticleTitle && (
                  <button
                    type="button"
                    onClick={() => onOpenArticleById(message.referencedArticleId!)}
                    className="mb-2.5 inline-flex items-center gap-1.5 text-xs text-lapis hover:underline text-left cursor-pointer max-w-full"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{message.referencedArticleTitle}</span>
                  </button>
                )}

                <div
                  className={`text-[14px] leading-[1.68] whitespace-pre-line ${
                    message.isPreviewPlaceholder
                      ? 'text-ink-muted bg-paper-tint/70 border border-rule rounded-md px-3.5 py-3 text-[13px]'
                      : 'text-ink'
                  }`}
                >
                  {message.content}
                </div>
              </article>
            );
          })
        )}

        {isSending && (
          <div className="px-1">
            <div className="flex items-center justify-between gap-2 text-[11.5px] text-ink-subtle mb-2">
              <span className="font-medium text-ink-muted">Cairn Inquiry</span>
              <span className="font-mono">Responding</span>
            </div>
            <p className="text-sm text-ink-subtle">Preparing response...</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Composer Region */}
      <div className="px-5 py-4 border-t border-rule bg-paper shrink-0">
        {attachedArticle && (
          <div className="mb-3 flex items-center justify-between gap-3 px-3 py-2 bg-lapis-soft border border-lapis/20 rounded-md">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-3.5 h-3.5 text-lapis shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-lapis tabular-nums">
                  Context · {attachedArticle.accessionNumber}
                </p>
                <p className="text-xs font-medium text-ink truncate">
                  {attachedArticle.title}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClearAttachedArticle}
              aria-label="Remove attached article context"
              className="p-1 text-ink-muted hover:text-ink rounded transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit();
          }}
          className="border border-rule-strong rounded-lg bg-paper focus-within:border-lapis transition-colors duration-150"
        >
          <label htmlFor="inquiry-composer" className="sr-only">
            Ask a research question
          </label>
          <textarea
            id="inquiry-composer"
            ref={textareaRef}
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              attachedArticle
                ? 'Ask about this paper’s findings, methods, or implications...'
                : 'Ask about a study, concept, or cross-disciplinary question...'
            }
            className="w-full resize-none bg-transparent px-3.5 pt-3 pb-2 text-sm text-ink placeholder:text-ink-subtle focus:outline-none leading-relaxed"
          />

          <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-1">
            <span className="text-[11.5px] text-ink-subtle">
              Enter to send · Shift+Enter for new line
            </span>

            <button
              type="submit"
              disabled={!draft.trim() || isSending}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-lapis rounded-md hover:bg-lapis-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              Send
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent right sidebar */}
      <aside
        aria-label="Research inquiry chat"
        className="hidden lg:block lg:w-[410px] xl:w-[450px] shrink-0 border-l border-rule sticky top-16 h-[calc(100vh-4rem)]"
      >
        {sidebarBody}
      </aside>

      {/* Mobile / tablet slide-over drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 flex justify-end bg-ink/35 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Research inquiry chat"
          onClick={onCloseMobile}
        >
          <div
            className="w-full max-w-md h-full border-l border-rule shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarBody}
          </div>
        </div>
      )}
    </>
  );
}
