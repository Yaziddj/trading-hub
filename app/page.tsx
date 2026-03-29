export default function Home() {
  return (
    <main className="w-full min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-400">
            TradingHub
          </div>
          <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Trade & Earn Rewards
        </h1>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Swap tokens and earn rewards on Starknet testnet
        </p>
        <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold">
          Start Trading
        </button>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg bg-slate-800/50 border border-slate-700">
              <div className="text-3xl mb-4">🔄</div>
              <h3 className="text-xl font-bold mb-2">Swaps</h3>
              <p className="text-slate-300">Swap tokens instantly</p>
            </div>
            <div className="p-6 rounded-lg bg-slate-800/50 border border-slate-700">
              <div className="text-3xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">Rewards</h3>
              <p className="text-slate-300">Earn on every transaction</p>
            </div>
            <div className="p-6 rounded-lg bg-slate-800/50 border border-slate-700">
              <div className="text-3xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2">Referrals</h3>
              <p className="text-slate-300">Invite friends and earn</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}