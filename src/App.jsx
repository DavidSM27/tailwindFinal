import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Datos from './components/Datos.jsx'
import Ventajas from './components/Ventajas.jsx'
import Rutas from './components/Rutas.jsx'
import Unete from './components/Unete.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="min-h-screen bg-papel font-sans text-tinta dark:bg-asfalto dark:text-papel">
      <Navbar />
      <main>
        <Hero />
        <Datos />
        <Ventajas />
        <Rutas />
        <Unete />
      </main>
      <Footer />
    </div>
  )
}

export default App
