'use client'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useBalance, useChainId } from 'wagmi'
import Link from 'next/link'

const concepts = [
  { icon: '📦', title: 'Bloques', desc: 'Cada bloque contiene transacciones, un hash y el hash del bloque anterior, formando la cadena.' },
  { icon: '🔐', title: 'Criptografía', desc: 'Las claves privadas/públicas y hashes SHA-256 garantizan la seguridad e inmutabilidad.' },
  { icon: '🤝', title: 'Consenso', desc: 'Proof of Work (Bitcoin) y Proof of Stake (Ethereum) son mecanismos para acordar el estado de la cadena.' },
  { icon: '📜', title: 'Smart Contracts', desc: 'Programas auto-ejecutables en la blockchain escritos en Solidity que corren sin intermediarios.' },
  { icon: '🪙', title: 'Tokens & NFTs', desc: 'ERC-20 para tokens fungibles (monedas) y ERC-721/1155 para activos únicos (NFTs).' },
  { icon: '🌐', title: 'DeFi', desc: 'Finanzas descentralizadas: DEX, lending, yield farming sin bancos ni intermediarios.' },
]

const networks = [
  { name: 'Ethereum Mainnet', chainId: 1,     icon: '⟠', color: '#627eea', testnet: false },
  { name: 'Polygon',          chainId: 137,   icon: '⬡', color: '#8247e5', testnet: false },
  { name: 'Polygon Amoy',     chainId: 80002, icon: '⬡', color: '#8247e5', testnet: true  },
  { name: 'Base',             chainId: 8453,  icon: '🔵', color: '#0052ff', testnet: false },
]

export default function BlockchainPage() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const { data: balance } = useBalance({ address })

  const currentNet = networks.find(n => n.chainId === chainId)

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4">🔗 Blockchain Dashboard</h1>
          <p className="text-slate-400 text-xl">Conecta tu wallet, explora redes y aprende desarrollo Web3.</p>
        </div>

        {/* Wallet Section */}
        <div className="glass rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-black mb-2">Tu Wallet</h2>
            {isConnected ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 font-semibold">Conectado</span>
                  {currentNet && (
                    <span className="text-xs px-2 py-1 rounded-full font-semibold"
                      style={{ background: currentNet.color + '22', color: currentNet.color }}>
                      {currentNet.name} {currentNet.testnet && '(Testnet)'}
                    </span>
                  )}
                </div>
                <div className="glass rounded-xl p-4 code-font text-sm">
                  <p className="text-slate-400 text-xs mb-1">Dirección</p>
                  <p className="text-white break-all">{address}</p>
                </div>
                {balance && (
                  <div className="glass rounded-xl p-4">
                    <p className="text-slate-400 text-xs mb-1">Balance</p>
                    <p className="text-2xl font-black gradient-text">
                      {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <p className="text-slate-400 mb-4">Conecta MetaMask, Coinbase Wallet u otra wallet compatible para interactuar con la blockchain.</p>
                <div className="flex flex-wrap gap-2 mb-4 text-sm text-slate-500">
                  <span>✓ MetaMask</span><span>✓ WalletConnect</span><span>✓ Coinbase</span><span>✓ Rainbow</span>
                </div>
              </div>
            )}
          </div>
          <div>
            <ConnectButton />
          </div>
        </div>

        {/* Networks */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {networks.map(net => (
            <div key={net.chainId}
              className={`glass rounded-xl p-4 border transition-all
                ${chainId === net.chainId && isConnected ? 'border-sky-500/50 bg-sky-500/5' : 'border-white/5'}`}>
              <div className="text-3xl mb-2">{net.icon}</div>
              <p className="font-bold text-sm">{net.name}</p>
              <p className="text-xs text-slate-500 mt-1">Chain ID: {net.chainId}</p>
              {net.testnet && <span className="text-xs text-yellow-400 font-semibold">Testnet</span>}
              {chainId === net.chainId && isConnected && (
                <div className="mt-2 text-xs text-sky-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" /> Activa
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Concepts */}
        <div className="mb-12">
          <h2 className="text-3xl font-black mb-6 text-center">Conceptos Fundamentales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {concepts.map(({ icon, title, desc }) => (
              <div key={title} className="glass rounded-xl p-5 hover:bg-white/5 transition-all">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-bold mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/courses/solidity"
            className="glass rounded-2xl p-8 hover:bg-cyan-500/5 hover:border-cyan-500/20 border border-white/5 transition-all group">
            <div className="text-5xl mb-4">📜</div>
            <h3 className="text-2xl font-black mb-2 group-hover:text-cyan-400 transition-colors">
              Curso de Solidity
            </h3>
            <p className="text-slate-400 mb-4">Aprende a escribir smart contracts desde cero: tokens ERC-20, NFTs y DeFi.</p>
            <span className="text-cyan-400 font-semibold">Ir al curso →</span>
          </Link>
          <Link href="/blockchain/security"
            className="glass rounded-2xl p-8 hover:bg-red-500/5 hover:border-red-500/20 border border-white/5 transition-all group">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-2xl font-black mb-2 group-hover:text-red-400 transition-colors">
              Smart Contract Security
            </h3>
            <p className="text-slate-400 mb-4">Vulnerabilidades, patrones de ataque, auditoría y mejores prácticas de seguridad.</p>
            <span className="text-red-400 font-semibold">Ver seguridad →</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
