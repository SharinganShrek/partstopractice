'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../components/LanguageContext';

const loginCopy = {
  en: {
    title: 'Summer course sign-in',
    introduction: 'The Khan Academy Türkçe × FIRST summer course is taught in Turkish. Sign in with the email address you used to enroll.',
    email: 'Email address',
    placeholder: 'student@example.org',
    send: 'Email me a sign-in link',
    sending: 'Sending…',
    sent: 'Check your inbox and spam folder for your sign-in link.',
    notEnrolled: 'We couldn’t find this email address on the course list. Please contact your instructor.',
    error: 'We couldn’t send a sign-in link. Please try again.',
    hint: 'You stay signed in on this browser. Request another link if you sign out, change browsers or use a new device.',
  },
  tr: {
    title: 'Yaz Kursu Girişi',
    introduction: 'Khan Academy Türkçe × FIRST Yaz Kursu için kayıtlı e-posta adresinizle giriş yapın.',
    email: 'E-posta adresi',
    placeholder: 'ornek@okul.edu.tr',
    send: 'Giriş bağlantısı gönder',
    sending: 'Gönderiliyor…',
    sent: 'Giriş bağlantısı e-posta adresinize gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin.',
    notEnrolled: 'Bu e-posta adresi kurs kaydında bulunamadı. Lütfen eğitmeninizle iletişime geçin.',
    error: 'Giriş bağlantısı gönderilemedi. Lütfen tekrar deneyin.',
    hint: 'Bu tarayıcıda oturumunuz açık kalır. Çıkış yaparsanız, tarayıcı veya cihaz değiştirirseniz yeni bağlantı isteyin.',
  },
};

export default function KursLoginPage() {
  const { language, setLanguage, t } = useLanguage();
  const locale = language === 'tr' ? 'tr' : 'en';
  const copy = loginCopy[locale];
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'notEnrolled' | 'error'>('idle');

  useEffect(() => {
    document.title = `${copy.title} | FIRST Parts to Practice`;
  }, [copy]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/kurs/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (response.status === 403) {
        setStatus('notEnrolled');
      } else {
        const data = await response.json();
        setStatus(response.ok && data.success ? 'sent' : 'error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="card w-full max-w-md p-8 shadow-lg" lang={locale} dir="ltr">
        <div className="flex justify-between text-sm text-primary font-medium mb-6">
          <Link href="/" lang={language}>← {t('nav.home')}</Link>
          <button
            type="button"
            lang={locale === 'en' ? 'tr' : 'en'}
            onClick={() => setLanguage(locale === 'en' ? 'tr' : 'en')}
          >
            {locale === 'en' ? 'Türkçe' : 'English'}
          </button>
        </div>
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-text-body mb-2">{copy.title}</h1>
          <p className="text-text-muted text-sm">{copy.introduction}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-body mb-1.5">
              {copy.email}
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy.placeholder}
              className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {(status === 'notEnrolled' || status === 'error') && (
            <div role="alert" className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {copy[status]}
            </div>
          )}

          {status === 'sent' && (
            <div role="status" className="px-4 py-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
              {copy.sent}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary w-full py-3 rounded-lg font-semibold disabled:opacity-60"
          >
            {status === 'sending' ? copy.sending : copy.send}
          </button>
        </form>
        <p className="mt-6 text-xs text-text-muted">{copy.hint}</p>
      </div>
    </div>
  );
}
