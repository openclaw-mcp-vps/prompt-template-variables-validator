export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Prompt Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Validate Prompt Variables<br />
          <span className="text-[#58a6ff]">Before They Break Production</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Parse prompt templates, extract variables, and run validation tests across hundreds of input combinations. Catch undefined variables, type mismatches, and edge cases before your users do.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Validating — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for trial. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {["Variable extraction", "Edge case testing", "Type mismatch detection", "Batch test cases", "Detailed reports"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-4 py-1.5 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-xl">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to ship reliable prompts</p>
          <div className="text-5xl font-extrabold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#6e7681] text-xs mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited prompt templates",
              "Auto variable extraction",
              "Batch test case runner",
              "Missing variable reports",
              "Type mismatch alerts",
              "Edge case detection",
              "Export results as JSON/CSV"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">What prompt formats are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support all major variable syntaxes including <code className="text-[#58a6ff]">{'{{variable}}'}</code>, <code className="text-[#58a6ff]">{'${variable}'}</code>, and <code className="text-[#58a6ff]">{'{variable}'}</code> used in LangChain, OpenAI, and custom templates.</p>
          </div>
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">How does batch testing work?</h3>
            <p className="text-[#8b949e] text-sm">Upload a CSV or JSON file with test cases. The validator runs each case against your template and flags any missing variables, null values, or type mismatches in a detailed report.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">Can I integrate this into my CI/CD pipeline?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Pro subscribers get API access to run validations programmatically and block deployments when prompt tests fail — just like unit tests for your prompts.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Prompt Template Variables Validator. All rights reserved.
      </footer>
    </main>
  )
}
