import type { ChatApiHandler, ChatMessage, ChatRequestPayload, ChatResponsePayload } from '../types/research';

/**
 * Starter conversation illustrating how curious readers explore research articles
 * and interdisciplinary questions inside the Cairn Review inquiry sidebar.
 */
export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-welcome-1',
    role: 'user',
    content:
      'I just read the abstract on alkaline carbonate spires along the Mid-Atlantic Ridge. Why is a natural pH gradient across a mineral wall considered so important for early chemistry?',
    timestamp: '10:14',
    referencedArticleId: 'art-hydrothermal-gradients',
    referencedArticleTitle:
      'Alkaline Carbonate Spires as Prebiotic Proton Engines Along the Mid-Atlantic Ridge',
  },
  {
    id: 'msg-welcome-2',
    role: 'assistant',
    content:
      'Every living cell powers its metabolism using a proton gradient across a thin membrane—essentially a tiny biological battery. What makes Lindqvist et al.’s measurements compelling is that porous seafloor chimneys generate a comparable 240 mV electrical potential geologically, without needing enzymes or lipid membranes first.\n\nIn effect, the mineral pores act as a ready-made scaffold where dissolved hydrogen and carbon dioxide can react continuously into simple organic molecules like formate and acetate.',
    timestamp: '10:14',
    referencedArticleId: 'art-hydrothermal-gradients',
    referencedArticleTitle:
      'Alkaline Carbonate Spires as Prebiotic Proton Engines Along the Mid-Atlantic Ridge',
  },
  {
    id: 'msg-welcome-3',
    role: 'user',
    content:
      'That connects surprisingly well with the East Antarctic ice core study—both rely on reading tiny chemical boundaries to reconstruct distant eras. What else is worth asking about today?',
    timestamp: '10:16',
  },
];

export const SUGGESTED_INQUIRIES: string[] = [
  'How do waking hippocampal replays differ from sleep consolidation?',
  'Explain why the Mid-Pleistocene glacial cycle shifted from 41k to 100k years.',
  'What does Faraday rotation reveal about repeating fast radio bursts?',
  'Compare the experimental rigor in Ibn al-Haytham’s optical marginalia.',
];

/**
 * Pluggable chat API adapter.
 *
 * Replace `activeChatHandler` (or pass a custom handler into `sendChatInquiry`)
 * once your backend API endpoint is ready. The UI layer already passes full
 * conversation history and optional attached paper context via `ChatRequestPayload`.
 */
const frontendPreviewHandler: ChatApiHandler = async (
  payload: ChatRequestPayload
): Promise<ChatResponsePayload> => {
  await new Promise((resolve) => window.setTimeout(resolve, 420));

  const contextNote = payload.attachedArticle
    ? ` with context from "${payload.attachedArticle.title}" (${payload.attachedArticle.accessionNumber})`
    : '';

  return {
    reply: `Your inquiry has been captured in the frontend thread${contextNote}. Connect your chat API endpoint in src/services/chatAdapter.ts to stream live research responses here.`,
    referencedArticleId: payload.attachedArticle?.id,
    referencedArticleTitle: payload.attachedArticle?.title,
    isPreviewPlaceholder: true,
  };
};

let activeChatHandler: ChatApiHandler = frontendPreviewHandler;

export function registerChatApiHandler(handler: ChatApiHandler): void {
  activeChatHandler = handler;
}

export async function sendChatInquiry(
  payload: ChatRequestPayload
): Promise<ChatResponsePayload> {
  return activeChatHandler(payload);
}
