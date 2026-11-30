import {useState} from 'react';
import {AnimatePresence, motion, type PanInfo} from 'motion/react';
import {ArrowLeft, ArrowRight, CheckCircle2, Hand, MessageCircle} from 'lucide-react';
import {STORY_CARDS} from '../data/guideContent';
import {ResilientImage} from './ResilientImage';

interface StoryCardsProps {
  currentIndex: number;
  visitedIndices: number[];
  onSelectIndex: (index: number) => void;
  onContinueToChat: () => void;
}

const SWIPE_CONFIDENCE_THRESHOLD = 4500;

export function StoryCards({
  currentIndex,
  visitedIndices,
  onSelectIndex,
  onContinueToChat,
}: StoryCardsProps) {
  const [direction, setDirection] = useState(1);

  const activeCard = STORY_CARDS[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === STORY_CARDS.length - 1;
  const allVisited = visitedIndices.length === STORY_CARDS.length;

  const goTo = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= STORY_CARDS.length || nextIndex === currentIndex) {
      return;
    }
    setDirection(nextIndex > currentIndex ? 1 : -1);
    onSelectIndex(nextIndex);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipePower = Math.abs(info.offset.x) * info.velocity.x;
    if (info.offset.x < -55 || swipePower < -SWIPE_CONFIDENCE_THRESHOLD) {
      if (!isLast) goTo(currentIndex + 1);
    } else if (info.offset.x > 55 || swipePower > SWIPE_CONFIDENCE_THRESHOLD) {
      if (!isFirst) goTo(currentIndex - 1);
    }
  };

  return (
    <section aria-labelledby="stories-heading" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left column on desktop: Context & step list */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <p className="text-xs font-semibold text-coral-700 tracking-wide mb-2">
              Part 1 of 3 · Quick Story Deck
            </p>
            <h1
              id="stories-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-espresso-900 leading-tight"
            >
              Why Koreans say &ldquo;Let&rsquo;s eat sometime&rdquo;
            </h1>
            <p className="mt-3 text-base text-espresso-700 leading-relaxed">
              Got invited to a meal without a date or time? Swipe through these 3 quick cards to decode the warmest campus greeting in Korea.
            </p>
          </div>

          {/* Desktop interactive chapter selector */}
          <div className="hidden lg:flex flex-col gap-2 pt-2" role="tablist" aria-label="Story card chapters">
            {STORY_CARDS.map((card, idx) => {
              const isActive = idx === currentIndex;
              const isSeen = visitedIndices.includes(idx);
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goTo(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl transition-colors flex items-center justify-between gap-3 cursor-pointer min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600 ${
                    isActive
                      ? 'bg-peach-100 text-espresso-900 border border-peach-300'
                      : 'bg-white/70 hover:bg-peach-100/50 text-espresso-700 border border-cream-200'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-espresso-500 block tabular-nums">
                      0{card.stepNumber}
                    </span>
                    <span className="text-sm font-semibold block truncate">
                      {card.title}
                    </span>
                  </div>
                  {isSeen && (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-coral-600' : 'text-emerald-700'
                      }`}
                      aria-label="Read"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Swipe hint */}
          <div className="flex items-center gap-2 text-xs text-espresso-500">
            <Hand className="w-4 h-4 text-coral-600 shrink-0" aria-hidden="true" />
            <span>Swipe left or right on the card, or tap Next below.</span>
          </div>
        </div>

        {/* Right column: Swipeable card stage */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative w-full max-w-xl">
            {/* Subtle stacked card backing for tactile depth */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 -bottom-2.5 top-4 rounded-3xl bg-peach-200/70 border border-peach-300/60"
            />

            <div className="relative overflow-hidden rounded-3xl bg-white border border-cream-200 shadow-sm">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.article
                  key={activeCard.id}
                  custom={direction}
                  initial={{opacity: 0, x: direction > 0 ? 48 : -48}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: direction > 0 ? -48 : 48}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                  drag="x"
                  dragConstraints={{left: 0, right: 0}}
                  dragElastic={0.35}
                  onDragEnd={handleDragEnd}
                  className="cursor-grab active:cursor-grabbing select-none touch-pan-y"
                >
                  <div className="aspect-[4/3] w-full bg-cream-100 overflow-hidden">
                    <ResilientImage
                      src={activeCard.imageUrl}
                      alt={activeCard.imageAlt}
                      fallbackLabel={activeCard.title}
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  </div>

                  <div className="p-5 sm:p-7 flex flex-col gap-4">
                    <div className="text-xs font-semibold text-coral-700 tabular-nums">
                      {activeCard.kicker}
                    </div>

                    <h2 className="font-display text-2xl sm:text-[26px] font-bold text-espresso-900 leading-snug">
                      {activeCard.title}
                    </h2>

                    <p className="text-[15px] sm:text-base text-espresso-700 leading-relaxed">
                      {activeCard.body}
                    </p>

                    <div className="rounded-2xl bg-peach-100/70 p-4 border border-peach-200">
                      <p className="text-xs font-semibold text-coral-700 mb-1">
                        Quick takeaway
                      </p>
                      <p className="text-sm font-medium text-espresso-900 leading-relaxed">
                        {activeCard.takeaway}
                      </p>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          {/* Card controls & step dots */}
          <div className="w-full max-w-xl mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goTo(currentIndex - 1)}
              disabled={isFirst}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-cream-200 bg-white text-sm font-semibold text-espresso-900 flex items-center gap-2 hover:bg-cream-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2" aria-label="Card progress">
              {STORY_CARDS.map((card, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Go to story card ${idx + 1}`}
                    aria-current={isActive ? 'step' : undefined}
                    className="min-w-[32px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-coral-600 rounded-lg"
                  >
                    <span
                      className={`h-2.5 rounded-full transition-all ${
                        isActive
                          ? 'w-7 bg-coral-600'
                          : visitedIndices.includes(idx)
                          ? 'w-2.5 bg-peach-300'
                          : 'w-2.5 bg-cream-200'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {!isLast ? (
              <button
                type="button"
                onClick={() => goTo(currentIndex + 1)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-coral-600 hover:bg-coral-700 text-white text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
              >
                <span>Next card</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onContinueToChat}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-coral-600 hover:bg-coral-700 text-white text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Try chat</span>
              </button>
            )}
          </div>

          {allVisited && !isLast && (
            <div className="w-full max-w-xl mt-4 flex justify-end">
              <button
                type="button"
                onClick={onContinueToChat}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold text-coral-700 hover:text-coral-600 underline underline-offset-4 cursor-pointer"
              >
                Jump to Reply Practice
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
