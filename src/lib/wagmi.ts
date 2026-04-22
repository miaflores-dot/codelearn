'use client'
import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { polygonAmoy, polygon, mainnet } from 'wagmi/chains'

export const wagmiConfig = getDefaultConfig({
  appName: 'CodeLearn',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_ID ?? 'demo',
  chains: [polygonAmoy, polygon, mainnet],
  ssr: true,
})
