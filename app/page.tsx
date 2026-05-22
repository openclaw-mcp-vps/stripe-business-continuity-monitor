export default function Home() {
  const features = [
    'Webhook-based dispute rate monitoring',
    'Unusual transaction pattern detection',
    'Risk score dashboard updated in real-time',
    'Policy violation early warnings',
    'Backup processor recommendations',
    'Email & Slack alert integrations',
  ]

  const faqs = [
    {
      q: 'How does the risk scoring work?',
      a: 'We analyze your Stripe webhook events — disputes, refunds, chargebacks, and transaction velocity — to compute a rolling risk score. When it crosses a threshold, you get alerted immediately.',
    },
    {
      q: 'Which backup processors do you recommend?',
      a: 'Based on your business type and risk profile, we suggest alternatives like Braintree, Adyen, Square, or PayPal. Each recommendation includes setup guides and migration checklists.',
    },
    {
      q: 'Will this work if my Stripe account is already flagged?',
      a: 'Yes. Even if you have existing flags, the monitor helps you track improvement over time and prepares a continuity plan so you never face unexpected downtime.',
    },
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Payment Risk Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Never Get Blindsided by a{' '}
          <span className="text-[#58a6ff]">Stripe Account Freeze</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Real-time monitoring of your Stripe health signals — dispute rates, transaction anomalies, and policy risks — with instant alerts and backup processor recommendations before it's too late.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Setup in under 5 minutes.</p>
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-xl mx-auto">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-[#8b949e]">
              <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-sm text-[#6e7681] mb-6">per month</p>
          <ul className="text-sm text-[#8b949e] space-y-2 mb-8 text-left">
            <li className="flex gap-2"><span className="text-[#58a6ff]">&#10003;</span> Unlimited webhook monitoring</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">&#10003;</span> Real-time risk score dashboard</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">&#10003;</span> Email + Slack alerts</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">&#10003;</span> Backup processor recommendations</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">&#10003;</span> 30-day event history</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border-b border-[#21262d] pb-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-10">
        &copy; {new Date().getFullYear()} Stripe Business Continuity Monitor. All rights reserved.
      </footer>
    </main>
  )
}
