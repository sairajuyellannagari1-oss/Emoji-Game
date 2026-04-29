import './index.css'

const WinOrLoseCard = props => {
  const {detailObj, settingPlayAgainB} = props
  const {gameOver, score} = detailObj

  const givingtoSettingBtn = () => {
    settingPlayAgainB(false)
  }

  const playAgainButton = () => (
    <button className="button" type="button" onClick={givingtoSettingBtn}>
      Play Again
    </button>
  )

  const gamlaout = () => {
    if (!gameOver || score === 12) {
      return (
        <div className="sub-container">
          <div>
            <h1 className="win-los">You Won</h1>
            <p className="best-scoore">Best Score</p>
            <p className="scoore">{`${score}/12`}</p>
            {playAgainButton()}
          </div>
          <img
            className="image"
            src="https://assets.ccbp.in/frontend/react-js/won-game-img.png"
            alt="win or lose"
          />
        </div>
      )
    } else {
      return (
        <div className="sub-container">
          <div>
            <h1 className="win-los">You Lose</h1>
            <p className="best-scoore">Score</p>
            <p className="scoore">{`${score}/12`}</p>
            {playAgainButton()}
          </div>
          <img
            className="image"
            src="https://assets.ccbp.in/frontend/react-js/lose-game-img.png"
            alt="win or lose"
          />
        </div>
      )
    }
  }

  return gamlaout()
}

export default WinOrLoseCard
