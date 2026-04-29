// Write your code here.
import './index.css'
const EmojiCard = props => {
  const {cardDitails, onClickbtton} = props
  const {emojiName, emojiUrl, id} = cardDitails
  const senddingId = () => {
    onClickbtton(id)
  }
  return (
    <li className="emogi-cart">
      <button className="btn" type="button" onClick={senddingId}>
        <img className="emog" src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}

export default EmojiCard
