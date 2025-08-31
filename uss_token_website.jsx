import { useState } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { InjectedConnector } from "wagmi/connectors/injected";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect({ connector: new InjectedConnector() });
  const { disconnect } = useDisconnect();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center h-screen text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-black"></div>
        <h1 className="text-6xl font-extrabold tracking-tight z-10">
          USS Token
        </h1>
        <p className="mt-6 text-lg max-w-2xl z-10">
          Powering the next generation of quant trading with advanced AI-driven indicators, token-gated access, and staking rewards.
        </p>
        <div className="mt-8 flex gap-4 z-10">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-2xl shadow-lg text-lg font-semibold">
            Whitepaper
          </button>
          {isConnected ? (
            <button
              onClick={() => disconnect()}
              className="px-6 py-3 border border-blue-600 hover:bg-blue-600/20 rounded-2xl shadow-lg text-lg font-semibold"
            >
              Disconnect ({address.slice(0, 6)}...{address.slice(-4)})
            </button>
          ) : (
            <button
              onClick={() => connect()}
              className="px-6 py-3 border border-blue-600 hover:bg-blue-600/20 rounded-2xl shadow-lg text-lg font-semibold"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </section>

      {/* Why USS */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-blue-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Why USS?</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            USS is more than just a token — it is the backbone of the USS SYSTEMS ecosystem. Holding USS unlocks exclusive access to our quant-grade TradingView indicators, automated signals, staking rewards, and community governance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-6 bg-blue-950/40 rounded-2xl shadow-xl">
              <h3 className="text-xl font-semibold mb-3">Signal Access</h3>
              <p className="text-gray-400">Unlock TradingView signals and quant indicators by holding USS tokens.</p>
            </div>
            <div className="p-6 bg-blue-950/40 rounded-2xl shadow-xl">
              <h3 className="text-xl font-semibold mb-3">Staking</h3>
              <p className="text-gray-400">Stake USS to earn rewards and unlock PRO/ELITE trading features.</p>
            </div>
            <div className="p-6 bg-blue-950/40 rounded-2xl shadow-xl">
              <h3 className="text-xl font-semibold mb-3">Governance</h3>
              <p className="text-gray-400">Vote on ecosystem decisions and guide the future of USS SYSTEMS.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tokenomics */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Tokenomics</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="p-4 bg-blue-950/30 rounded-2xl">
              <h3 className="text-2xl font-bold">50%</h3>
              <p className="text-gray-400">Community & Ecosystem</p>
            </div>
            <div className="p-4 bg-blue-950/30 rounded-2xl">
              <h3 className="text-2xl font-bold">20%</h3>
              <p className="text-gray-400">Development</p>
            </div>
            <div className="p-4 bg-blue-950/30 rounded-2xl">
              <h3 className="text-2xl font-bold">15%</h3>
              <p className="text-gray-400">Treasury & DAO</p>
            </div>
            <div className="p-4 bg-blue-950/30 rounded-2xl">
              <h3 className="text-2xl font-bold">10%</h3>
              <p className="text-gray-400">Team</p>
            </div>
            <div className="p-4 bg-blue-950/30 rounded-2xl">
              <h3 className="text-2xl font-bold">5%</h3>
              <p className="text-gray-400">Partnerships</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-24 px-6 bg-gradient-to-b from-blue-950 to-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Roadmap</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            <div className="p-6 bg-blue-950/40 rounded-2xl">
              <h3 className="font-bold text-xl mb-2">Phase 1</h3>
              <p className="text-gray-400">Launch USS Token, initial website, and invite-only TradingView indicators.</p>
            </div>
            <div className="p-6 bg-blue-950/40 rounded-2xl">
              <h3 className="font-bold text-xl mb-2">Phase 2</h3>
              <p className="text-gray-400">Integrate staking and token-gated signals dashboard.</p>
            </div>
            <div className="p-6 bg-blue-950/40 rounded-2xl">
              <h3 className="font-bold text-xl mb-2">Phase 3</h3>
              <p className="text-gray-400">Expand ecosystem with portfolio optimizer and AI-driven trading assistants.</p>
            </div>
            <div className="p-6 bg-blue-950/40 rounded-2xl">
              <h3 className="font-bold text-xl mb-2">Phase 4</h3>
              <p className="text-gray-400">Full DAO governance, quant hedge fund, and advanced trading suite.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-500 bg-black border-t border-gray-800">
        <p>© 2025 USS SYSTEMS. All rights reserved.</p>
      </footer>
    </div>
  );
}
