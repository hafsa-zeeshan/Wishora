import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/content';

interface QuizSectionProps {
  onQuizFinish: (score: number) => void;
}

export function QuizSection({ onQuizFinish }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentIndex];
  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (selectedOption !== null ? 1 : 0)) / total) * 100);

  const handleChoose = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= total) {
      setFinished(true);
      onQuizFinish(score);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleReplay = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getScoreSummary = () => {
    if (score === total) {
      return '5/5 — Main character energy! Pour a victory cup of chai and send a wish.';
    }
    if (score >= 4) {
      return 'Almost flawless! You definitely pass the 2027 chai-table vibe check.';
    }
    if (score >= 2) {
      return 'Cute effort! You picked up a few fun facts to drop at midnight.';
    }
    return 'Cozy warm-up round! Tap replay and claim your bragging rights.';
  };

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="relative scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8 bg-[#080c27]/70"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#92ebda]">
            MIDNIGHT VIBE CHECK
          </p>
          <h2
            id="quiz-heading"
            className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#f7f3e9] text-balance"
          >
            5-question 2027 quiz
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#b8bee0]">
            A cute mix of Pakistani winter nostalgia, Urdu warmth, and 2027 midnight fun.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/12 bg-gradient-to-b from-[#131a47]/92 to-[#0d1233]/95 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.34)]">
          {/* Progress header & bar */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-[#c3c8e6]">
            <span>{finished ? 'Quiz complete' : `Question ${currentIndex + 1} of ${total}`}</span>
            <span className="tabular-nums font-medium text-[#ffe399]">
              Score: {score} / {total}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
            aria-label="Quiz progress"
            className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#49d3b8] via-[#9e75ff] to-[#f5c451] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {finished ? (
            <div className="mt-8 text-center py-4">
              <p className="font-display text-5xl sm:text-6xl font-semibold text-[#ffe399] tabular-nums">
                {score} / {total}
              </p>
              <p className="mt-4 text-base sm:text-lg text-[#f7f3e9] leading-relaxed max-w-md mx-auto">
                {getScoreSummary()}
              </p>
              <button
                type="button"
                onClick={handleReplay}
                className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#f5c451] px-7 py-2.5 text-sm font-semibold text-[#080b24] hover:bg-[#ffe399] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play again</span>
              </button>
            </div>
          ) : (
            <div className="mt-7">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#f7f3e9] leading-snug">
                {question.question}
              </h3>

              <div className="mt-6 flex flex-col gap-3">
                {question.options.map((option, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === question.correctIndex;

                  let styleClasses =
                    'border-white/14 bg-white/5 text-[#e9ecfa] hover:border-[#f5c451]/55 hover:bg-white/10';

                  if (isAnswered) {
                    if (isCorrect) {
                      styleClasses = 'border-[#49d3b8] bg-[#49d3b8]/16 text-[#f7fffc]';
                    } else if (isSelected && !isCorrect) {
                      styleClasses = 'border-[#f27d6b] bg-[#f27d6b]/18 text-[#fff3f0]';
                    } else {
                      styleClasses = 'border-white/8 bg-white/3 text-[#8f96be]';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleChoose(idx)}
                      className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm sm:text-base font-medium transition-all ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClasses}`}
                    >
                      <span>{option}</span>
                      {isAnswered && isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#49d3b8] shrink-0">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#ffac99] shrink-0">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Not quite</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-6 rounded-2xl border border-white/12 bg-white/5 p-4 text-sm text-[#d9def5] leading-relaxed">
                  <p>
                    <span className="font-semibold text-[#ffe399]">Fun fact: </span>
                    {question.fact}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f5c451] px-6 py-2 text-sm font-semibold text-[#080b24] hover:bg-[#ffe399] transition-colors cursor-pointer"
                  >
                    <span>{currentIndex + 1 >= total ? 'See my score' : 'Next question'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
