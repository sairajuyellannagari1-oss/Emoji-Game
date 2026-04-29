import './index.css'

const NavBar = props => {
  const {scor, topscor, gameresult} = props

  const gameResults = gameresult ? (
    <div className="nave-bare">
      <div className="logo">
        <img
          className="logo-imge"
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1 className="logo-text">Emoji Game</h1>
      </div>
    </div>
  ) : (
    <div className="nave-bare">
      <div className="logo">
        <img
          className="logo-imge"
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1 className="logo-text">Emoji Game</h1>
      </div>
      <div className="score-bord">
        <p className="score1">Score: {scor}</p>
        <p className="score2">Top Score: {topscor}</p>
      </div>
    </div>
  )

  return gameResults
}

export default NavBar
