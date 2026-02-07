import { useGame } from "./GameContext";

export default function Welcome() {
  const { startGame } = useGame();

  return (
    <div className="welcome">
      <h1>Whack-a-Mole</h1>
      <p>Click the mole to score points!</p>
      <p>The mole will move to a new hole each time you whack it.</p>
      <button onClick={startGame}>Play</button>
    </div>
  );
}
