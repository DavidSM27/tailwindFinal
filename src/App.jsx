const ventajas = [
  { num: '01', titulo: 'Rutas cerradas', texto: 'Puertos de montaña reservados para el club, con señalización y asistencia en cada curva.' },
  { num: '02', titulo: 'Solo JDM', texto: 'Silvia, AE86, RX-7, Skyline… Si nació en Japón, tiene sitio en la parrilla.' },
  { num: '03', titulo: 'De noche', texto: 'Salimos cuando la carretera se vacía. Café caliente en la cima incluido.' },
]

const rutas = [
  { nombre: 'Puerto de Canencia', km: 14, curvas: 52, nivel: 'Medio' },
  { nombre: 'Alto del León', km: 11, curvas: 38, nivel: 'Fácil' },
  { nombre: 'Puerto de la Morcuera', km: 18, curvas: 71, nivel: 'Difícil' },
]

const datos = [
  { valor: '320', texto: 'socios' },
  { valor: '12', texto: 'puertos' },
  { valor: '48', texto: 'noches al año' },
]

function cambiarTema() {
  document.documentElement.classList.toggle('dark')
}

function App() {
  return (
    <div className="min-h-screen bg-papel font-sans text-tinta dark:bg-asfalto dark:text-papel">
      {/* Navbar: flex, enlaces ocultos en móvil */}
      <header className="sticky top-0 z-10 border-b border-tinta/10 bg-papel/90 backdrop-blur dark:border-papel/10 dark:bg-asfalto/90">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <a href="#" className="font-display text-3xl tracking-wide">
            Tōge<span className="text-hinomaru dark:text-neon">.</span>
          </a>
          <ul className="hidden gap-8 font-medium md:flex">
            <li><a href="#club" className="hover:text-hinomaru dark:hover:text-neon">El club</a></li>
            <li><a href="#rutas" className="hover:text-hinomaru dark:hover:text-neon">Rutas</a></li>
            <li><a href="#unete" className="hover:text-hinomaru dark:hover:text-neon">Únete</a></li>
          </ul>
          <button
            onClick={cambiarTema}
            aria-label="Cambiar tema claro u oscuro"
            className="size-11 cursor-pointer rounded-full border border-tinta/20 text-xl transition hover:bg-tinta/5 focus-visible:ring-2 focus-visible:ring-hinomaru focus-visible:outline-hidden dark:border-papel/20 dark:hover:bg-papel/10 dark:focus-visible:ring-neon"
          >
            <span className="dark:hidden">☾</span>
            <span className="hidden dark:inline">☀</span>
          </button>
        </nav>
      </header>

      <main>
        {/* Hero: grid de 1 columna en móvil, 2 desde md */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-seccion md:grid-cols-2 md:px-8">
          <div className="motion-safe:animate-entrada">
            <p className="mb-4 text-sm font-bold tracking-widest text-hinomaru uppercase dark:text-neon">
              Club de conducción nocturna · Madrid
            </p>
            <h1 className="font-display text-6xl leading-none md:text-7xl lg:text-8xl">
              Las curvas se cogen <span className="text-hinomaru dark:text-neon">de noche</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-piedra dark:text-niebla">
              Rutas de montaña cerradas al tráfico para coches japoneses y la gente que los quiere.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#unete"
                className="rounded-full bg-hinomaru px-6 py-3 font-bold text-papel transition hover:bg-tinta focus-visible:ring-2 focus-visible:ring-tinta focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-95 dark:bg-neon dark:text-asfalto dark:hover:bg-papel dark:focus-visible:ring-papel dark:focus-visible:ring-offset-asfalto"
              >
                Reservar plaza
              </a>
              <a
                href="#rutas"
                className="rounded-full border-2 border-tinta px-6 py-3 font-bold transition hover:bg-tinta hover:text-papel focus-visible:ring-2 focus-visible:ring-hinomaru focus-visible:outline-hidden dark:border-papel dark:hover:bg-papel dark:hover:text-asfalto"
              >
                Ver rutas
              </a>
            </div>
          </div>

          {/* El "sol" de la bandera con el kanji 峠 (tōge = puerto de montaña) */}
          <div className="grid place-items-center motion-safe:animate-entrada">
            <div className="grid aspect-square w-3/4 max-w-sm place-items-center rounded-full bg-hinomaru shadow-xl dark:bg-neon">
              <span lang="ja" aria-hidden="true" className="text-8xl font-bold text-papel md:text-9xl dark:text-asfalto">
                峠
              </span>
            </div>
          </div>
        </section>

        {/* Franja de datos: flex que se reparte */}
        <section className="bg-tinta text-papel dark:bg-carbon">
          <ul className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:justify-around md:px-8">
            {datos.map((d) => (
              <li key={d.texto} className="flex items-baseline gap-3">
                <span className="font-display text-5xl text-ambar">{d.valor}</span>
                <span className="text-lg">{d.texto}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Ventajas: grid 1 → 3 columnas */}
        <section id="club" className="mx-auto max-w-6xl px-4 py-seccion md:px-8">
          <h2 className="font-display text-5xl md:text-6xl">Qué es el club</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ventajas.map((v) => (
              <article key={v.num} className="rounded-tarjeta border border-tinta/10 p-6 dark:border-papel/10 dark:bg-carbon">
                <span className="font-display text-4xl text-hinomaru dark:text-neon">{v.num}</span>
                <h3 className="mt-2 text-xl font-bold">{v.titulo}</h3>
                <p className="mt-2 text-piedra dark:text-niebla">{v.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Rutas: grid 1 → 2 → 3 columnas, efecto group */}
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

        {/* Llamada a la acción */}
        <section id="unete" className="mx-auto max-w-6xl px-4 py-seccion md:px-8">
          <div className="flex flex-col items-start gap-6 rounded-tarjeta bg-hinomaru p-8 text-papel md:flex-row md:items-center md:justify-between md:p-12 dark:bg-neon dark:text-asfalto">
            <div>
              <h2 className="font-display text-5xl">¿Tienes un JDM?</h2>
              <p className="mt-2 text-lg">La primera noche es gratis. Trae el coche, nosotros ponemos la carretera.</p>
            </div>
            <a
              href="mailto:hola@toge.club"
              className="rounded-full bg-papel px-6 py-3 font-bold text-tinta transition hover:bg-tinta hover:text-papel focus-visible:ring-2 focus-visible:ring-papel focus-visible:outline-hidden active:scale-95 dark:bg-asfalto dark:text-papel dark:hover:bg-papel dark:hover:text-asfalto"
            >
              Quiero entrar
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-tinta/10 dark:border-papel/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-piedra sm:flex-row sm:justify-between md:px-8 dark:text-niebla">
          <p>© 2026 Tōge Night Club · Producto inventado</p>
          <p>Conduce con cabeza. Siempre.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
