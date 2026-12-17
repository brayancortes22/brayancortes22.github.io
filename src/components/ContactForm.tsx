import { useState, type FormEvent } from 'react';
import { Mail, Send } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { Locale } from '../types/portfolio';

interface ContactFormProps {
  locale: Locale;
  targetEmail: string;
}

export function ContactForm({ locale, targetEmail }: ContactFormProps) {
  const t = UI_TEXT[locale];
  const [honeypot, setHoneypot] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') return;

    const subject = encodeURIComponent(`Contacto Portafolio BSCL — ${name}`);
    const body = encodeURIComponent(`${message}\n\nResponder a: ${email}`);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="pt-5 border-t border-white/10">
      <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3 flex items-center gap-2">
        <Mail className="w-3.5 h-3.5" /> {t.drawerContactTitle}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="website_url"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
          aria-hidden="true"
        />
        <div className="grid sm:grid-cols-2 gap-2.5">
          <input
            type="text"
            required
            placeholder={t.placeholderName}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
          />
          <input
            type="email"
            required
            placeholder={t.placeholderEmail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
          />
        </div>
        <textarea
          required
          rows={3}
          placeholder={t.placeholderMessage}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
        />
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs transition cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          {sent ? t.sendingFormBtn : t.sendFormBtn}
        </button>
      </form>
    </section>
  );
}
