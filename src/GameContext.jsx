import { createContext, useContext, useState, useEffect, useRef } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [molePosition, setMolePosition] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const intervalRef = useRef(null);
  const numberOfHoles = 9;

  // Generate a random hole position
  const getRandomPosition = () => {
    return Math.floor(Math.random() * numberOfHoles);
  };

  // Start the game
  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(60);
    setGameOver(false);
    setMolePosition(getRandomPosition());
  };

  // Restart the game (go back to welcome screen)
  const restartGame = () => {
    setIsPlaying(false);
    setScore(0);
  };

  // Whack the mole (increment score and move mole)
  const whackMole = () => {
    if (gameOver) return;
    setScore((prevScore) => prevScore + 1);

    let newPosition;
    do {
      newPosition = getRandomPosition();
    } while (newPosition === molePosition && numberOfHoles > 1);
    setMolePosition(newPosition);
  };

  // Timer
  useEffect(() => {
    if (isPlaying && !gameOver) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [isPlaying, gameOver]);

  const value = {
    isPlaying,
    score,
    molePosition,
    numberOfHoles,
    timeLeft,
    gameOver,
    startGame,
    restartGame,
    whackMole,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

// hook to use the game context
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
