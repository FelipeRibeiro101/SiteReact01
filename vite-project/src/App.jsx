import { useState } from 'react'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import './App.css'

function App() {
  const [paginaAtiva, setPaginaAtiva] = useState('Home')

  return (
    <>
      <Header
        paginaAtiva={paginaAtiva}
        aoMudarPagina={setPaginaAtiva}
      />

      <main className="conteudo-principal">
        <Home />
      </main>
    </>
  )
}

export default App