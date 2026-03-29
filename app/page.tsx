'use client'

export default function Home() {
  return (
    <main className="w-full">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-400">
            TradingHub
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="/trading" className="text-slate-300 hover:text-white transition">Trading</a>
            <a href="/rewards" className="text-slate-300 hover:text-white transition">Rewards</a>
            <a href="/referrals" className="text-slate-300 hover:text-white transition">Referrals</a>
            <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition font-semibold">
              Connect Wallet
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Trade & Earn
            <span className="block bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Rewards on Starknet
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Swap tokens, stake assets, and earn rewards. Built on Starknet with Starkzap integration.
            Early testnet launch - join now and earn before mainnet.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="/trading" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold transition">
              Start Trading
            </a>
            <a href="/rewards" className="px-8 py-3 border border-slate-600 hover:border-slate-400 rounded-lg text-white font-semibold transition">
              View Rewards
            </a>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Core Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1: Swaps */}
            <a href="/trading" className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-indigo-500 hover:bg-slate-800/70 transition cursor-pointer">
              <div className="text-3xl mb-4">🔄</div>
              <h3 className="text-xl font-bold mb-2">Instant Swaps</h3>
              <p className="text-slate-300">
                Swap tokens seamlessly with low fees on Starknet testnet
              </p>
            </a>

            {/* Card 2: Rewards */}
            <a href="/rewards" className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-indigo-500 hover:bg-slate-800/70 transition cursor-pointer">
              <div className="text-3xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">Earn Rewards</h3>
              <p className="text-slate-300">
                Earn points on every swap and stake your tokens for APY
              </p>
            </a>

            {/* Card 3: Referrals */}
            <a href="/referrals" className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-indigo-500 hover:bg-slate-800/70 transition cursor-pointer">
              <div className="text-3xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2">Referral Program</h3>
              <p className="text-slate-300">
                Invite friends and earn bonuses when they trade
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-lg p-12 border border-indigo-500/30 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-slate-300 mb-8">
            Connect your wallet and start earning rewards on Starknet testnet
          </p>
          <a href="/trading" className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold transition">
            Launch App
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>TradingHub © 2024 - Built on Starknet | Powered by Starkzap</p>
        </div>
      </footer>
    </main>
  )
}