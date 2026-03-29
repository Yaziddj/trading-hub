'use client'

export default function RewardsPage() {
  return (
    <main className="w-full min-h-screen pt-20">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="text-2xl font-bold text-indigo-400">
            TradingHub
          </a>
          <nav className="hidden md:flex gap-8">
            <a href="/trading" className="text-slate-300 hover:text-white">Trading</a>
            <a href="/rewards" className="text-white border-b-2 border-indigo-400">Rewards</a>
            <a href="/referrals" className="text-slate-300 hover:text-white">Referrals</a>
          </nav>
          <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* Rewards Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Your Rewards</h1>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <p className="text-slate-300 mb-2">Total Points</p>
              <p className="text-3xl font-bold text-indigo-400">2,450</p>
              <p className="text-sm text-slate-400 mt-2">+250 this week</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <p className="text-slate-300 mb-2">Staking Yield</p>
              <p className="text-3xl font-bold text-green-400">$125.50</p>
              <p className="text-sm text-slate-400 mt-2">10% APY</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <p className="text-slate-300 mb-2">Referral Bonus</p>
              <p className="text-3xl font-bold text-purple-400">$42.00</p>
              <p className="text-sm text-slate-400 mt-2">From 3 friends</p>
            </div>
          </div>

          {/* Rewards History */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Recent Rewards</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <p className="font-semibold">Swap Reward</p>
                  <p className="text-sm text-slate-400">ETH → USDC</p>
                </div>
                <p className="font-bold text-indigo-400">+100 points</p>
              </div>

              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <p className="font-semibold">Staking Yield</p>
                  <p className="text-sm text-slate-400">Daily interest</p>
                </div>
                <p className="font-bold text-green-400">+$5.25</p>
              </div>

              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <p className="font-semibold">Referral Bonus</p>
                  <p className="text-sm text-slate-400">Friend swapped</p>
                </div>
                <p className="font-bold text-purple-400">+$10.50</p>
              </div>

              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <p className="font-semibold">Swap Reward</p>
                  <p className="text-sm text-slate-400">STRK → USDC</p>
                </div>
                <p className="font-bold text-indigo-400">+75 points</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-4">
            <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 rounded-lg py-3 font-semibold">
              Claim Rewards
            </button>
            <button className="flex-1 border border-slate-600 hover:border-slate-400 rounded-lg py-3 font-semibold">
              View Details
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}