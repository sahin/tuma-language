/* ============================================================
   TUMA LANGUAGE — Home Page
   Design: Stone & Light (Lapidary Minimalism)
   Cormorant Garamond display | Lato body | JetBrains Mono code
   Terracotta accent | Warm limestone background
   ============================================================ */

import { useEffect, useRef, useState } from "react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/120748616/aDU5hS8AteDtkFRU2mTVaL/tuma-hero-bg-G959r8eSeQydqQPSxSp74S.webp";

// ── Data ─────────────────────────────────────────────────────

const PHONEMES = {
  vowels: [
    { symbol: "a", example: "f-a-ther", note: "Open, back" },
    { symbol: "i", example: "mach-i-ne", note: "Close, front" },
    { symbol: "u", example: "fl-u-te", note: "Close, back" },
  ],
  consonants: [
    { symbol: "p", example: "p-at", note: "Bilabial stop" },
    { symbol: "t", example: "t-op", note: "Alveolar stop" },
    { symbol: "k", example: "k-ite", note: "Velar stop" },
    { symbol: "m", example: "m-an", note: "Bilabial nasal" },
    { symbol: "n", example: "n-et", note: "Alveolar nasal" },
    { symbol: "s", example: "s-un", note: "Alveolar fricative" },
    { symbol: "l", example: "l-et", note: "Lateral approximant" },
    { symbol: "w", example: "w-ater", note: "Labial approximant" },
  ],
};

const SUFFIXES = [
  { suffix: "-su", meaning: "Subject (doer)", example: "misu", gloss: "I (as doer)" },
  { suffix: "-ta", meaning: "Object (receiver)", example: "kilita", gloss: "the fruit (being eaten)" },
  { suffix: "-ka", meaning: "Verb (action)", example: "mokuka", gloss: "eating" },
  { suffix: "-po", meaning: "Opposite / Reversal", example: "ponapo", gloss: "bad (from pona = good)" },
  { suffix: "-li", meaning: "Tool / Instrument", example: "tokili", gloss: "phone (from toki = speak)" },
  { suffix: "-ma", meaning: "Place / Location", example: "mokuma", gloss: "restaurant (from moku = eat)" },
  { suffix: "-pa", meaning: "Past tense", example: "kamakapa", gloss: "came" },
  { suffix: "-nu", meaning: "Present tense", example: "kamakanu", gloss: "coming (now)" },
  { suffix: "-fu", meaning: "Future tense", example: "kamakafu", gloss: "will come" },
  { suffix: "-ku", meaning: "Question marker", example: "kamakaku?", gloss: "Am I coming?" },
  { suffix: "-la", meaning: "Plural", example: "milala", gloss: "we / all of us" },
  { suffix: "-si", meaning: "Small / diminutive", example: "sulisi", gloss: "tiny (from suli = big)" },
];

const CORE_WORDS = [
  { word: "mi", meaning: "I / me" },
  { word: "tu", meaning: "you" },
  { word: "ni", meaning: "this / that" },
  { word: "ka", meaning: "do / action" },
  { word: "mu", meaning: "animal" },
  { word: "ma", meaning: "place / land" },
  { word: "toki", meaning: "speak / language" },
  { word: "moku", meaning: "eat / food" },
  { word: "kili", meaning: "fruit / plant" },
  { word: "luka", meaning: "hand / five" },
  { word: "pona", meaning: "good / simple" },
  { word: "suli", meaning: "big / important" },
  { word: "kama", meaning: "come / happen" },
  { word: "wawa", meaning: "strong / power" },
  { word: "sona", meaning: "know / wisdom" },
  { word: "lukin", meaning: "see / look" },
  { word: "pilin", meaning: "feel / emotion" },
  { word: "tawa", meaning: "move / toward" },
  { word: "nimi", meaning: "name / word" },
  { word: "tenpo", meaning: "time / moment" },
];

const EXAMPLES = [
  {
    tuma: "misu mokuka kilita.",
    gloss: "I-SUBJ eat-VERB fruit-OBJ",
    english: "I eat fruit.",
    note: "Standard order",
  },
  {
    tuma: "kilita misu mokuka.",
    gloss: "fruit-OBJ I-SUBJ eat-VERB",
    english: "Fruit — I eat.",
    note: "Object first (emphasis on fruit)",
  },
  {
    tuma: "mokuka kilita misu.",
    gloss: "eat-VERB fruit-OBJ I-SUBJ",
    english: "Eating fruit, I am.",
    note: "Verb first (emphasis on action)",
  },
  {
    tuma: "misu mokumatakamafumi.",
    gloss: "I eat-place-toward-come-FUTURE-I",
    english: "I will go to the restaurant.",
    note: "Extreme compression into one word",
  },
];

// ── Reveal Hook ───────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ── Sub-components ────────────────────────────────────────────

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-baseline gap-4 mb-2">
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.5rem, 6vw, 4rem)",
          fontWeight: 300,
          color: "var(--terracotta)",
          lineHeight: 1,
          minWidth: "2.5rem",
        }}
      >
        {number}
      </span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.7rem",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--ink-muted)",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(2rem, 5vw, 3.5rem)",
        fontWeight: 400,
        color: "var(--ink)",
        lineHeight: 1.1,
        marginBottom: "1.5rem",
      }}
    >
      {children}
    </h2>
  );
}

function SuffixPill({ suffix }: { suffix: string }) {
  return <span className="suffix-pill">{suffix}</span>;
}

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ── Sections ──────────────────────────────────────────────────

function HeroSection() {
  const [lineDrawn, setLineDrawn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLineDrawn(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
      }}
    >
      {/* Hero image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          filter: "brightness(0.55) saturate(0.8)",
        }}
      />
      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, oklch(0.18 0.01 60 / 0.3) 0%, oklch(0.18 0.01 60 / 0.7) 60%, oklch(0.18 0.01 60 / 0.95) 100%)",
        }}
      />

      {/* Animated left spine */}
      <div
        style={{
          position: "absolute",
          left: "clamp(1.5rem, 4vw, 3rem)",
          top: 0,
          width: "3px",
          background: "var(--terracotta)",
          transition: "height 0.8s cubic-bezier(0.4,0,0.2,1)",
          height: lineDrawn ? "100%" : "0%",
        }}
      />

      {/* Content */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 1,
          paddingBottom: "clamp(3rem, 8vh, 6rem)",
          paddingLeft: "clamp(3rem, 8vw, 6rem)",
        }}
      >
        <div
          style={{
            opacity: lineDrawn ? 1 : 0,
            transform: lineDrawn ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.7s ease 0.6s, transform 0.7s ease 0.6s",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--terracotta)",
              marginBottom: "1rem",
            }}
          >
            A Constructed Language
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(4rem, 14vw, 11rem)",
              fontWeight: 300,
              color: "oklch(0.97 0.005 80)",
              lineHeight: 0.9,
              letterSpacing: "-0.01em",
              marginBottom: "1.5rem",
            }}
          >
            Tuma
          </h1>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "oklch(0.82 0.008 75)",
              maxWidth: "520px",
              lineHeight: 1.5,
              marginBottom: "2.5rem",
            }}
          >
            Minimum words. Maximum meaning. Every rule, no exceptions.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="#philosophy"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "oklch(0.97 0.005 80)",
                borderBottom: "2px solid var(--terracotta)",
                paddingBottom: "0.2rem",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              Read the Spec
            </a>
            <a
              href="https://github.com/sahin/tuma-language"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "oklch(0.72 0.09 40)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              Open Source ↗
            </a>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          right: "clamp(1.5rem, 4vw, 3rem)",
          opacity: lineDrawn ? 0.5 : 0,
          transition: "opacity 0.5s ease 1.2s",
          writingMode: "vertical-rl",
          fontFamily: "var(--font-body)",
          fontSize: "0.65rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "oklch(0.82 0.008 75)",
        }}
      >
        Scroll
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section
      id="philosophy"
      style={{
        position: "relative",
        padding: "clamp(4rem, 10vh, 8rem) 0",
        overflow: "hidden",
      }}
    >
      <div className="watermark-letter" style={{ top: "-1rem", right: "-0.5rem" }}>
        P
      </div>
      <div className="container" style={{ paddingLeft: "clamp(3rem, 8vw, 6rem)" }}>
        <RevealSection>
          <SectionLabel number="01" label="Philosophy" />
          <SectionHeading>
            Language as a<br />
            <em>precision instrument.</em>
          </SectionHeading>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              fontWeight: 300,
              color: "var(--ink)",
              maxWidth: "600px",
              lineHeight: 1.85,
              marginBottom: "2rem",
            }}
          >
            Tuma is built on a single insight: most language complexity is{" "}
            <em>accidental</em>, not necessary. Irregular verbs, arbitrary word
            orders, and redundant vocabulary exist because languages evolved
            without a plan. Tuma starts from zero and asks: what is the minimum
            structure needed to express any human thought?
          </p>
        </RevealSection>
        <RevealSection delay={100}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "0",
              marginTop: "3rem",
              borderTop: "1px solid var(--stone-dark)",
            }}
          >
            {[
              { label: "Core Roots", value: "~100", note: "words to learn" },
              { label: "Suffixes", value: "20", note: "rules, no exceptions" },
              { label: "Phonemes", value: "11", note: "sounds total" },
              { label: "Word Order", value: "Free", note: "any order is valid" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: "2rem 1.5rem",
                  borderBottom: "1px solid var(--stone-dark)",
                  borderRight: "1px solid var(--stone-dark)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                    fontWeight: 300,
                    color: "var(--terracotta)",
                    lineHeight: 1,
                    marginBottom: "0.4rem",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--ink)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  {stat.note}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function PhoneticsSection() {
  return (
    <section
      id="phonetics"
      style={{
        position: "relative",
        padding: "clamp(4rem, 10vh, 8rem) 0",
        background: "var(--stone-mid)",
        overflow: "hidden",
      }}
    >
      <div className="watermark-letter" style={{ top: "-1rem", right: "-0.5rem" }}>
        S
      </div>
      <div className="container" style={{ paddingLeft: "clamp(3rem, 8vw, 6rem)" }}>
        <RevealSection>
          <SectionLabel number="02" label="Phonetics" />
          <SectionHeading>
            Eleven sounds.<br />
            <em>Anyone can speak it.</em>
          </SectionHeading>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              fontWeight: 300,
              color: "var(--ink)",
              maxWidth: "580px",
              lineHeight: 1.85,
              marginBottom: "3rem",
            }}
          >
            Every syllable in Tuma follows one rule: a consonant followed by a
            vowel (CV). No clusters, no final consonants. The sounds were chosen
            because they appear in the majority of the world's languages.
          </p>
        </RevealSection>

        <RevealSection delay={80}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
              marginBottom: "1rem",
            }}
          >
            Vowels — 3
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "var(--stone-dark)",
              border: "1px solid var(--stone-dark)",
              marginBottom: "2.5rem",
              maxWidth: "480px",
            }}
          >
            {PHONEMES.vowels.map((v) => (
              <div
                key={v.symbol}
                style={{
                  background: "var(--stone-mid)",
                  padding: "1.5rem 1rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "3rem",
                    fontWeight: 400,
                    color: "var(--terracotta)",
                    lineHeight: 1,
                    marginBottom: "0.4rem",
                  }}
                >
                  {v.symbol}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  {v.example}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        <RevealSection delay={160}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
              marginBottom: "1rem",
            }}
          >
            Consonants — 8
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1px",
              background: "var(--stone-dark)",
              border: "1px solid var(--stone-dark)",
              maxWidth: "640px",
            }}
          >
            {PHONEMES.consonants.map((c) => (
              <div
                key={c.symbol}
                style={{
                  background: "var(--stone-mid)",
                  padding: "1.25rem 1rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2.5rem",
                    fontWeight: 400,
                    color: "var(--ink)",
                    lineHeight: 1,
                    marginBottom: "0.35rem",
                  }}
                >
                  {c.symbol}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  {c.example}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function GrammarSection() {
  return (
    <section
      id="grammar"
      style={{
        position: "relative",
        padding: "clamp(4rem, 10vh, 8rem) 0",
        overflow: "hidden",
      }}
    >
      <div className="watermark-letter" style={{ top: "-1rem", right: "-0.5rem" }}>
        G
      </div>
      <div className="container" style={{ paddingLeft: "clamp(3rem, 8vw, 6rem)" }}>
        <RevealSection>
          <SectionLabel number="03" label="Grammar" />
          <SectionHeading>
            Suffixes carry<br />
            <em>all the meaning.</em>
          </SectionHeading>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              fontWeight: 300,
              color: "var(--ink)",
              maxWidth: "580px",
              lineHeight: 1.85,
              marginBottom: "3rem",
            }}
          >
            Every suffix in Tuma is <strong>harmonized</strong>: it performs the
            exact same conceptual operation on any root word, without exception.
            Because suffixes mark grammatical roles, words can appear in any
            order — just like Turkish.
          </p>
        </RevealSection>

        <RevealSection delay={80}>
          <div
            style={{
              borderTop: "1px solid var(--stone-dark)",
              marginBottom: "2rem",
            }}
          >
            {SUFFIXES.map((row, i) => (
              <div
                key={row.suffix}
                style={{
                  display: "grid",
                  gridTemplateColumns: "100px 1fr 1fr",
                  gap: "1rem",
                  padding: "1rem 0",
                  borderBottom: "1px solid var(--stone-dark)",
                  alignItems: "baseline",
                  background: i % 2 === 0 ? "transparent" : "oklch(0.93 0.006 78 / 0.4)",
                }}
              >
                <div>
                  <SuffixPill suffix={row.suffix} />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    color: "var(--ink)",
                    fontWeight: 400,
                  }}
                >
                  {row.meaning}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.78rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  <em
                    style={{
                      fontStyle: "normal",
                      color: "var(--terracotta)",
                      marginRight: "0.4rem",
                    }}
                  >
                    {row.example}
                  </em>
                  — {row.gloss}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function WordOrderSection() {
  return (
    <section
      id="word-order"
      style={{
        position: "relative",
        padding: "clamp(4rem, 10vh, 8rem) 0",
        background: "var(--ink)",
        overflow: "hidden",
      }}
    >
      <div
        className="watermark-letter"
        style={{ top: "-1rem", right: "-0.5rem", color: "oklch(0.28 0.01 60 / 0.4)" }}
      >
        W
      </div>
      <div className="container" style={{ paddingLeft: "clamp(3rem, 8vw, 6rem)" }}>
        <RevealSection>
          <SectionLabel
            number="04"
            label="Word Order"
          />
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              color: "oklch(0.97 0.005 80)",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            Move words freely.<br />
            <em style={{ color: "var(--terracotta)" }}>Meaning stays fixed.</em>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              fontWeight: 300,
              color: "oklch(0.75 0.01 75)",
              maxWidth: "560px",
              lineHeight: 1.85,
              marginBottom: "3rem",
            }}
          >
            Because every word carries its grammatical role as a suffix, you
            can rearrange any sentence and it remains perfectly valid. Emphasis
            shifts, but meaning does not.
          </p>
        </RevealSection>

        <RevealSection delay={80}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
            {EXAMPLES.map((ex, i) => (
              <div
                key={i}
                style={{
                  background:
                    i === 3
                      ? "oklch(0.55 0.12 40 / 0.15)"
                      : "oklch(0.25 0.01 60 / 0.5)",
                  padding: "1.5rem 2rem",
                  borderLeft: i === 3 ? "3px solid var(--terracotta)" : "3px solid transparent",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
                    fontWeight: 400,
                    color: "oklch(0.97 0.005 80)",
                    marginBottom: "0.3rem",
                    fontStyle: "italic",
                  }}
                >
                  {ex.tuma}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "oklch(0.6 0.01 70)",
                    marginBottom: "0.3rem",
                  }}
                >
                  {ex.gloss}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "1.5rem",
                    alignItems: "baseline",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      color: "oklch(0.82 0.008 75)",
                    }}
                  >
                    {ex.english}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--terracotta)",
                    }}
                  >
                    {ex.note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function VocabularySection() {
  return (
    <section
      id="vocabulary"
      style={{
        position: "relative",
        padding: "clamp(4rem, 10vh, 8rem) 0",
        overflow: "hidden",
      }}
    >
      <div className="watermark-letter" style={{ top: "-1rem", right: "-0.5rem" }}>
        V
      </div>
      <div className="container" style={{ paddingLeft: "clamp(3rem, 8vw, 6rem)" }}>
        <RevealSection>
          <SectionLabel number="05" label="Core Vocabulary" />
          <SectionHeading>
            Twenty roots.<br />
            <em>A thousand ideas.</em>
          </SectionHeading>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              fontWeight: 300,
              color: "var(--ink)",
              maxWidth: "560px",
              lineHeight: 1.85,
              marginBottom: "3rem",
            }}
          >
            The full Tuma vocabulary contains approximately 100 roots. Here are
            20 of the most essential — each one a single syllable or two,
            chosen for maximum combinatorial power.
          </p>
        </RevealSection>

        <RevealSection delay={80}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "1px",
              background: "var(--stone-dark)",
              border: "1px solid var(--stone-dark)",
            }}
          >
            {CORE_WORDS.map((w) => (
              <div
                key={w.word}
                style={{
                  background: "var(--background)",
                  padding: "1.25rem 1rem",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.background =
                    "var(--stone-mid)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.background =
                    "var(--background)")
                }
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.8rem",
                    fontWeight: 400,
                    fontStyle: "italic",
                    color: "var(--terracotta)",
                    lineHeight: 1,
                    marginBottom: "0.35rem",
                  }}
                >
                  {w.word}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  {w.meaning}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function SpeedSection() {
  return (
    <section
      id="speed"
      style={{
        position: "relative",
        padding: "clamp(4rem, 10vh, 8rem) 0",
        background: "var(--stone-mid)",
        overflow: "hidden",
      }}
    >
      <div className="watermark-letter" style={{ top: "-1rem", right: "-0.5rem" }}>
        F
      </div>
      <div className="container" style={{ paddingLeft: "clamp(3rem, 8vw, 6rem)" }}>
        <RevealSection>
          <SectionLabel number="06" label="Speed Features" />
          <SectionHeading>
            Built for the<br />
            <em>fastest communication.</em>
          </SectionHeading>
        </RevealSection>

        <RevealSection delay={80}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1px",
              background: "var(--stone-dark)",
              border: "1px solid var(--stone-dark)",
              marginTop: "2rem",
            }}
          >
            {[
              {
                title: "Context Dropping",
                body: "If the subject is obvious, drop it. \"Are you coming?\" → just say kamakaku? — the \"you\" is implied.",
                example: "kamakaku?",
              },
              {
                title: "Single-Syllable Core",
                body: "The most common concepts are one syllable: mi (I), tu (you), ni (this), ka (do). Less to say, faster to speak.",
                example: "mi tu ni ka",
              },
              {
                title: "Extreme Compression",
                body: "Stack suffixes into one fluid word. \"I will go to the restaurant\" becomes a single compound.",
                example: "mokumatakamafumi",
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: "var(--stone-mid)",
                  padding: "2rem 1.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--terracotta)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {card.title}
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    color: "var(--ink)",
                    lineHeight: 1.7,
                    marginBottom: "1rem",
                  }}
                >
                  {card.body}
                </p>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    fontStyle: "italic",
                    color: "var(--ink)",
                    borderLeft: "3px solid var(--terracotta)",
                    paddingLeft: "0.75rem",
                  }}
                >
                  {card.example}
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function OpenSourceSection() {
  return (
    <section
      id="open-source"
      style={{
        position: "relative",
        padding: "clamp(5rem, 12vh, 10rem) 0",
        overflow: "hidden",
        borderTop: "1px solid var(--stone-dark)",
      }}
    >
      <div className="container" style={{ paddingLeft: "clamp(3rem, 8vw, 6rem)" }}>
        <RevealSection>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "2rem",
              alignItems: "end",
              flexWrap: "wrap",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--ink-muted)",
                  marginBottom: "0.75rem",
                }}
              >
                Open Source
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  fontWeight: 400,
                  color: "var(--ink)",
                  lineHeight: 1.1,
                  marginBottom: "1rem",
                }}
              >
                Tuma belongs<br />
                <em>to everyone.</em>
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  fontWeight: 300,
                  color: "var(--ink-muted)",
                  maxWidth: "480px",
                  lineHeight: 1.8,
                  marginBottom: "2rem",
                }}
              >
                The full specification, this website, and all language data are
                published under the MIT License. Fork it, extend it, translate
                it, teach it.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a
                  href="https://github.com/sahin/tuma-language"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    background: "var(--terracotta)",
                    color: "oklch(0.97 0.005 80)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "0.85rem 1.75rem",
                    textDecoration: "none",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.background =
                      "var(--ink)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.background =
                      "var(--terracotta)")
                  }
                >
                  View on GitHub ↗
                </a>
                <a
                  href="/tuma_language_v1.0.0.md"
                  style={{
                    display: "inline-block",
                    border: "1px solid var(--stone-dark)",
                    color: "var(--ink)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "0.85rem 1.75rem",
                    textDecoration: "none",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "var(--terracotta)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--terracotta)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "var(--stone-dark)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--ink)";
                  }}
                >
                  Download Spec
                </a>
              </div>
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(6rem, 15vw, 12rem)",
                fontWeight: 300,
                color: "var(--stone-dark)",
                lineHeight: 1,
                userSelect: "none",
              }}
            >
              MIT
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#philosophy", label: "Philosophy" },
    { href: "#phonetics", label: "Sounds" },
    { href: "#grammar", label: "Grammar" },
    { href: "#word-order", label: "Word Order" },
    { href: "#vocabulary", label: "Vocabulary" },
    { href: "#speed", label: "Speed" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.3s, box-shadow 0.3s",
        background: scrolled ? "oklch(0.965 0.008 80 / 0.95)" : "transparent",
        boxShadow: scrolled ? "0 1px 0 var(--stone-dark)" : "none",
        backdropFilter: scrolled ? "blur(8px)" : "none",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "3.5rem",
        }}
      >
        <a
          href="#"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.5rem",
            fontWeight: 400,
            color: scrolled ? "var(--ink)" : "oklch(0.97 0.005 80)",
            textDecoration: "none",
            letterSpacing: "0.05em",
            transition: "color 0.3s",
          }}
        >
          Tuma
        </a>
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            alignItems: "center",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: scrolled ? "var(--ink-muted)" : "oklch(0.82 0.008 75)",
                textDecoration: "none",
                transition: "color 0.2s",
                display: "none",
              }}
              className="nav-link"
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--terracotta)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = scrolled
                  ? "var(--ink-muted)"
                  : "oklch(0.82 0.008 75)")
              }
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/sahin/tuma-language"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--terracotta)",
              textDecoration: "none",
              border: "1px solid var(--terracotta)",
              padding: "0.35rem 0.8rem",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background =
                "var(--terracotta)";
              (e.currentTarget as HTMLAnchorElement).style.color =
                "oklch(0.97 0.005 80)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background =
                "transparent";
              (e.currentTarget as HTMLAnchorElement).style.color =
                "var(--terracotta)";
            }}
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--stone-dark)",
        padding: "2rem 0",
        background: "var(--background)",
      }}
    >
      <div
        className="container"
        style={{
          paddingLeft: "clamp(3rem, 8vw, 6rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.78rem",
            color: "var(--ink-muted)",
          }}
        >
          Tuma Language — MIT License — Open Source
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.9rem",
            fontStyle: "italic",
            color: "var(--ink-muted)",
          }}
        >
          sahin.io/language
        </div>
      </div>
    </footer>
  );
}

// ── Main Export ───────────────────────────────────────────────

export default function Home() {
  // Add nav-link visibility via CSS injection
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `@media (min-width: 768px) { .nav-link { display: inline !important; } }`;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  return (
    <div style={{ minHeight: "100vh" }}>
      <NavBar />
      <HeroSection />
      <PhilosophySection />
      <PhoneticsSection />
      <GrammarSection />
      <WordOrderSection />
      <VocabularySection />
      <SpeedSection />
      <OpenSourceSection />
      <Footer />
    </div>
  );
}
