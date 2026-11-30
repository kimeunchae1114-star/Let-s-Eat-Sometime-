/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {BookOpen, Layers, MessageCircle, RotateCcw} from 'lucide-react';
import {ChatPractice} from './components/ChatPractice';
import {ExpressionCards} from './components/ExpressionCards';
import {StoryCards} from './components/StoryCards';
import {ENGLISH_EXPRESSIONS, STORY_CARDS} from './data/guideContent';

type ActiveTab = 'stories' | 'chat' | 'expressions';

const NAV_ITEMS: Array<{
  id: ActiveTab;
  desktopLabel: string;
  mobileLabel: string;
  Icon: typeof Layers;
}> = [
  {
    id: 'stories',
    desktopLabel: 'Story Cards',
    mobileLabel: 'Stories',
    Icon: Layers,
  },
  {
    id: 'chat',
    desktopLabel: 'Reply Practice',
    mobileLabel: 'Chat Reply',
    Icon: MessageCircle,
  },
  {
    id: 'expressions',
    desktopLabel: 'Expressions',
    mobileLabel: 'Phrases',
    Icon: BookOpen,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('stories');
  const [storyIndex, setStoryIndex] = useState(0);
  const [visitedStories, setVisitedStories] = useState<number[]>([0]);
  const [selectedReplyId, setSelectedReplyId] = useState<string | null>(null);
  const [triedReplyIds, setTriedReplyIds] = useState<string[]>([]);
  const [reviewedExpressionIds, setReviewedExpressionIds] = useState<string[]>([]);

  const handleSelectStory = (index: number) => {
    setStoryIndex(index);
    setVisitedStories((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const handleSelectReply = (replyId: string | null) => {
    setSelectedReplyId(replyId);
    if (replyId) {
      setTriedReplyIds((prev) => (prev.includes(replyId) ? prev : [...prev, replyId]));
    }
  };

  const handleToggleReviewed = (id: string) => {
    setReviewedExpressionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRestartAll = () => {
    setActiveTab('stories');
    setStoryIndex(0);
    setVisitedStories([0]);
    setSelectedReplyId(null);
    setTriedReplyIds([]);
    setReviewedExpressionIds([]);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSwitchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const storiesCompleted = visitedStories.length === STORY_CARDS.length;
  const chatCompleted = triedReplyIds.length > 0;

  return (
    <div className="min-h-screen bg-cream-50 text-espresso-900 flex flex-col">
      {/* Top Bar: 3-zone contract on desktop, compact non-sticky header on mobile */}
      <header className="border-b border-cream-200 bg-cream-50/95 md:sticky md:top-0 md:z-30 md:backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSwitchTab('stories')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-espresso-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral-600 rounded-md"
          >
            Let&rsquo;s Eat Sometime?
          </button>

          {/* Zone 2: Concise single-line nav links (Desktop) */}
          <nav
            aria-label="Guide sections"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral-600 ${
                    isActive
                      ? 'text-coral-700 border-coral-600'
                      : 'text-espresso-700 border-transparent hover:text-espresso-900 hover:border-peach-300'
                  }`}
                >
                  {item.desktopLabel}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary utility action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleRestartAll}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-peach-100 hover:bg-peach-200 text-xs sm:text-sm font-semibold text-espresso-900 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Start over</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 md:pb-14">
        {activeTab === 'stories' && (
          <StoryCards
            currentIndex={storyIndex}
            visitedIndices={visitedStories}
            onSelectIndex={handleSelectStory}
            onContinueToChat={() => handleSwitchTab('chat')}
          />
        )}

        {activeTab === 'chat' && (
          <ChatPractice
            selectedReplyId={selectedReplyId}
            triedReplyIds={triedReplyIds}
            onSelectReply={handleSelectReply}
            onContinueToExpressions={() => handleSwitchTab('expressions')}
          />
        )}

        {activeTab === 'expressions' && (
          <ExpressionCards
            reviewedIds={reviewedExpressionIds}
            onToggleReviewed={handleToggleReviewed}
            storiesCompleted={storiesCompleted}
            chatCompleted={chatCompleted}
            onRestartAll={handleRestartAll}
          />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-cream-200 py-5 px-8 text-xs text-espresso-500">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span>Let&rsquo;s Eat Sometime? · Campus Cultural Field Guide</span>
          <span className="tabular-nums">
            {visitedStories.length}/{STORY_CARDS.length} stories · {triedReplyIds.length}/3 replies tested · {reviewedExpressionIds.length}/{ENGLISH_EXPRESSIONS.length} phrases
          </span>
        </div>
      </footer>

      {/* Mobile Fixed Thumb-Zone Bottom Tab Bar (under 15% mobile viewport height) */}
      <nav
        aria-label="Mobile guide navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-cream-200"
      >
        <div className="grid grid-cols-3 items-center h-16 px-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-coral-600 ${
                  isActive
                    ? 'text-coral-700 font-semibold'
                    : 'text-espresso-500 hover:text-espresso-900 font-medium'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
                  aria-hidden="true"
                />
                <span className="text-[11px] leading-none whitespace-nowrap">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
