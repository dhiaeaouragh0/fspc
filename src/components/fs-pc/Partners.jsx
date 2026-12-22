import React from 'react';

// Names as given by the client. note: the small line under the name.
const partners = [
  { name: 'EURL VLP', note: 'Fourniture' },
  { name: 'Algérie Poste', note: 'EPIC · Direction' },
  { name: 'Banque BDL', note: 'DSM' },
  { name: 'EURL ZTE', note: 'Fourniture, installation et mise en service' },
  { name: 'EURL Fiorentini' },
  { name: 'Divindus ZI' },
  { name: 'Kotama Agri Food' },
  { name: 'EURL PSGA', note: 'Location de machines · 2024–2026' },
  { name: 'Banque BNH' },
  { name: 'Banque BADR' },
  { name: 'MDN', note: 'DCM' },
  { name: 'Hôtel Sofitel Alger', note: 'EGT Centre' },
];

export default function Partners() {
  return (
    <section id="partenaires" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--accent))] font-semibold">
            03 — Partenariat
          </p>
          <h2 className="mt-3 font-heading text-4xl sm:text-5xl font-600 text-[hsl(var(--primary))] text-balance">
            Ils nous font confiance.
          </h2>
          <p className="mt-5 text-lg text-[hsl(var(--accent))] leading-relaxed">
            Banques, institutions et entreprises avec lesquelles nous travaillons.
          </p>
        </div>

        {/* The 1px gaps over the border colour draw the lines between the cells. */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden super-ellipse border border-border bg-border">
          {partners.map((p) => (
            <li
              key={p.name}
              className="flex flex-col justify-center min-h-32 lg:min-h-36 p-5 sm:p-7 bg-[hsl(var(--background))]"
            >
              <span className="font-heading text-lg sm:text-2xl font-600 leading-tight text-[hsl(var(--primary))]">
                {p.name}
              </span>
              {p.note && (
                <span className="mt-1.5 text-sm leading-snug text-[hsl(var(--accent))]">{p.note}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
