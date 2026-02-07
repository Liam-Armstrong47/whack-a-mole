import { useGame } from "./GameContext";

export default function Scoreboard() {
  const { score, timeLeft, gameOver, restartGame } = useGame();

  return (
    <div className="scoreboard">
      <h2>Score: {score}</h2>
      <h2>Time: {timeLeft}s</h2>
      {gameOver && <h2 className="game-over">GAME OVER!</h2>}
      <button onClick={restartGame}>Restart</button>
    </div>
  );
}
