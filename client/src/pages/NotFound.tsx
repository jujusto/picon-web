export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#1A1A1A] flex items-center justify-center px-6">
      <div className="max-w-lg py-16">
        <p className="text-sm uppercase tracking-widest text-[#0A3D91] mb-6">
          PICON · erreur 404
        </p>
        <h1 className="text-4xl sm:text-5xl font-display mb-6">
          Cette page n’existe pas.
        </h1>
        <p className="text-[#666666] leading-relaxed mb-8">
          Le lien a peut-être changé. Retrouvez nos tirages photo, les formats
          disponibles et l’application officielle depuis l’accueil.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/"
            className="rounded-xl bg-[#0A1F44] text-white px-5 py-3 font-semibold"
          >
            Revenir à l’accueil
          </a>
          <a
            href="/tarifs-formats-photo"
            className="rounded-xl border border-[#E5E5E5] px-5 py-3 font-semibold"
          >
            Voir les tarifs
          </a>
        </div>
      </div>
    </main>
  );
}
