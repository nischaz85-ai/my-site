"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { vocab } from "@/data/vocab";
import { type CardStatus, setCardStatus, useProgress } from "@/lib/progress";
import { shuffle } from "@/lib/quiz";
import { PageHeader, ProgressBar, Segmented } from "./ui";

type Filter = "todo" | "learning" | "all";

const ALPHABETICAL = vocab.map((_, i) => i);

export function Flashcards() {
  const progress = useProgress();
  const [filter, setFilter] = useState<Filter>("todo");
  /** Card order as indices into `vocab`. Alphabetical until shuffled. */
  const [order, setOrder] = useState<number[]>(ALPHABETICAL);
  const [shuffled, setShuffled] = useState(false);
  /** The word on screen; kept by name so marking a card doesn't skip around. */
  const [currentWord, setCurrentWord] = useState<string | null>(null);
  const [flipped, setFlipped] = useState(false);

  const knownCount = vocab.filter((card) => progress.cards[card.word] === "known").length;
  const learningCount = vocab.filter((card) => progress.cards[card.word] === "learning").length;

  // Cards in the current filter. The card on screen stays in the deck even
  // after it is marked, so it doesn't vanish mid-read.
  const deck = useMemo(
    () =>
      order
        .map((i) => vocab[i])
        .filter((card) => {
          if (card.word === currentWord) return true;
          const status = progress.cards[card.word];
          if (filter === "todo") return status !== "known";
          if (filter === "learning") return status === "learning";
          return true;
        }),
    [order, filter, progress.cards, currentWord],
  );

  const position = Math.max(
    0,
    deck.findIndex((card) => card.word === currentWord),
  );
  const card = deck[position];

  const go = useCallback(
    (step: number) => {
      if (deck.length === 0) return;
      const nextCard = deck[(position + step + deck.length) % deck.length];
      setCurrentWord(nextCard.word);
      setFlipped(false);
    },
    [deck, position],
  );

  const mark = useCallback(
    (status: CardStatus) => {
      if (!card) return;
      // Pick the next card before the status change removes this one from the deck.
      const nextCard = deck.length > 1 ? deck[(position + 1) % deck.length] : null;
      setCardStatus(card.word, status);
      setCurrentWord(nextCard?.word ?? null);
      setFlipped(false);
    },
    [card, deck, position],
  );

  function changeFilter(next: Filter) {
    setFilter(next);
    setCurrentWord(null);
    setFlipped(false);
  }

  function toggleShuffle() {
    setOrder(shuffled ? ALPHABETICAL : shuffle(ALPHABETICAL));
    setShuffled(!shuffled);
    setCurrentWord(null);
    setFlipped(false);
  }

  // Keyboard: Space flips, arrows move, 1 = still learning, 2 = know it.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && target.closest("button, a, input")) {
        if (event.key === " " || event.key === "Enter") return;
      }
      if (event.key === " ") {
        event.preventDefault();
        setFlipped((value) => !value);
      } else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "1" && flipped) mark("learning");
      else if (event.key === "2" && flipped) mark("known");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, mark, flipped]);

  const status = card ? progress.cards[card.word] : undefined;

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader label="Word Knowledge" title="Vocabulary flashcards">
        {vocab.length} words at the level the Word Knowledge section tests. Try to define the word
        before you flip the card.
      </PageHeader>

      <div className="mb-6">
        <div className="mb-1.5 flex justify-between text-sm">
          <span className="font-medium">
            {knownCount} of {vocab.length} known
          </span>
          <span className="text-muted">{learningCount} still learning</span>
        </div>
        <ProgressBar value={knownCount} max={vocab.length} tone="good" label="Words known" />
      </div>

      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <Segmented
          legend="Show"
          value={filter}
          onChange={changeFilter}
          options={[
            { value: "todo", label: "Not known yet" },
            { value: "learning", label: "Still learning" },
            { value: "all", label: "All words" },
          ]}
        />
        <button className="btn btn-ghost btn-sm" aria-pressed={shuffled} onClick={toggleShuffle}>
          {shuffled ? "Shuffled · back to A–Z" : "Shuffle"}
        </button>
      </div>

      {!card ? (
        <div className="card p-8 text-center">
          <p className="display text-2xl">
            {filter === "todo" ? "Every word marked known" : "No words here yet"}
          </p>
          <p className="mt-2 text-muted">
            {filter === "todo"
              ? "Switch to All words to review the whole deck."
              : "Cards you mark as still learning show up here."}
          </p>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setFlipped(!flipped)}
            aria-label={flipped ? "Show the word" : "Show the definition"}
            className="card flex min-h-72 w-full flex-col p-6 text-left transition-colors hover:border-ink sm:p-8"
          >
            <span className="flex w-full items-center justify-between">
              <span className="label">
                {position + 1} / {deck.length}
              </span>
              <span className={`label ${status === "known" ? "text-good" : status === "learning" ? "text-accent" : ""}`}>
                {status === "known" ? "Known" : status === "learning" ? "Still learning" : "New"}
              </span>
            </span>

            <span className="flex flex-1 flex-col justify-center py-6">
              <span className="display block text-5xl break-words normal-case sm:text-6xl">
                {card.word}
              </span>
              <span className="mt-2 block font-mono text-sm text-muted">{card.pos}</span>

              {flipped ? (
                <span className="mt-6 block border-t border-line pt-5" aria-live="polite">
                  <span className="block text-xl leading-snug font-medium">{card.definition}</span>
                  <span className="mt-3 block text-muted">
                    <span className="label mr-2">Synonyms</span>
                    {card.synonyms.join(", ")}
                  </span>
                  <span className="mt-3 block leading-relaxed italic">“{card.sentence}”</span>
                </span>
              ) : null}
            </span>

            <span className="label">{flipped ? "Tap to hide" : "Tap to flip"}</span>
          </button>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {flipped ? (
              <>
                <button className="btn btn-ghost" onClick={() => mark("learning")}>
                  Still learning
                </button>
                <button className="btn btn-primary" onClick={() => mark("known")}>
                  I know this
                </button>
              </>
            ) : (
              <>
                <button className="btn btn-ghost" onClick={() => go(-1)}>
                  ← Previous
                </button>
                <button className="btn btn-ghost" onClick={() => go(1)}>
                  Next →
                </button>
              </>
            )}
          </div>

          <p className="mt-6 hidden text-xs text-muted md:block">
            Keyboard: Space to flip, ← → to move, 1 for still learning, 2 for known.
          </p>
        </>
      )}
    </div>
  );
}
