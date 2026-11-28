const datos = [
  { valor: '320', texto: 'socios' },
  { valor: '12', texto: 'puertos' },
  { valor: '48', texto: 'noches al año' },
]

// Franja de datos: flex que se reparte
function Datos() {
  return (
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
  )
}

export default Datos
