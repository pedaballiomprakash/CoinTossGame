import {Component} from 'react'

import './index.css'

class CoinToss extends Component {
  state = {totalCount: 0, headCount: 0, tailCount: 0, tossResult: 0}

  onTossCoin = () => {
    const toss = Math.floor(Math.random() * 2)
    this.setState(prevState => ({
      totalCount: prevState.totalCount + 1,
      headCount: toss === 0 ? prevState.headCount + 1 : prevState.headCount,
      tailCount: toss === 1 ? prevState.tailCount + 1 : prevState.tailCount,
      tossResult: toss,
    }))
  }

  render() {
    const {totalCount, headCount, tailCount, tossResult} = this.state

    const tossImage =
      tossResult === 0
        ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

    return (
      <div className="main-container">
        <div className="toss-container">
          <h1 className="main-heading">Coin Toss Game</h1>
          <p className="heads-tails">Heads (or) Tails</p>
          <img src={tossImage} alt="toss result" className="coin-image" />

          <button type="button" className="button" onClick={this.onTossCoin}>
            Toss Coin
          </button>

          <div className="count-container">
            <p className="count">Total: {totalCount}</p>
            <p className="count">Heads: {headCount}</p>
            <p className="count">Tails: {tailCount}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
