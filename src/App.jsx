import { useState } from 'react'
import GoalSetter from './components/goal'
import './App.css'
import StudyTimer from './components/timer'
import ProgressBar from './components/progressbar'

function App() {
  const [goal, setGoal] = useState(
    Number(localStorage.getItem("dailyGoalHours")) || 4
  );
  const [studySeconds, setStudySeconds] = useState(
    Number(localStorage.getItem("studySeconds")) || 0
  );

  const goalSeconds = goal * 3600;
  const progress = Math.min(100, (studySeconds / goalSeconds) * 100);

  return (
    <div className="app-container" style={{ display: "flex", flexDirection: "column", height: "100%" }}>

      {/* Top section */}
      <GoalSetter onGoalChange={setGoal} />

      {/* Progress bar at the top */}
      <ProgressBar progress={progress} goalHours={goal} />

      {/* Middle section: timer vertically centered */}
      <div className="main-content">
        <StudyTimer dailyGoalHours={goal} onStudyChange={setStudySeconds} />
      </div>
    </div>
  );
}

export default App
