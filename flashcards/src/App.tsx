import { useState, useEffect } from "react";
import words from "./data/words.json";
import Flashcard from "./components/Flashcard";
import "./App.css";

type Word = { en: string; hu: string };

function App() {
  const [cards, setCards] = useState<Word[]>(getRandomCards());
  const [roundScore, setRoundScore] = useState(0);
  const [dailyCorrect, setDailyCorrect] = useState(0);
  const [dailyTotal, setDailyTotal] = useState(12); // induljon 0/12-ről
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const c = localStorage.getItem("dailyCorrect");
    const t = localStorage.getItem("dailyTotal");

    if (c) setDailyCorrect(Number(c));
    if (t) setDailyTotal(Number(t));
  }, []);

  function getRandomCards(): Word[] {
    return [...words].sort(() => Math.random() - 0.5).slice(0, 12);
  }

  function newCards() {
    setCards(getRandomCards());
    setRoundScore(0);
    setResetKey((k) => k + 1);

    // új kör → +12 próbálkozás
    setDailyTotal((t) => {
      const newVal = t + 12;
      localStorage.setItem("dailyTotal", String(newVal));
      return newVal;
    });
  }

  function resetDaily() {
    setDailyCorrect(0);
    setDailyTotal(12); // induljon 0/12-ről
    localStorage.setItem("dailyCorrect", "0");
    localStorage.setItem("dailyTotal", "12");
  }

  function handleAnswer(correct: boolean) {
    if (correct) {
      setRoundScore((s) => s + 1);
      setDailyCorrect((c) => {
        const newVal = c + 1;
        localStorage.setItem("dailyCorrect", String(newVal));
        return newVal;
      });
    }
  }

  return (
    <div>
      <h1>Flashcards</h1>

      <p className="score">Kör eredménye: {roundScore} / {cards.length}</p>
      <p className="score">Mai eredmény: {dailyCorrect} / {dailyTotal}</p>

      <div className="button-row">
        <button className="newcards" onClick={newCards}>Új kártyák</button>
        <button className="resetdaily" onClick={resetDaily}>Nullázás</button>
      </div>

      <div className="cards">
        {cards.map((w, i) => (
          <Flashcard
            key={i}
            word={w}
            onAnswer={handleAnswer}
            resetKey={resetKey}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
