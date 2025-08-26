// src/components/ProgressBar.jsx
export default function ProgressBar({ progress, goalHours }) {
  return (
    <div style={{ marginTop: "1rem" }}>
      <progress value={progress} max="100"></progress>
      <span> {progress.toFixed(1)}%</span>
    </div>
  );
}