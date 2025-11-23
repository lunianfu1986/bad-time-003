'use client'

interface GameContainerProps {
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  isFullscreen: boolean
  toggleFullscreen: () => void
  reloadGame: () => void
  error: string | null
}

export default function GameContainer({
  isLoading,
  setIsLoading,
  isFullscreen,
  toggleFullscreen,
  reloadGame,
  error
}: GameContainerProps) {
  return (
    <section id="game" className="game-wrapper">
      <div className="game-header">
        <h1>💀 Bad Time Simulator</h1>
        <div className="game-controls">
          <button 
            className="control-btn"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter fullscreen mode'}
          >
            ⛶ {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
          <button 
            className="control-btn reload-btn"
            onClick={reloadGame}
            aria-label="Reload game"
          >
            🔄 Reload Game
          </button>
        </div>
      </div>

      <div 
        id="game-container"
        className={isFullscreen ? 'game-container fullscreen' : 'game-container'}
        role="region"
        aria-label="Game area"
      >
        {isLoading && !error && (
          <div className="loading" role="status" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p>
              <span>LOADING SANS FIGHT</span>
            </p>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            <h3>⚠️ Loading Error</h3>
            <p>{error}</p>
            <button onClick={reloadGame} className="control-btn">
              Try Again
            </button>
          </div>
        )}

        <iframe 
          id="gameFrame" 
          className="game-frame" 
          src="https://bad-time-simulator-compiled-eight.vercel.app/" 
          title="Bad Time Simulator Game - Fight Sans from Undertale" 
          allow="fullscreen" 
          onLoad={() => setIsLoading(false)}
          loading="eager"
        />

        {isFullscreen && (
          <button 
            className="exit-fullscreen-btn" 
            onClick={toggleFullscreen}
            aria-label="Exit fullscreen mode"
          >
            ✕ Exit Fullscreen
          </button>
        )}
      </div>

      <div className="game-info">
        <p className="game-description">
          <strong>Quick Start:</strong> Use Arrow Keys to move, Z to select, X to cancel. 
          Survive Sans' 24 attack patterns to win!
        </p>
      </div>
    </section>
  )
}
