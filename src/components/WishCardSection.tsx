import { useState } from 'react';
import { Check, Download, Link2, MailOpen, Share2 } from 'lucide-react';
import { CARD_THEMES, WISH_STARTERS, type CardThemeId } from '../data/content';
import { downloadWishCardPng } from '../utils/exportCardPng';
import {
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  buildWishUrl,
  copyTextSafely,
  type WishPayload,
} from '../utils/wishEncoding';
import { WishCardPreview } from './WishCardPreview';

interface WishCardSectionProps {
  onPreviewEnvelope: (payload: WishPayload) => void;
  onCardAction: () => void;
}

interface FormErrors {
  recipient?: string;
  sender?: string;
  message?: string;
}

export function WishCardSection({ onPreviewEnvelope, onCardAction }: WishCardSectionProps) {
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [theme, setTheme] = useState<CardThemeId>('aurora-night');
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const validate = (): WishPayload | null => {
    const nextErrors: FormErrors = {};
    const cleanRecipient = recipient.trim();
    const cleanSender = sender.trim();
    const cleanMessage = message.trim();

    if (!cleanRecipient) {
      nextErrors.recipient = 'Please enter the recipient’s name.';
    }
    if (!cleanSender) {
      nextErrors.sender = 'Please enter your name.';
    }
    if (!cleanMessage) {
      nextErrors.message = 'Please write a short New Year wish.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback(null);
      return null;
    }

    return {
      recipient: cleanRecipient.slice(0, MAX_NAME_LENGTH),
      sender: cleanSender.slice(0, MAX_NAME_LENGTH),
      message: cleanMessage.slice(0, MAX_MESSAGE_LENGTH),
      theme,
    };
  };

  const showTempFeedback = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => {
      setFeedback((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  const handleCopyLink = async () => {
    const payload = validate();
    if (!payload) return;
    const url = buildWishUrl(payload);
    const ok = await copyTextSafely(url);
    if (ok) {
      setCopiedLink(true);
      onCardAction();
      showTempFeedback('Wish link copied! Anyone opening it sees an animated envelope.');
      window.setTimeout(() => setCopiedLink(false), 2600);
    } else {
      showTempFeedback('Could not copy automatically. Please check browser clipboard permissions.');
    }
  };

  const handlePreviewEnvelope = () => {
    const payload = validate();
    if (!payload) return;
    onPreviewEnvelope(payload);
  };

  const handleDownloadPng = () => {
    const payload = validate();
    if (!payload) return;
    downloadWishCardPng(payload);
    onCardAction();
    showTempFeedback('Your 2027 wish card PNG is downloading.');
  };

  const currentShareUrl = buildWishUrl({
    recipient: recipient.trim() || 'Dear Friend',
    sender: sender.trim() || 'A Friend',
    message: message.trim() || 'Wishing you a joyful and bright 2027! ✨',
    theme,
  });

  const shareText = `✨ I made a New Year 2027 wish card for ${
    recipient.trim() || 'you'
  }! Open your animated envelope here:\n${currentShareUrl}`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const linkedInHref = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(
    shareText
  )}`;

  const handleShareClick = (e: React.MouseEvent<HTMLAnchorElement>, platform: string) => {
    const payload = validate();
    if (!payload) {
      e.preventDefault();
      return;
    }
    void copyTextSafely(buildWishUrl(payload));
    onCardAction();
    showTempFeedback(`Opening ${platform} share — your wish link is ready too.`);
  };

  return (
    <section
      id="wish-card"
      aria-labelledby="wish-card-heading"
      className="relative scroll-mt-20 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#ffe399]">
            SEND A PERSONAL WISH
          </p>
          <h2
            id="wish-card-heading"
            className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#f7f3e9] text-balance"
          >
            Wish card creator
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#b8bee0]">
            Write in English, Urdu, or with emojis. Your link opens as an animated envelope—no account needed.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Creator Form */}
          <div className="lg:col-span-6 rounded-3xl border border-white/12 bg-[#0f1538]/90 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="wish-recipient"
                    className="block text-sm font-medium text-[#e7eaf8] mb-2"
                  >
                    Recipient name
                  </label>
                  <input
                    id="wish-recipient"
                    type="text"
                    value={recipient}
                    maxLength={MAX_NAME_LENGTH}
                    dir="auto"
                    placeholder="e.g., Ayesha"
                    onChange={(e) => {
                      setRecipient(e.target.value);
                      if (errors.recipient) setErrors((prev) => ({ ...prev, recipient: undefined }));
                    }}
                    aria-invalid={Boolean(errors.recipient)}
                    aria-describedby={errors.recipient ? 'recipient-error' : undefined}
                    className={`w-full min-h-[46px] rounded-xl border bg-[#090d26] px-4 py-2.5 text-sm sm:text-base text-[#f7f3e9] placeholder-[#7981ab] transition-colors focus:border-[#f5c451] ${
                      errors.recipient ? 'border-[#f27d6b]' : 'border-white/15'
                    }`}
                  />
                  {errors.recipient && (
                    <p id="recipient-error" className="mt-1.5 text-xs text-[#ffac99]">
                      {errors.recipient}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="wish-sender"
                    className="block text-sm font-medium text-[#e7eaf8] mb-2"
                  >
                    Your name
                  </label>
                  <input
                    id="wish-sender"
                    type="text"
                    value={sender}
                    maxLength={MAX_NAME_LENGTH}
                    dir="auto"
                    placeholder="e.g., Hafsa"
                    onChange={(e) => {
                      setSender(e.target.value);
                      if (errors.sender) setErrors((prev) => ({ ...prev, sender: undefined }));
                    }}
                    aria-invalid={Boolean(errors.sender)}
                    aria-describedby={errors.sender ? 'sender-error' : undefined}
                    className={`w-full min-h-[46px] rounded-xl border bg-[#090d26] px-4 py-2.5 text-sm sm:text-base text-[#f7f3e9] placeholder-[#7981ab] transition-colors focus:border-[#f5c451] ${
                      errors.sender ? 'border-[#f27d6b]' : 'border-white/15'
                    }`}
                  />
                  {errors.sender && (
                    <p id="sender-error" className="mt-1.5 text-xs text-[#ffac99]">
                      {errors.sender}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="wish-message" className="text-sm font-medium text-[#e7eaf8]">
                    Your 2027 message
                  </label>
                  <span
                    className={`text-xs tabular-nums ${
                      message.length >= MAX_MESSAGE_LENGTH ? 'text-[#ffac99]' : 'text-[#9ea6cf]'
                    }`}
                  >
                    {message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="wish-message"
                  rows={4}
                  value={message}
                  maxLength={MAX_MESSAGE_LENGTH}
                  dir="auto"
                  placeholder="Write something warm for 2027 — emojis and Urdu work too!"
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`w-full rounded-xl border bg-[#090d26] px-4 py-3 text-sm sm:text-base text-[#f7f3e9] placeholder-[#7981ab] leading-relaxed font-urdu-safe transition-colors focus:border-[#f5c451] resize-none ${
                    errors.message ? 'border-[#f27d6b]' : 'border-white/15'
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-[#ffac99]">
                    {errors.message}
                  </p>
                )}

                {/* Quick starter chips */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#9ea6cf]">Quick ideas:</span>
                  {WISH_STARTERS.map((starter) => (
                    <button
                      key={starter.label}
                      type="button"
                      onClick={() => {
                        setMessage(starter.message.slice(0, MAX_MESSAGE_LENGTH));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-xs font-medium text-[#d7dcf4] hover:border-[#f5c451]/45 hover:text-[#ffe399] transition-colors cursor-pointer"
                    >
                      {starter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Card Theme Selector */}
              <div>
                <p className="text-sm font-medium text-[#e7eaf8] mb-2.5">Choose a theme</p>
                <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Card theme">
                  {CARD_THEMES.map((item) => {
                    const active = theme === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setTheme(item.id)}
                        className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#f5c451] bg-white/10'
                            : 'border-white/12 bg-white/4 hover:border-white/28'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-9 w-9 shrink-0 rounded-lg bg-gradient-to-br ${item.previewClass} border border-white/20`}
                        />
                        <span className="min-w-0">
                          <span className="block text-xs sm:text-sm font-semibold text-[#f7f3e9] truncate">
                            {item.name}
                          </span>
                          <span className="block text-[11px] text-[#aeb5db] truncate">
                            {item.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Card Actions */}
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-[#f5c451] px-6 py-2.5 text-sm font-semibold text-[#080b24] hover:bg-[#ffe399] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" aria-hidden="true" />
                      <span>Copy wish link</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-full border border-white/22 bg-white/7 px-5 py-2.5 text-sm font-medium text-[#f7f3e9] hover:bg-white/14 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download card</span>
                </button>

                <button
                  type="button"
                  onClick={handlePreviewEnvelope}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#f5c451]/40 bg-[#f5c451]/10 px-5 py-2.5 text-sm font-medium text-[#ffe399] hover:bg-[#f5c451]/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MailOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Preview envelope</span>
                </button>
              </div>

              {/* Share Buttons */}
              <div className="border-t border-white/10 pt-5 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleShareClick(e, 'WhatsApp')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#49d3b8]/45 bg-[#49d3b8]/12 px-5 py-2 text-sm font-medium text-[#aef5e5] hover:bg-[#49d3b8]/22 transition-colors whitespace-nowrap"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>Share on WhatsApp</span>
                </a>

                <a
                  href={linkedInHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleShareClick(e, 'LinkedIn')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#9e75ff]/45 bg-[#9e75ff]/14 px-5 py-2 text-sm font-medium text-[#e3d7ff] hover:bg-[#9e75ff]/24 transition-colors whitespace-nowrap"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>Share on LinkedIn</span>
                </a>
              </div>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#49d3b8]/35 bg-[#49d3b8]/12 px-4 py-2.5 text-xs sm:text-sm text-[#c8faf0]"
                >
                  {feedback}
                </p>
              )}
            </div>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#aeb5db]">
              LIVE CARD PREVIEW
            </p>
            <WishCardPreview
              recipient={recipient}
              sender={sender}
              message={message}
              themeId={theme}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
