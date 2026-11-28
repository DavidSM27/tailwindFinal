function cambiarTema() {
  document.documentElement.classList.toggle('dark')
}

// Navbar: flex, enlaces ocultos en móvil
function Navbar() {
  return (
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
  )
}

export default Navbar
