function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
    
    <div>
      <h1 className="text-2xl font-bold text-slate-900">
        MPLADS Guard
      </h1>
      <p className="text-xs text-slate-500">
        AI-Powered Governance & Monitoring
      </p>
    </div>

    <nav className="flex items-center gap-8 text-sm font-medium text-slate-700">
      <a href="#about" className="hover:text-blue-700">
        About
      </a>

      <a href="#features" className="hover:text-blue-700">
        Features
      </a>

      <a href="#monitoring" className="hover:text-blue-700">
        Monitoring
      </a>

      <button className="rounded-lg bg-blue-700 px-5 py-2.5 text-white hover:bg-blue-800">
        Login
      </button>
    </nav>

  </div>
</header>
<main className="bg-slate-50 px-8 py-20">
  <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

    {/* Left side */}
    <div>
      <p className="mb-5 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
        AI-Powered Governance
      </p>

      <h2 className="text-5xl font-bold leading-tight text-slate-900">
        Transparent & Intelligent
        <span className="block text-blue-700">
          Monitoring of MPLADS Projects
        </span>
      </h2>

      <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
        Monitor projects, track fund utilization, detect anomalies and
        improve accountability through data-driven governance.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800">
          Explore Platform
        </button>

        <button className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100">
          Learn More
        </button>
      </div>
    </div>

    {/* Right side */}
    <div className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">

      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Project Monitoring</p>
          <h3 className="text-2xl font-bold text-slate-900">
            MPLADS Overview
          </h3>
        </div>

        <div className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          ● Live
        </div>
      </div>

      <div className="flex h-64 items-center justify-center rounded-xl bg-blue-50">
        <div className="text-center">
          <div className="text-7xl">🇮🇳</div>
          <p className="mt-4 font-semibold text-slate-800">
            Nationwide Project Monitoring
          </p>
          <p className="mt-1 text-sm text-slate-500">
            AI-assisted governance & risk detection
          </p>
        </div>
      </div>


    </div>

  </div>
</main>
<section className="bg-white px-8 py-16">
  <div className="mx-auto max-w-7xl">
    <div className="mb-10 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
        Platform Capabilities
      </p>

      <h2 className="mt-2 text-3xl font-bold text-slate-900">
        Smarter Monitoring. Better Governance.
      </h2>
    </div>

    <div className="grid gap-6 md:grid-cols-3">

      <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="mb-5 text-4xl">🤖</div>
        <h3 className="text-xl font-bold text-slate-900">
          AI Risk Detection
        </h3>
        <p className="mt-3 leading-7 text-slate-600">
          Identify unusual patterns, potential irregularities and
          project risks using AI-assisted analysis.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="mb-5 text-4xl">₹</div>
        <h3 className="text-xl font-bold text-slate-900">
          Fund Tracking
        </h3>
        <p className="mt-3 leading-7 text-slate-600">
          Monitor sanctioned funds, expenditure and utilization
          to improve financial transparency.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="mb-5 text-4xl">📍</div>
        <h3 className="text-xl font-bold text-slate-900">
          Project Monitoring
        </h3>
        <p className="mt-3 leading-7 text-slate-600">
          Track project progress and identify delayed or
          high-risk projects across different locations.
        </p>
      </div>

    </div>
  </div>
</section>
<section className="bg-slate-50 px-8 py-16">
  <div className="mx-auto max-w-7xl text-center">

    <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
      How It Works
    </p>

    <h2 className="mt-2 text-3xl font-bold text-slate-900">
      From Project Data to Actionable Insights
    </h2>

    <div className="mt-12 grid gap-6 md:grid-cols-4">

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="text-3xl">📊</div>
        <h3 className="mt-4 font-bold text-slate-900">
          1. Collect Data
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Project, fund and execution data is brought together in one platform.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="text-3xl">🤖</div>
        <h3 className="mt-4 font-bold text-slate-900">
          2. AI Analysis
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          AI-assisted analysis identifies unusual patterns and potential risks.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="text-3xl">⚠️</div>
        <h3 className="mt-4 font-bold text-slate-900">
          3. Detect Risks
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Alerts highlight delayed projects, anomalies and financial concerns.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="text-3xl">✅</div>
        <h3 className="mt-4 font-bold text-slate-900">
          4. Take Action
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Authorities can review risks and make informed decisions.
        </p>
      </div>

    </div>
  </div>
</section>
<section className="bg-white px-8 py-14">
  <div className="mx-auto max-w-7xl">

    <div className="mb-8 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
        Platform at a Glance
      </p>

      <h2 className="mt-2 text-2xl font-bold text-slate-900">
        Key Governance Capabilities
      </h2>
    </div>

    <div className="grid gap-6 md:grid-cols-3">

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-lg font-bold text-slate-900">
          Project Monitoring
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Track project progress, execution status and potential delays.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-lg font-bold text-slate-900">
          Fund Utilization
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Monitor sanctioned funds, expenditure and utilization patterns.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-lg font-bold text-slate-900">
          AI Risk Analysis
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Identify anomalies and potential project risks using AI-assisted analysis.
        </p>
      </div>

    </div>
  </div>
</section>g
<footer className="border-t border-slate-200 bg-slate-900 px-8 py-8 text-white">
      <div className="mx-auto max-w-7xl text-center">

        <h3 className="text-lg font-bold">
          MPLADS Guard
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          AI-Powered Governance & Monitoring
        </p>

        <p className="mt-4 text-xs text-slate-500">
          Towards Transparent & Accountable Project Governance
        </p>

        <div className="mx-auto mt-5 flex h-1 max-w-xs overflow-hidden rounded-full">
          <div className="w-1/3 bg-orange-500"></div>
          <div className="w-1/3 bg-white"></div>
          <div className="w-1/3 bg-green-600"></div>
        </div>

        <p className="mt-5 text-xs text-slate-500">
          © 2026 MPLADS Guard • Digital Governance Platform
        </p>

      </div>
    </footer>
    </div>
    
    
  )
}

export default LandingPage