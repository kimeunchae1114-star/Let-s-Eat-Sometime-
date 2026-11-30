import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  CHAT_REPLY_OPTIONS,
  FRIEND_PROFILE,
  OPENING_MESSAGES,
  type ChatReplyOption,
} from '../data/guideContent';
import {ResilientImage} from './ResilientImage';

interface ChatPracticeProps {
  selectedReplyId: string | null;
  triedReplyIds: string[];
  onSelectReply: (replyId: string | null) => void;
  onContinueToExpressions: () => void;
}

export function ChatPractice({
  selectedReplyId,
  triedReplyIds,
  onSelectReply,
  onContinueToExpressions,
}: ChatPracticeProps) {
  const [isTyping, setIsTyping] = useState(false);

  const selectedOption: ChatReplyOption | undefined = CHAT_REPLY_OPTIONS.find(
    (opt) => opt.id === selectedReplyId
  );

  const handleChooseOption = (optionId: string) => {
    setIsTyping(true);
    onSelectReply(optionId);
    window.setTimeout(() => {
      setIsTyping(false);
    }, 320);
  };

  const getFeedbackStyle = (outcomeType: ChatReplyOption['outcomeType']) => {
    switch (outcomeType) {
      case 'optimal':
        return {
          container: 'bg-emerald-50 border-emerald-200 text-emerald-950',
          iconColor: 'text-emerald-700',
          Icon: CheckCircle2,
        };
      case 'cautious':
        return {
          container: 'bg-amber-50 border-amber-200 text-amber-950',
          iconColor: 'text-amber-700',
          Icon: AlertCircle,
        };
      case 'redirect':
        return {
          container: 'bg-peach-100 border-peach-300 text-espresso-900',
          iconColor: 'text-coral-700',
          Icon: Sparkles,
        };
    }
  };

  return (
    <section aria-labelledby="chat-heading" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left column: Prompt & reply options */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div>
            <p className="text-xs font-semibold text-coral-700 tracking-wide mb-2">
              Part 2 of 3 · Reply Practice
            </p>
            <h1
              id="chat-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-espresso-900 leading-tight"
            >
              Your turn to text Jisoo back
            </h1>
            <p className="mt-3 text-base text-espresso-700 leading-relaxed">
              Jisoo just messaged you after lecture! Read her texts, pick one of the 3 replies below, and see how she reacts.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-espresso-500">
              <span>Choose a reply to test</span>
              <span className="tabular-nums">
                {triedReplyIds.length} of {CHAT_REPLY_OPTIONS.length} tried
              </span>
            </div>

            {CHAT_REPLY_OPTIONS.map((option) => {
              const isSelected = option.id === selectedReplyId;
              const wasTried = triedReplyIds.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleChooseOption(option.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer min-h-[64px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600 ${
                    isSelected
                      ? 'bg-peach-100 border-coral-600 text-espresso-900'
                      : 'bg-white hover:bg-cream-100 border-cream-200 text-espresso-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-coral-700">
                      Option {option.label} · {option.toneTag}
                    </span>
                    {wasTried && (
                      <span className="text-xs font-medium text-espresso-500">
                        {isSelected ? 'Active' : 'Tried'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-espresso-900">
                    &ldquo;{option.userMessage}&rdquo;
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Phone-style chat window + live feedback */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="rounded-3xl bg-white border border-cream-200 shadow-sm overflow-hidden">
            {/* Chat header */}
            <div className="px-5 py-4 bg-peach-100/60 border-b border-cream-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full overflow-hidden border border-peach-300 shrink-0 bg-peach-100">
                  <ResilientImage
                    src={FRIEND_PROFILE.avatarUrl}
                    alt={FRIEND_PROFILE.avatarAlt}
                    fallbackLabel="JK"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-espresso-900 truncate">
                    {FRIEND_PROFILE.name}
                  </p>
                  <p className="text-xs text-espresso-500 truncate">
                    {FRIEND_PROFILE.role}
                  </p>
                </div>
              </div>

              {selectedReplyId && (
                <button
                  type="button"
                  onClick={() => onSelectReply(null)}
                  className="min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-semibold text-espresso-700 hover:bg-white/80 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-coral-600"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {/* Chat message area */}
            <div className="p-5 bg-cream-50/70 flex flex-col gap-3.5 min-h-[290px]">
              <p className="text-[11px] font-medium text-espresso-500 text-center">
                Today
              </p>

              {/* Jisoo's opening messages */}
              {OPENING_MESSAGES.map((msg) => (
                <div key={msg.id} className="flex items-end gap-2 max-w-[85%]">
                  <div className="rounded-2xl rounded-bl-md bg-white border border-cream-200 px-4 py-2.5 text-sm text-espresso-900 leading-relaxed">
                    {msg.text}
                  </div>
                  <span className="text-[11px] text-espresso-500 shrink-0 tabular-nums">
                    {msg.time}
                  </span>
                </div>
              ))}

              {/* Selected user reply + friend follow-up */}
              <AnimatePresence mode="wait">
                {selectedOption ? (
                  <motion.div
                    key={selectedOption.id}
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.18}}
                    className="flex flex-col gap-3.5 mt-1"
                  >
                    {/* User message */}
                    <div className="flex items-end justify-end gap-2 ml-auto max-w-[85%]">
                      <span className="text-[11px] text-espresso-500 shrink-0 tabular-nums">
                        12:15 PM
                      </span>
                      <div className="rounded-2xl rounded-br-md bg-coral-600 text-white px-4 py-2.5 text-sm leading-relaxed">
                        {selectedOption.userMessage}
                      </div>
                    </div>

                    {/* Friend's reaction */}
                    {isTyping ? (
                      <div className="flex items-center gap-2 max-w-[70%]">
                        <div className="rounded-2xl rounded-bl-md bg-white border border-cream-200 px-4 py-2.5 text-xs text-espresso-500">
                          Jisoo is typing...
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        initial={{opacity: 0, y: 6}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.18}}
                        className="flex items-end gap-2 max-w-[85%]"
                      >
                        <div className="rounded-2xl rounded-bl-md bg-white border border-cream-200 px-4 py-2.5 text-sm text-espresso-900 leading-relaxed">
                          {selectedOption.friendReply}
                        </div>
                        <span className="text-[11px] text-espresso-500 shrink-0 tabular-nums">
                          {selectedOption.friendReplyTime}
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                ) : (
                  <div className="mt-auto pt-6 text-center">
                    <p className="text-xs text-espresso-500">
                      Tap Option A, B, or C to send your reply to Jisoo.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Cultural Feedback Panel */}
          <AnimatePresence mode="wait">
            {selectedOption && !isTyping && (
              <motion.div
                key={`feedback-${selectedOption.id}`}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0}}
                transition={{duration: 0.18}}
                className="flex flex-col gap-4"
              >
                {(() => {
                  const style = getFeedbackStyle(selectedOption.outcomeType);
                  const StatusIcon = style.Icon;
                  return (
                    <div className={`rounded-2xl border p-5 ${style.container}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <StatusIcon
                          className={`w-5 h-5 shrink-0 ${style.iconColor}`}
                          aria-hidden="true"
                        />
                        <h2 className="font-display text-lg font-bold">
                          {selectedOption.outcomeHeading}
                        </h2>
                      </div>
                      <p className="text-sm leading-relaxed opacity-95">
                        {selectedOption.culturalNote}
                      </p>
                    </div>
                  );
                })()}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-espresso-500">
                    Try another option to compare reactions, or move on!
                  </span>
                  <button
                    type="button"
                    onClick={onContinueToExpressions}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-coral-600 hover:bg-coral-700 text-white text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Review 3 expressions</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
