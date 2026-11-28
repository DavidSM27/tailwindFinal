const rutas = [
  { nombre: 'Puerto de Canencia', km: 14, curvas: 52, nivel: 'Medio' },
  { nombre: 'Alto del León', km: 11, curvas: 38, nivel: 'Fácil' },
  { nombre: 'Puerto de la Morcuera', km: 18, curvas: 71, nivel: 'Difícil' },
]

// Rutas: grid 1 → 2 → 3 columnas, efecto group
function Rutas() {
  return (
    <section id="rutas" className="bg-tinta/5 py-seccion dark:bg-carbon/50">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <h2 className="font-display text-5xl md:text-6xl">Próximas rutas</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rutas.map((r) => (
            <a
              key={r.nombre}
              href="#unete"
              className="group flex flex-col gap-4 rounded-tarjeta bg-papel p-6 shadow-md transition hover:shadow-xl focus-visible:ring-2 focus-visible:ring-hinomaru focus-visible:outline-hidden dark:bg-asfalto dark:focus-visible:ring-neon"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-ambar px-3 py-1 text-sm font-bold text-tinta">{r.nivel}</span>
                <span
                  aria-hidden="true"
                  className="text-2xl transition group-hover:translate-x-1 group-hover:text-hinomaru dark:group-hover:text-neon"
                >
                  →
                </span>
              </div>
              <h3 className="font-display text-3xl group-hover:text-hinomaru dark:group-hover:text-neon">{r.nombre}</h3>
              <dl className="flex gap-6 text-piedra dark:text-niebla">
                <div>
                  <dt className="text-sm">Distancia</dt>
                  <dd className="text-lg font-bold text-tinta dark:text-papel">{r.km} km</dd>
                </div>
                <div>
                  <dt className="text-sm">Curvas</dt>
                  <dd className="text-lg font-bold text-tinta dark:text-papel">{r.curvas}</dd>
                </div>
              </dl>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Rutas
