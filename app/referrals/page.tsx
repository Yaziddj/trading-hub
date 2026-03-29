'use client'

export default function ReferralsPage() {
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
            <a href="/rewards" className="text-slate-300 hover:text-white">Rewards</a>
            <a href="/referrals" className="text-white border-b-2 border-indigo-400">Referrals</a>
          </nav>
          <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* Referrals Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Invite Friends</h1>

          {/* Referral Stats */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <p className="text-slate-300 mb-2">Friends Invited</p>
              <p className="text-4xl font-bold text-indigo-400">3</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <p className="text-slate-300 mb-2">Total Earnings</p>
              <p className="text-4xl font-bold text-green-400">$42.50</p>
            </div>
          </div>

          {/* Your Referral Code */}
          <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4">Your Referral Code</h2>
            <p className="text-slate-300 mb-6">Share this code with friends. They earn 10% bonus on first swap, you earn $1 per referral.</p>
            
            <div className="flex gap-4 items-center">
              <div className="flex-1 bg-slate-900/50 border border-slate-700 rounded-lg px-6 py-4">
                <p className="text-2xl font-bold text-indigo-400">YAZID2024</p>
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-700 rounded-lg px-6 py-4 font-semibold">
                Copy
              </button>
            </div>

            <p className="text-sm text-slate-400 mt-4">Referral link: trading-hub.io/?ref=YAZID2024</p>
          </div>

          {/* Referred Friends */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Friends You've Invited</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <p className="font-semibold">0x123...456</p>
                  <p className="text-sm text-slate-400">Joined 2 days ago</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-400">+$15.50</p>
                  <p className="text-sm text-slate-400">5 swaps</p>
                </div>
              </div>

              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <p className="font-semibold">0x789...012</p>
                  <p className="text-sm text-slate-400">Joined 5 days ago</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-400">+$22.00</p>
                  <p className="text-sm text-slate-400">12 swaps</p>
                </div>
              </div>

              <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <p className="font-semibold">0x345...678</p>
                  <p className="text-sm text-slate-400">Joined 1 week ago</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-400">+$5.00</p>
                  <p className="text-sm text-slate-400">2 swaps</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bonus Tiers */}
          <div className="mt-12 bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Bonus Tiers</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                <span>Invite 1 friend</span>
                <span className="text-indigo-400 font-bold">+5% Swap Rewards</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                <span>Invite 5 friends</span>
                <span className="text-purple-400 font-bold">+10% Swap Rewards</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                <span>Invite 10+ friends</span>
                <span className="text-green-400 font-bold">+20% Swap Rewards</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}