import { Server } from 'socket.io'
import { PRICE_FEEDS } from '../../utils/priceIds'

let io

export default function handler(req, res) {
  if (!io) {
    io = new Server(res.socket.server, {
      path: '/api/socket',
      addTrailingSlash: false,
    })

    res.socket.server.io = io

    io.on('connection', (socket) => {
      // console.log('✅ Client connected')

      // Map your PRICE_FEEDS keys to Binance symbols
      // Example: { BTC: 'btcusdt', ETH: 'ethusdt' }
      const symbolMap = {
        BTC: 'btcusdt',
        ETH: 'ethusdt',
        SOL: 'solusdt',
        USDC: 'usdcusdt',
        USDT: 'usdtusdt',
        BNB: 'bnbusdt',
        WBTC: 'wbtcusdt',
        UNI: 'uniusdt',
        APT: 'aptusdt',
        SUI: 'suiusdt',
        STETH: 'stethusdt',
        AVAX: 'avaxusdt',
        DOT: 'dotusdt',
        LTC: 'ltcusdt',
        BCH: 'bchusdt',
        DOGE: 'dogeusdt',
        SHIB: 'shibusdt',
        LINK: 'linkusdt',
        XLM: 'xlmusdt',
        TRX: 'trxusdt',
        FIL: 'filusdt',
        ICP: 'icpusdt',
        NEAR: 'nearusdt',
        XMR: 'xmrusdt',
        ZEC: 'zecusdt',
        AAVE: 'aaveusdt',
        COMP: 'compusdt',
        MKR: 'mkrusdt',
        SNX: 'snxusdt',
        CRV: 'crvusdt',
      }

      // Open Binance WebSocket for each symbol
      Object.entries(symbolMap).forEach(([key, binanceSymbol]) => {
        const ws = new WebSocket(
          `wss://stream.binance.com:9443/ws/${binanceSymbol}@trade`
        )

        ws.onmessage = (msg) => {
          const data = JSON.parse(msg.data)
          const price = parseFloat(data.p)

          // 🔹 Apply the same condition as before
          socket.emit('price-update', {
            id: PRICE_FEEDS[key], // keep your original IDs
            price: price,
          })
        }

        ws.onclose = () => {
          // console.log(`⚠️ Binance WebSocket closed for ${binanceSymbol}`)
        }
      })
    })
  }

  res.end()
}
