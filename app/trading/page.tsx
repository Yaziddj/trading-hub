'use client'

export default function TradingPage() {
  return (
    <main className="w-full min-h-screen pt-20">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="text-2xl font-bold text-indigo-400">
            TradingHub
          </a>
          <nav className="hidden md:flex gap-8">
            <a href="/trading" className="text-white border-b-2 border-indigo-400">Trading</a>
            <a href="/rewards" className="text-slate-300 hover:text-white">Rewards</a>
            <a href="/referrals" className="text-slate-300 hover:text-white">Referrals</a>
          </nav>
          <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* Trading Section */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Swap Tokens</h1>
          
          {/* Swap Card */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8">
            {/* From Token */}
            <div className="mb-6">
              <label className="block text-slate-300 mb-2">You send</label>
              <div className="flex gap-4">
                <input 
                  type="number" 
                  placeholder="0.0" 
                  className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400"
                />
                <select className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white">
                  <option>ETH</option>
                  <option>STRK</option>
                  <option>USDC</option>
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center mb-6">
              <button className="bg-indigo-600 hover:bg-indigo-700 rounded-lg p-2">
                ⇅
              </button>
            </div>

            {/* To Token */}
            <div className="mb-6">
              <label className="block text-slate-300 mb-2">You receive</label>
              <div className="flex gap-4">
                <input 
                  type="number" 
                  placeholder="0.0" 
                  disabled
                  className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400"
                />
                <select className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white">
                  <option>USDC</option>
                  <option>ETH</option>
                  <option>STRK</option>
                </select>
              </div>
            </div>

            {/* Info */}
            <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
              <div className="flex justify-between text-sm text-slate-300 mb-2">
                <span>Exchange Rate:</span>
                <span>1 ETH = 2000 USDC</span>
              </div>
              <div className="flex justify-between text-sm text-slate-300">
                <span>Rewards Points:</span>
                <span>+100 POINTS</span>
              </div>
            </div>

            {/* Swap Button */}
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 rounded-lg py-3 font-semibold text-white">
              Swap
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}