import Link from 'next/link';
import type { Metadata } from 'next';
import privacy from '@/data/privacy.json';
import consent from '@/data/consent.json';
import { asset } from '@/lib/asset';
import { CookieSettingsButton } from '@/components/CookieConsent';

export const metadata: Metadata = {
  title: 'Политики — СММ СФЕРА',
  description: 'Политика обработки персональных данных и согласие на обработку персональных данных СММ СФЕРА.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/policies/' },
};

function Paragraphs({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, index) => {
        const isHeading = /^(Термины|Приложение|СОГЛАСИЕ|Согласие|Политика в отношении|Политика обработки|Оператор:|\d+(\.\d+)*\.?\s)/.test(line) && line.length < 180;
        const Tag = index === 0 || isHeading ? 'h3' : 'p';
        const id = isHeading && /^\d+\.\s.*cookie/i.test(line) ? 'cookies' : undefined;
        return <Tag key={`${index}-${line.slice(0, 24)}`} id={id}>{line}</Tag>;
      })}
    </>
  );
}

export default function PoliciesPage() {
  return (
    <main className="legal-page">
      <header className="legal-top">
        <Link href="/" className="legal-back">← На главную</Link>
        <Link className="brand legal-brand" href="/">
          <img src={asset('/assets/logo-red.webp')} alt="" />
          <span>СММ СФЕРА</span>
        </Link>
      </header>

      <div className="legal-wrap">
        <h1>Юридические документы</h1>
        <p className="legal-lead">
          Политика в отношении обработки персональных данных в ред. от 20.12.2026.
          Оператор: ИП Тонкова Алина Сергеевна, ИНН 370228988944, ОГРНИП 326370000064096.
          Офис: г. Иваново, Шереметевский пр-т, 1.
        </p>
        <nav className="legal-toc" aria-label="Содержание документов">
          <a href="#privacy">Политика обработки персональных данных</a>
          <a href="#consent">Согласие на обработку персональных данных</a>
          <a href="#cookies">Политика использования файлов cookie</a>
          <CookieSettingsButton className="legal-toc-button" />
        </nav>

        <article id="privacy" className="legal-doc">
          <h2>Политика обработки персональных данных</h2>
          <Paragraphs lines={privacy} />
        </article>

        <article id="consent" className="legal-doc">
          <h2>Приложение № 1 — Согласие на обработку персональных данных</h2>
          <Paragraphs lines={consent} />
        </article>
      </div>
    </main>
  );
}
