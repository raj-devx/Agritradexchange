"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Square, Sparkles, Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { useLang } from "@/components/language-provider";
import { FARMER_T } from "@/lib/i18n";
import { parseFarmerSpeech, describeFilled, type VoiceParsed } from "@/lib/voice-parse";

type Rec = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

const LOCALE = { en: "en-IN", hi: "hi-IN", gu: "gu-IN" } as const;

export function VoiceFill({ onParsed }: { onParsed: (p: VoiceParsed) => void }) {
  const { lang } = useLang();
  const t = FARMER_T[lang];
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [heard, setHeard] = useState("");
  const [filled, setFilled] = useState<string[] | null>(null);
  const [error, setError] = useState("");
  const recRef = useRef<Rec | null>(null);
  const bufferRef = useRef("");

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    setSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    return () => recRef.current?.stop();
  }, []);

  if (!supported) return null;

  function speak(text: string) {
    try {
      const synth = window.speechSynthesis;
      const locale = LOCALE[lang];
      const voice = synth.getVoices().find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(locale.slice(0, 2)));
      if (!voice) return;
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      synth.cancel();
      synth.speak(u);
    } catch {}
  }

  function start() {
    setError("");
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = LOCALE[lang];
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    let finalText = "";

    rec.onresult = (e) => {
      let interimText = "";
      finalText = "";
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript + " ";
        else interimText += r[0].transcript;
      }
      setInterim(interimText);
    };
    rec.onerror = (e) => {
      setListening(false);
      setInterim("");
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setError(t.voice_denied);
      else if (e.error !== "no-speech" && e.error !== "aborted") setError(t.voice_error);
    };
    rec.onend = () => {
      setListening(false);
      setInterim("");
      const text = finalText.trim();
      if (!text) return;
      bufferRef.current = `${bufferRef.current} ${text}`.trim();
      setHeard(bufferRef.current);
      const parsed = parseFarmerSpeech(bufferRef.current, lang);
      const fields = describeFilled(parsed);
      if (fields.length === 0) {
        setFilled([]);
        return;
      }
      setFilled(fields);
      onParsed(parsed);
      speak(t.voice_spoken);
    };

    recRef.current = rec;
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  }

  function stop() {
    recRef.current?.stop();
  }

  const label = (k: string) => (t as unknown as Record<string, string>)[`voice_f_${k}`] ?? k;

  return (
    <div className="gborder relative overflow-hidden rounded-3xl bg-gradient-to-br from-leaf/10 via-white to-gold/15 p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative shrink-0 self-start sm:self-center">
          {listening && (
            <>
              <span className="absolute inset-0 animate-ping rounded-full bg-leaf/30" />
              <span className="absolute -inset-3 animate-pulse rounded-full bg-leaf/15" />
            </>
          )}
          <button
            type="button"
            onClick={listening ? stop : start}
            aria-label={listening ? t.voice_stop : t.voice_tap}
            className={cn(
              "relative flex size-20 items-center justify-center rounded-full text-white shadow-[0_14px_30px_-10px_rgba(70,45,20,0.7)] transition-all duration-300 hover:scale-105 active:scale-95",
              listening ? "bg-terracotta" : "bg-gradient-to-b from-leaf to-brand",
            )}
          >
            {listening ? <Square className="size-7 fill-current" /> : <Mic className="size-8" />}
          </button>
        </div>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-display text-lg font-bold text-brand">
            <Sparkles className="size-4 text-gold-600" />
            {t.voice_title}
          </p>
          <p className="mt-1 text-sm text-ink/65">{t.voice_sub}</p>

          {listening ? (
            <div className="mt-3 flex items-end gap-1" aria-live="polite">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span
                  key={i}
                  className="w-1.5 origin-bottom rounded-full bg-leaf"
                  style={{
                    height: 22,
                    animation: `atx-bar 0.9s ease-in-out ${i * 0.09}s infinite alternate`,
                  }}
                />
              ))}
              <span className="ml-3 self-center text-sm font-medium text-leaf-600">
                {interim || t.voice_listening}
              </span>
            </div>
          ) : (
            <p className="mt-3 rounded-xl bg-white/70 px-3 py-2 text-xs italic text-ink/55 ring-1 ring-black/5">
              “{t.voice_example}”
            </p>
          )}
        </div>
      </div>

      {error && <p className="animate-fade-up mt-4 text-sm font-medium text-red-600">{error}</p>}

      {!listening && filled !== null && (
        <div className="animate-fade-up mt-5 rounded-2xl bg-white/80 p-4 ring-1 ring-black/5">
          {filled.length === 0 ? (
            <p className="text-sm text-ink/70">{t.voice_nothing}</p>
          ) : (
            <>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">{t.voice_heard}</p>
              <p className="mt-1 text-sm text-ink">“{heard}”</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-ink/45">{t.voice_filled}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {filled.map((k) => (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1 rounded-full bg-leaf/10 px-2.5 py-1 text-xs font-semibold text-leaf-600"
                  >
                    <Check className="size-3" />
                    {label(k)}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs font-medium text-terracotta">{t.voice_check}</p>
              <button
                type="button"
                onClick={start}
                className="link-underline mt-3 pb-0.5 text-sm font-semibold text-leaf"
              >
                {t.voice_more}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
