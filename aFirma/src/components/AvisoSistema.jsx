export default function AvisoSistema({ mensagem, corAlerta }) {
  return (
    <p style={{ color: corAlerta, fontWeight: 'bold' }}>
      {mensagem}
    </p>
  )
}