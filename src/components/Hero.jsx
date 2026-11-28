// Hero: grid de 1 columna en móvil, 2 desde md
function Hero() {
  return (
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
  )
}

export default Hero
