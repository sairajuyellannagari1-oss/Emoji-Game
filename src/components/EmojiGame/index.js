/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.

import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    buttonIdList: [],
    gameOver: false,
    score: 0,
    topScore: 0,
    isGameStarted: false,
  }
  setToBtnList = id => {
    this.setState(prev => {
      const {buttonIdList, score, topScore} = prev

      if (!buttonIdList.includes(id)) {
        const newScore = score + 1
        return {
          buttonIdList: [...buttonIdList, id],
          score: newScore,
          topScore: newScore > topScore ? newScore : topScore,
          gameOver: newScore === 12,
        }
      } else {
        return {
          gameOver: true,
          buttonIdList: [],
        }
      }
    })
  }
  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  gameFrontRouter = () => {
    const sufeldsList = this.shuffledEmojisList()
    return (
      <>
        <ul className="emog-card-container">
          {sufeldsList.map(eachEmog => (
            <EmojiCard
              key={eachEmog.id}
              onClickbtton={this.setToBtnList}
              cardDitails={eachEmog}
            />
          ))}
        </ul>
      </>
    )
  }

  settingPlayAgainButton = prp => {
    this.setState(() => ({
      gameOver: prp,
      score: 0,
      buttonIdList: [],
    }))
  }
  startGame = () => {
    this.setState({isGameStarted: true})
  }

  render() {
    const {gameOver, score, topScore, isGameStarted} = this.state
    const detailsObj = {gameOver, score}
    const gameFrontRendr = this.gameFrontRouter()
    const gamre = gameOver ? (
      <WinOrLoseCard
        settingPlayAgainB={this.settingPlayAgainButton}
        detailObj={detailsObj}
      />
    ) : (
      gameFrontRendr
    )
    return (
      <>
        {isGameStarted ? (
          <div className="main-bg">
            <NavBar gameresult={gameOver} scor={score} topscor={topScore} />
            {gamre}
          </div>
        ) : (
          <div className="main-starter">
            <div className="intro-container">
              <h1 className="text-hedding">Emoji Game</h1>
              <p className="sratagy">Game strategy</p>
              <p className="text">
                Click on unique emojis without repeating. If you click same
                emoji twice → You Lose 😢 Reach 12 to You Win 🎉
              </p>
              <button
                className="start-button"
                type="button"
                onClick={this.startGame}
              >
                Start Game
              </button>
            </div>
          </div>
        )}
      </>
    )
  }
}
export default EmojiGame
