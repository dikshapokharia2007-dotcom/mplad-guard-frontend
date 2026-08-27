function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-900 px-8 py-5 text-white">
        <h1 className="text-2xl font-bold">MPLADS Guard</h1>
        <p className="text-sm text-slate-300">
          AI-Powered Governance & Monitoring
        </p>
      </header>

      <main className="flex min-h-[80vh] items-center justify-center px-8">
        <div className="max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
            AI-Powered Governance
          </p>

          <h2 className="text-5xl font-bold text-slate-900">
            Transparent & Intelligent Monitoring of MPLADS Projects
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Monitor projects, track fund utilization, and identify potential
            risks through data-driven governance.
          </p>

          <button className="mt-8 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white">
            Explore Platform
          </button>
        </div>
      </main>
    </div>
  )
}

export default LandingPage