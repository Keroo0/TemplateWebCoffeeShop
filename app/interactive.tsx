"use client";
import { useState } from "react";
import {
  catalog,
  categories,
  preferences,
  price,
  translate,
  type Lang,
} from "./data";
import { Art, Cards } from "./ui";

export function Menu({ l }: { l: Lang }) {
  const [filter, setFilter] = useState(0);
  return (
    <>
      <div className="actions">
        {categories(l).map((c, i) => (
          <button
            key={i}
            aria-pressed={filter === i}
            className={filter === i ? "btn" : "btn outline"}
            onClick={() => setFilter(i)}
          >
            {c}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Cards
          l={l}
          items={catalog(l).filter((p) => !filter || p.category === filter)}
        />
      </div>
    </>
  );
}

export function Quiz({ l }: { l: Lang }) {
  const t = translate(l);
  const [answers, setAnswers] = useState<number[]>([]);
  const [choice, choose] = useState<number | null>(null);
  const drinks = catalog(l).filter(
    (p) =>
      p.profile &&
      (answers[0] == null || answers[0] === 2 || p.category === answers[0] + 1),
  );
  const options = preferences(l);
  const steps = [
    [...categories(l).slice(1, 3), t("Keduanya", "Both")],
    ...options,
  ];
  const indices = steps
    .map((_, i) => i)
    .filter(
      (i) => !i || new Set(drinks.map((p) => p.profile![i - 1])).size > 1,
    );
  const step = indices[answers.length];
  const titles = [
    t("Minuman favoritmu", "Your favourite drink"),
    t("Dingin atau hangat?", "Iced or hot?"),
    t("Seberapa manis?", "How sweet?"),
    t("Rasa yang kamu suka?", "Which flavour?"),
  ];
  const menu = (
    <a className="btn outline" href={`/${l}/menu`}>
      {t("Lihat Menu", "View Menu")}
    </a>
  );
  const restart = (
    <button
      className="btn outline"
      onClick={() => {
        setAnswers([]);
        choose(null);
      }}
    >
      {t("Ulangi Kuis", "Start Over")}
    </button>
  );
  if (step === undefined) {
    const best = drinks
      .map((p) => ({
        p,
        matches: indices.flatMap((i, j) =>
          i && answers[j] === p.profile![i - 1]
            ? [options[i - 1][answers[j]]]
            : [],
        ),
      }))
      .sort((a, b) => b.matches.length - a.matches.length)[0];
    const { p, matches } = best;
    return (
      <div aria-live="polite">
        <small>{t("Kuis / Hasil", "Quiz / Result")}</small>
        {matches.length ? (
          <div className="split product">
            <Art p={p} />
            <div>
              <h1>{p.name}</h1>
              <p>
                {t("Cocok dengan pilihanmu", "Matches your choices")} ·{" "}
                {matches.join(", ")}
              </p>
              <p>{p.description}</p>
              <h3>{price(p, l)}</h3>
              <div className="actions">
                <a className="btn" href={`/${l}/menu/${p.id}`}>
                  {t("Lihat Detail", "View Details")}
                </a>
                {restart}
              </div>
            </div>
          </div>
        ) : (
          <>
            <h1>{t("Pilihan minuman", "Drink selection")}</h1>
            <div className="actions">
              {restart}
              {menu}
            </div>
            <Cards items={drinks} l={l} />
          </>
        )}
      </div>
    );
  }
  return (
    <form
      className="quiz"
      onSubmit={(e) => {
        e.preventDefault();
        if (choice !== null) {
          setAnswers([...answers, choice]);
          choose(null);
        }
      }}
    >
      <div aria-live="polite">
        <small>
          {t("Kuis Minuman / Langkah ", "Drink Quiz / Step ")}
          {answers.length + 1}
        </small>
        <h1 id="question">{titles[step]}</h1>
      </div>
      {!step && (
        <p>
          {t(
            "Pilih jenis minuman yang ingin kamu coba.",
            "Choose the type of drink you would like to try.",
          )}
        </p>
      )}
      <fieldset key={step} aria-labelledby="question">
        {steps[step].map((label, i) =>
          !step || drinks.some((p) => p.profile![step - 1] === i) ? (
            <label key={i}>
              <input
                type="radio"
                name="answer"
                checked={choice === i}
                onChange={() => choose(i)}
              />
              {label}
            </label>
          ) : null,
        )}
      </fieldset>
      <div className="actions">
        <button className="btn" disabled={choice === null}>
          {step && step === indices.at(-1)
            ? t("Lihat Hasil", "See Result")
            : t("Lanjut", "Next")}
        </button>
        {step > 0 && (
          <>
            <button
              type="button"
              className="btn outline"
              onClick={() => {
                choose(answers.at(-1)!);
                setAnswers(answers.slice(0, -1));
              }}
            >
              {t("Kembali", "Back")}
            </button>
            <button
              type="button"
              className="link"
              onClick={() => {
                setAnswers([...answers, -1]);
                choose(null);
              }}
            >
              {t("Lewati", "Skip")}
            </button>
          </>
        )}
        {!step && menu}
      </div>
    </form>
  );
}
