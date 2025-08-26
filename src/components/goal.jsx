// src/components/GoalSetter.jsx
import { useState, useEffect } from "react";

export default function GoalSetter({ onGoalChange }) {
  const [goal, setGoal] = useState(
    Number(localStorage.getItem("dailyGoalHours")) || 4
  );

  useEffect(() => {
    localStorage.setItem("dailyGoalHours", goal);
    onGoalChange(goal);
  }, [goal, onGoalChange]);

  return (
    <div style={{ marginBottom: "1rem" }}>
      <h2>Daily Goal: {goal} hours</h2>
      <input
        type="number"
        value={goal}
        min="1"
        max="24"
        onChange={(e) => setGoal(Number(e.target.value))}
      />
    </div>
  );
}