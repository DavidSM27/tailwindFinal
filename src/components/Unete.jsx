// Llamada a la acción
function Unete() {
  return (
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
  )
}

export default Unete
