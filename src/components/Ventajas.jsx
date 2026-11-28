const ventajas = [
  { num: '01', titulo: 'Rutas cerradas', texto: 'Puertos de montaña reservados para el club, con señalización y asistencia en cada curva.' },
  { num: '02', titulo: 'Solo JDM', texto: 'Silvia, AE86, RX-7, Skyline… Si nació en Japón, tiene sitio en la parrilla.' },
  { num: '03', titulo: 'De noche', texto: 'Salimos cuando la carretera se vacía. Café caliente en la cima incluido.' },
]

// Ventajas: grid 1 → 3 columnas
function Ventajas() {
  return (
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
  )
}

export default Ventajas
