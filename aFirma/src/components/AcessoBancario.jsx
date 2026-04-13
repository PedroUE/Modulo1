import { useState } from 'react'

export default function AcessoBancario() {
  const [estaLogado, setEstaLogado] = useState(false)

  return (
    <div>
      {estaLogado ? (
        <p style={{ fontSize: '1.3rem', fontWeight: 700 }}>🔑 Bem vindo ao Dashboard</p>
      ) : (
        <button onClick={() => setEstaLogado(!estaLogado)}>Fazer Login</button>
      )}
    </div>
  )
}