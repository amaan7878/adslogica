export function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-purple-500/25 bg-[#0c0819]/90 p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
          Legal Documentation
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 font-mono text-xs text-slate-400">
          Last Updated: December 28, 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="font-display text-lg font-semibold text-white">1. Overview</h2>
            <p className="mt-2">
              AdsLogica (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Platform&rdquo;) respects your privacy. This Privacy Policy explains how we handle information when you visit AdsLogica, play our browser games, use our client-side tools, or interact with future third-party advertising partners.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">2. Information We Collect</h2>
            <p className="mt-2">
              Our utility tools (such as the Password Generator, JSON Formatter, Gradient Studio, and Word Counter) run locally in your browser. We do not transmit or store your tool inputs on our servers. Local preferences—such as cookie consent choices and game high scores—are stored in your browser&apos;s <code className="text-purple-300">localStorage</code>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">3. Third-Party Advertising Partners</h2>
            <p className="mt-2">
              AdsLogica is structured to integrate independent advertising networks, including <strong>Adsterra</strong>, <strong>AADS</strong>, <strong>Monetag</strong>, and <strong>Mindiad</strong>. Once activated, these third-party vendors may use cookies, web beacons, or similar technologies to serve relevant advertisements and measure campaign performance in accordance with their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">4. Cookie &amp; Privacy Controls</h2>
            <p className="mt-2">
              You can manage your cookie preferences at any time using the <strong>Cookie Preferences</strong> button in the site footer, or by adjusting your browser settings to block or clear cookies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">5. Contact</h2>
            <p className="mt-2">
              For privacy inquiries or data requests, please reach out via our Contact Us page or email <span className="text-purple-300">support@adslogica.com</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
