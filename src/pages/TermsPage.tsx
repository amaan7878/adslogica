export function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-purple-500/25 bg-[#0c0819]/90 p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
          Legal Documentation
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-2 font-mono text-xs text-slate-400">
          Last Updated: December 28, 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="font-display text-lg font-semibold text-white">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using AdsLogica, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">2. Permitted Use</h2>
            <p className="mt-2">
              AdsLogica provides browser-based games, developer/creator utilities, and digital entertainment for personal, non-commercial use. You agree not to automate, scrape, generate artificial impressions, or interfere with site infrastructure or advertising scripts.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">3. Third-Party Links &amp; Advertisements</h2>
            <p className="mt-2">
              Our platform may display third-party advertisements or links to external websites. AdsLogica is not responsible for the content, privacy practices, or availability of external sites.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">4. Disclaimer of Warranties</h2>
            <p className="mt-2">
              All tools, games, and content on AdsLogica are provided &ldquo;as is&rdquo; without warranties of any kind, express or implied.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
