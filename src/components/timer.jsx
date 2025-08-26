import { useState, useEffect } from "react";

export default function StudyTimer({ dailyGoalHours, onStudyChange }) {
  const [studySeconds, setStudySeconds] = useState(
    Number(localStorage.getItem("studySeconds")) || 0
  );
  const [breakSeconds, setBreakSeconds] = useState(
    Number(localStorage.getItem("breakSeconds")) || 0
  );

  const [isStudying, setIsStudying] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);

  // study timer effect
  useEffect(() => {
    let interval;
    if (isStudying) {
      interval = setInterval(() => {
        setStudySeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStudying]);

  // break timer effect
  useEffect(() => {
    let interval;
    if (isOnBreak) {
      interval = setInterval(() => {
        setBreakSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOnBreak]);

  // persist + notify parent
  useEffect(() => {
    localStorage.setItem("studySeconds", studySeconds);
    localStorage.setItem("breakSeconds", breakSeconds);
    onStudyChange(studySeconds); // <-- notify parent
  }, [studySeconds, breakSeconds, onStudyChange]);

  const format = (sec) => {
    const h = Math.floor(sec / 3600).toString().padStart(2, "0");
    const m = Math.floor((sec % 3600) / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const toggleStudy = () => {
    if (isStudying) {
      setIsStudying(false);
      setIsOnBreak(true);
    } else {
      setIsStudying(true);
      setIsOnBreak(false);
    }
  };

  const resetAll = () => {
    setStudySeconds(0);
    setBreakSeconds(0);
    setIsStudying(false);
    setIsOnBreak(false);
    localStorage.removeItem("studySeconds");
    localStorage.removeItem("breakSeconds");
    onStudyChange(0); // reset parent too
  };

  return (
    <div className="timer">
      <h2>{format(studySeconds)}</h2>
      {isOnBreak && <h2>Break Timer: {format(breakSeconds)}</h2>}

      <button onClick={toggleStudy}>
        {isStudying ? "Pause" : "Start Studying"}
      </button>
      <button onClick={resetAll}>Reset</button>
    </div>
  );
}