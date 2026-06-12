import { useState, Suspense, lazy } from 'react'
import Header from './components/Header'
import { useDarkMode } from './hooks/useDarkMode'
import Footer from './components/Footer'
import GamePicker from './components/GamePicker'
import GameBoard from './components/GameBoard'
import { puzzles } from './data/puzzles'

// Lazy load all game components for better performance
const WordleBoard = lazy(() => import('./components/wordle/WordleBoard'))
const NumberCrunchBoard = lazy(() => import('./components/numbercrunch/NumberCrunchBoard'))
const CrosswordBoard = lazy(() => import('./components/crossword/CrosswordBoard'))
const WordChainBoard = lazy(() => import('./components/wordchain/WordChainBoard'))
const ScrambleBoard = lazy(() => import('./components/scramble/ScrambleBoard'))
const AnagramBoard = lazy(() => import('./components/anagram/AnagramBoard'))
const SudokuBoard = lazy(() => import('./components/sudoku/SudokuBoard'))
const TriviaBoard = lazy(() => import('./components/trivia/TriviaBoard'))
const MemoryBoard = lazy(() => import('./components/memory/MemoryBoard'))
const TypeRaceBoard = lazy(() => import('./components/typerace/TypeRaceBoard'))
const WordSearchBoard = lazy(() => import('./components/wordsearch/WordSearchBoard'))
const MathQuizBoard = lazy(() => import('./components/mathquiz/MathQuizBoard'))
const HangmanBoard = lazy(() => import('./components/hangman/HangmanBoard'))
const SnakeBoard = lazy(() => import('./components/snake/SnakeBoard'))
const SpellingBeeBoard = lazy(() => import('./components/spellingbee/SpellingBeeBoard'))
const Game2048Board = lazy(() => import('./components/game2048/Game2048Board'))
const CheckersBoard = lazy(() => import('./components/checkers/CheckersBoard'))

// Loading fallback component
function GameLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-96">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-current mb-4"></div>
        <p className="text-sm" style={{ color: 'var(--label-tertiary)' }}>Loading game...</p>
      </div>
    </div>
  )
}

const envIndex = parseInt(import.meta.env.VITE_PUZZLE_INDEX, 10)
const PUZZLE_INDEX =
  Number.isFinite(envIndex) && envIndex >= 0 && envIndex < puzzles.length
    ? envIndex
    : 0

function App() {
  // null = home / game picker screen
  const [activeGame, setActiveGame] = useState(null)
  const [gameKey, setGameKey] = useState(0)
  const { dark, toggle: toggleDark } = useDarkMode()

  const handleNewGame = () => {
    setGameKey((k) => k + 1)
  }

  const handleGameSelect = (game) => {
    setActiveGame(game)
    setGameKey((k) => k + 1)
  }

  const handleGoHome = () => {
    setActiveGame(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeGame={activeGame}
        onGameChange={handleGameSelect}
        onGoHome={handleGoHome}
        dark={dark}
        onToggleDark={toggleDark}
      />
      <main className="flex-1 flex flex-col items-center pt-6 pb-10 px-4 sm:px-6">
        {!activeGame ? (
          <GamePicker onGameSelect={handleGameSelect} />
        ) : activeGame === 'matchy' ? (
          <GameBoard
            key={`matchy-${gameKey}`}
            puzzle={puzzles[PUZZLE_INDEX]}
            onNewGame={handleNewGame}
          />
        ) : (
          <Suspense fallback={<GameLoadingFallback />}>
            {activeGame === 'wordle' ? (
              <WordleBoard key={`wordle-${gameKey}`} />
            ) : activeGame === 'crunch' ? (
              <NumberCrunchBoard key={`crunch-${gameKey}`} />
            ) : activeGame === 'cross' ? (
              <CrosswordBoard key={`cross-${gameKey}`} />
            ) : activeGame === 'chain' ? (
              <WordChainBoard key={`chain-${gameKey}`} />
            ) : activeGame === 'scramble' ? (
              <ScrambleBoard key={`scramble-${gameKey}`} />
            ) : activeGame === 'anagram' ? (
              <AnagramBoard key={`anagram-${gameKey}`} />
            ) : activeGame === 'trivia' ? (
              <TriviaBoard key={`trivia-${gameKey}`} />
            ) : activeGame === 'memory' ? (
              <MemoryBoard key={`memory-${gameKey}`} />
            ) : activeGame === 'typerace' ? (
              <TypeRaceBoard key={`typerace-${gameKey}`} />
            ) : activeGame === 'wordsearch' ? (
              <WordSearchBoard key={`wordsearch-${gameKey}`} />
            ) : activeGame === 'mathquiz' ? (
              <MathQuizBoard key={`mathquiz-${gameKey}`} />
            ) : activeGame === 'hangman' ? (
              <HangmanBoard key={`hangman-${gameKey}`} />
            ) : activeGame === 'snake' ? (
              <SnakeBoard key={`snake-${gameKey}`} dark={dark} />
            ) : activeGame === 'spellingbee' ? (
              <SpellingBeeBoard key={`spellingbee-${gameKey}`} />
            ) : activeGame === '2048' ? (
              <Game2048Board key={`2048-${gameKey}`} />
            ) : activeGame === 'checkers' ? (
              <CheckersBoard key={`checkers-${gameKey}`} onNewGame={handleNewGame} />
            ) : (
              <SudokuBoard key={`sudoku-${gameKey}`} />
            )}
          </Suspense>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
