import { readFileSync } from 'node:fs';
import path from 'node:path';

// Teks hukum disalin dari situs lama (content/*.html) dan dirender saat build.
export default function LegalPage({ slug, title, updated }) {
  const html = readFileSync(path.join(process.cwd(), 'content', `${slug}.html`), 'utf8');
  const toc = [...html.matchAll(/<section id="([^"]+)"><h2>([^<]+)<\/h2>/g)].map(([, id, label]) => [id, label]);

  return (
    <div className="legal">
      <div className="legal-head">
        <h1>{title}</h1>
        <p>Terakhir diperbarui: {updated}</p>
      </div>
      <div className="legal-body">
        <nav className="legal-toc" aria-labelledby="toc-title">
          <h2 id="toc-title">Daftar isi</h2>
          <ol>
            {toc.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label.replace(/^\d+\.\s*/, '')}</a></li>
            ))}
          </ol>
        </nav>
        <article className="legal-text" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}
