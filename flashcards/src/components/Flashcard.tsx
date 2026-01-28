import { useState, useEffect } from "react";

type Word = {
  en: string;
  hu: string;
};

export default function Flashcard({
  word,
  onAnswer,
  resetKey
}: {
  word: Word;
  onAnswer: (correct: boolean) => void;
  resetKey: number;
}) {
  const [stage, setStage] = useState(0); // 0: HU, 1: EN + körök, 2: EN + eredmény
  const [answered, setAnswered] = useState<null | boolean>(null);
  const [finalColor, setFinalColor] = useState<"" | "correct" | "wrong">("");

  // Reset minden új körnél
  useEffect(() => {
    setStage(0);
    setAnswered(null);
    setFinalColor("");
  }, [resetKey]);

  // Csak az első kattintás fordítson
  function handleClick() {
    if (answered !== null) return;
    if (stage === 0) {
      setStage(1);

      // rezzenés 
      setTimeout(() => { const 
        el = document.activeElement?.closest(".flashcard"); 
        if (el) { 
          el.classList.add("shake"); 
          setTimeout(() => el.classList.remove("shake"), 200); }
        }, 0);
    }
  }

  // Körre kattintás → válasz + stage 2
  function handleAnswer(value: boolean) {
    setAnswered(value);
    onAnswer(value);
    setFinalColor(value ? "correct" : "wrong");
    setStage(2); // <<< fontos!
  }

  return (
    <div className={`flashcard ${finalColor}`} onClick={handleClick}>
      {/* Stage 0: magyar oldal */}
      {stage === 0 && <p>{word.hu}</p>}

      {/* Stage 1: angol + körök */}
      {stage === 1 && (
        <>
          <p>{word.en}</p>

          <div className="answer-buttons">
            <div className="circle-wrapper">
              <div
                className="circle green"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAnswer(true);
                }}
              ></div>
            </div>

            <div className="circle-wrapper">
              <div
                className="circle red"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAnswer(false);
                }}
              ></div>
            </div>
          </div>
        </>
      )}

      {/* Stage 2: angol + eredmény */}
      {stage === 2 && (
        <>
          <p>{word.en}</p>
          <p className="result">
            {answered ? "Tudtad!" : "Majd legközelebb!"}
          </p>
        </>
      )}
    </div>
  );
}
