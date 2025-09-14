import { useEffect, useState } from 'react'
import io from 'socket.io-client'

const useCryptoPrice = () => {
  const [btcPrice, setBtcPrice] = useState('Loading...')
  const [ethPrice, setEthPrice] = useState('Loading...')

  useEffect(() => {
    const socket = io({ path: '/api/BTC-ETH-Price' })
    socket.on('connect', () => {
      // console.log('🟢 Connected to live price socket')
    })
    socket.on('btc-price', setBtcPrice)
    socket.on('eth-price', setEthPrice)
    return () => socket.disconnect()
  }, [])

  return { btcPrice, ethPrice }
}

export default useCryptoPrice
