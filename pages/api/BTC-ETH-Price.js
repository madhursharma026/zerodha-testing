import { Server } from 'socket.io'

let io

export default function handler(req, res) {
  if (!io) {
    io = new Server(res.socket.server, {
      path: '/api/BTC-ETH-Price', // match frontend
      addTrailingSlash: false,
    })
    res.socket.server.io = io

    io.on('connection', (socket) => {
      // console.log('✅ Client connected for BTC & ETH live prices')

      const symbols = {
        BTC: 'btcusdt',
        ETH: 'ethusdt',
      }

      Object.entries(symbols).forEach(([key, binanceSymbol]) => {
        const ws = new WebSocket(
          `wss://stream.binance.com:9443/ws/${binanceSymbol}@trade`
        )

        ws.onmessage = (msg) => {
          const data = JSON.parse(msg.data)
          const price = parseFloat(data.p).toFixed(2)

          if (key === 'BTC') {
            socket.emit('btc-price', price)
          } else if (key === 'ETH') {
            socket.emit('eth-price', price)
          }

          // console.log(key + ':', price)
        }

        ws.onclose = () => {
          // console.log(`⚠️ Binance WebSocket closed for ${binanceSymbol}`)
        }
      })
    })
  }

  res.end()
}
