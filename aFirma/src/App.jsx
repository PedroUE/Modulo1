import BotaoVerde from './components/BotaoVerde'
import CabecalhoLoja from './components/CabecalhoLoja'
import BotaoUniversal from './components/BotaoUniversal'
import CrachaVisitante from './components/CrachaVisitante'
import AvisoSistema from './components/AvisoSistema'
import ContadorLikes from './components/ContadorLikes'
import Disjuntor from './components/Disjuntor'
import CampoDigitacao from './components/CampoDigitacao'
import AcessoBancario from './components/AcessoBancario'
import SenhaSecreta from './components/SenhaSecreta'
import './App.css'

function App() {
  return (
    <main className="app">
      <h1>Lista 2 - React (10 Desafios)</h1>

      <section className="bloco">
        <h2>Modulo 1: Componente</h2>
        <h3>Exercicio 1 - BotaoVerde</h3>
        <BotaoVerde />

        <h3>Exercicio 2 - CabecalhoLoja</h3>
        <CabecalhoLoja />
      </section>

      <section className="bloco">
        <h2>Modulo 2: Props</h2>
        <h3>Exercicio 3 - BotaoUniversal</h3>
        <div className="linha">
          <BotaoUniversal textoBotao="Cadastrar" />
          <BotaoUniversal textoBotao="Login" />
          <BotaoUniversal textoBotao="Recuperar Senha" />
        </div>

        <h3>Exercicio 4 - CrachaVisitante</h3>
        <CrachaVisitante nome="Ana Paula" acesso="Visitante" />

        <h3>Exercicio 5 - AvisoSistema</h3>
        <AvisoSistema mensagem="Servidor em manutencao programada" corAlerta="orange" />
        <AvisoSistema mensagem="Falha critica detectada" corAlerta="red" />
      </section>

      <section className="bloco">
        <h2>Modulo 3: useState</h2>
        <h3>Exercicio 6 - ContadorLikes</h3>
        <ContadorLikes />

        <h3>Exercicio 7 - Disjuntor</h3>
        <Disjuntor />

        <h3>Exercicio 8 - CampoDigitacao</h3>
        <CampoDigitacao />
      </section>

      <section className="bloco">
        <h2>Modulo 4: Condicional e Ternario</h2>
        <h3>Exercicio 9 - AcessoBancario</h3>
        <AcessoBancario />

        <h3>Exercicio 10 - SenhaSecreta</h3>
        <SenhaSecreta />
      </section>
    </main>
  )
}

export default App
