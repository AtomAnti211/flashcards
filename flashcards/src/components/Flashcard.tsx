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

  useEffect(() => {
    setStage(0);
    setAnswered(null);
    setFinalColor("");
  }, [resetKey]);

  function handleClick() {
    if (answered !== null) return;
    if (stage === 0) setStage( 1);
  }

  function handleAnswer(value: boolean) {
    setAnswered(value);
    onAnswer(value);
    setFinalColor(value ? "correct" : "wrong");
    setStage(2);
  }

  return (
    <div className={`flashcard ${finalColor}`} onClick={handleClick}>
      {stage === 0 && <p>{word.hu}</p>}

      {stage === 1 && (
        <>
          <p>{word.en}</p>
          <div className="answer-buttons">
            <div
              className="circle green"
              onClick={(e) => {
                e.stopPropagation();
                handleAnswer(true);
              }}
            ></div>
            <div
              className="circle red"
              onClick={(e) => {
                e.stopPropagation();
                handleAnswer(false);
              }}
            ></div>
          </div>
        </>
      )}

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
