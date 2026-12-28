import { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-purple-500/25 bg-[#0c0819]/90 p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
          Get In Touch
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Have feedback, partnership inquiries, or support questions? Send us a message below.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-purple-500/25 bg-purple-500/10 px-3.5 py-2 text-xs text-purple-200">
          <Mail className="h-4 w-4 text-purple-400" />
          support@adslogica.com
        </div>

        {sent ? (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-sm text-emerald-200">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            <span>Thank you! Your message has been recorded. We will respond shortly.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Mercer"
                className="w-full rounded-xl border border-purple-500/25 bg-[#070410] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-purple-500/25 bg-[#070410] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">Message</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                className="w-full rounded-xl border border-purple-500/25 bg-[#070410] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:from-purple-500 hover:to-fuchsia-500 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
