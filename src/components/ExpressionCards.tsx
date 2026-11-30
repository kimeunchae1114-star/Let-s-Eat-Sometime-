import {useState} from 'react';
import {Check, CheckCircle2, Copy, RotateCcw} from 'lucide-react';
import {ENGLISH_EXPRESSIONS} from '../data/guideContent';

interface ExpressionCardsProps {
  reviewedIds: string[];
  onToggleReviewed: (id: string) => void;
  storiesCompleted: boolean;
  chatCompleted: boolean;
  onRestartAll: () => void;
}

export function ExpressionCards({
  reviewedIds,
  onToggleReviewed,
  storiesCompleted,
  chatCompleted,
  onRestartAll,
}: ExpressionCardsProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, phrase: string) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const allExpressionsReviewed = reviewedIds.length === ENGLISH_EXPRESSIONS.length;
  const allStepsDone = storiesCompleted && chatCompleted && allExpressionsReviewed;

  return (
    <section aria-labelledby="expressions-heading" className="w-full">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-coral-700 tracking-wide mb-2">
            Part 3 of 3 · Pocket Phrasebook
          </p>
          <h1
            id="expressions-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-espresso-900 leading-tight"
          >
            3 English expressions to reply with ease
          </h1>
          <p className="mt-3 text-base text-espresso-700 leading-relaxed">
            Want to match that same friendly energy in English? Keep these 3 natural phrases handy for your next hallway chat.
          </p>
        </div>

        <div className="text-sm font-semibold text-espresso-700 tabular-nums shrink-0">
          {reviewedIds.length} of {ENGLISH_EXPRESSIONS.length} reviewed
        </div>
      </div>

      {/* 3 Expression Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ENGLISH_EXPRESSIONS.map((item) => {
          const isReviewed = reviewedIds.includes(item.id);
          const isCopied = copiedId === item.id;

          return (
            <article
              key={item.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between gap-5 transition-colors ${
                isReviewed
                  ? 'bg-peach-100/60 border-peach-300'
                  : 'bg-white border-cream-200 shadow-sm'
              }`}
            >
              <div className="flex flex-col gap-4">
                {/* Unboxed metadata */}
                <div className="flex items-center gap-2 text-xs font-semibold text-coral-700">
                  <span>{item.indexLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.vibe}</span>
                </div>

                <h2 className="font-display text-2xl font-bold text-espresso-900 leading-snug">
                  &ldquo;{item.phrase}&rdquo;
                </h2>

                <div>
                  <p className="text-xs font-semibold text-espresso-500 mb-1">
                    When to use it
                  </p>
                  <p className="text-sm text-espresso-700 leading-relaxed">
                    {item.whenToUse}
                  </p>
                </div>

                <div className="rounded-2xl bg-cream-50 border border-cream-200 p-4">
                  <p className="text-xs font-semibold text-espresso-500 mb-1">
                    Try saying
                  </p>
                  <p className="text-sm font-medium text-espresso-900 leading-relaxed">
                    &ldquo;{item.exampleLine}&rdquo;
                  </p>
                </div>

                <p className="text-xs text-espresso-700 leading-relaxed">
                  {item.whyItWorks}
                </p>
              </div>

              {/* Action row */}
              <div className="pt-2 border-t border-cream-200 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.phrase)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-cream-200 bg-white hover:bg-cream-100 text-xs font-semibold text-espresso-900 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-coral-600"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy phrase</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleReviewed(item.id)}
                  aria-pressed={isReviewed}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-coral-600 ${
                    isReviewed
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : 'bg-coral-600 text-white hover:bg-coral-700'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isReviewed ? 'Reviewed' : 'Got it'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Warm completion card */}
      {allExpressionsReviewed && (
        <div className="mt-8 rounded-3xl bg-peach-100 border border-peach-300 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-coral-700 mb-1">
              {allStepsDone ? 'All 3 parts complete' : 'Phrasebook reviewed'}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-espresso-900">
              You&rsquo;re ready for your next campus hello!
            </h3>
            <p className="mt-1.5 text-sm text-espresso-700 leading-relaxed">
              Next time a Korean friend says &ldquo;Let&rsquo;s grab a meal sometime,&rdquo; you&rsquo;ll know it&rsquo;s pure warmth—and exactly how to bounce that good energy right back.
            </p>
          </div>

          <button
            type="button"
            onClick={onRestartAll}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white hover:bg-cream-50 border border-peach-300 text-sm font-semibold text-espresso-900 flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-coral-600"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Start guide over</span>
          </button>
        </div>
      )}
    </section>
  );
}
