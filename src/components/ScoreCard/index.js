import React from 'react'
import './index.css'

const ScoreCard = ({score, onPlayAgain}) => {
  return (
    <div className="score-card-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        alt="trophy"
        className="trophy-image"
      />
      <p className="your-score-text">YOUR SCORE</p>
      <p className="score-number">{score}</p>
      <button type="button" className="play-again-btn" onClick={onPlayAgain}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
          className="reset-icon"
        />
        PLAY AGAIN
      </button>
    </div>
  )
}

export default ScoreCard
