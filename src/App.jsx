import { GameProvider, useGame } from "./GameContext";
import Welcome from "./Welcome";
import Scoreboard from "./Scoreboard";
import Field from "./Field";

function Game() {
  const { isPlaying } = useGame();

  return (
    <div className="app">
      {isPlaying ? (
        <>
          <Scoreboard />
          <Field />
        </>
      ) : (
        <Welcome />
      )}
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Game />
    </GameProvider>
  );
}
