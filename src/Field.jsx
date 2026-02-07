import { useGame } from "./GameContext";

export default function Field() {
  const { molePosition, numberOfHoles, whackMole } = useGame();

  // Create an array of holes
  const holes = Array.from({ length: numberOfHoles }, (_, index) => index);

  return (
    <div className="field">
      {holes.map((holeIndex) => (
        <div key={holeIndex} className="hole">
          {molePosition === holeIndex && (
            <div className="mole" onClick={whackMole}></div>
          )}
        </div>
      ))}
    </div>
  );
}
