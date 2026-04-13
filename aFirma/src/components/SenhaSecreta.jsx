import { useState } from 'react'

export default function SenhaSecreta() {
  const [senha, setSenha] = useState('')

  return (
    <div>
      <input
        type="text"
        value={senha}
        onChange={(event) => setSenha(event.target.value)}
        placeholder="Digite a senha secreta"
      />
      <p style={{ color: senha === 'REACT123' ? 'limegreen' : 'red' }}>
        {senha === 'REACT123' ? 'Acesso Concedido' : 'Acesso Negado!'}
      </p>
    </div>
  )
}