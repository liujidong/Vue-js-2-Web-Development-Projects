// Some usefull variables
var maxHealth = 10
var maxFood = 10
var handSize = 5
var cardUid = 0
var currentPlayingCard = null

// The consolidated state of our app
var state = {
  // World
  worldRatio: getWorldRatio(),
  // 游戏
  turn: 1,
  players: [
    {
      name: 'Anne of Cleaves',
      //游戏开始的状态
      foot: 10,
      health: 10,
      //是否跳过下个回合
      skipTurn:false,
      //跳过上个回合
      shippedTurn: false,
      hand: [],
      lastPlayedCardId: null,
      dead: false
    },
    {
      name: 'William the Bald',
      //游戏开始的状态
      foot: 10,
      health: 10,
      //是否跳过下个回合
      skipTurn:false,
      //跳过上个回合
      shippedTurn: false,
      hand: [],
      lastPlayedCardId: null,
      dead: false
    }
  ],
  currentPlayerIndex: Math.round(Math.random()),
  testHand: [],
  //用户界面
  activeOverlay: null,
  get currentPlayer () {
    return state.players[state.currentPlayerIndex]
  },
  get currentOpponentId () {
    return state.currentPlayerIndex === 0 ? 1 : 0
  },
  get currentOpponent () {
    return state.players[state.currentOpponentId]
  },
}
