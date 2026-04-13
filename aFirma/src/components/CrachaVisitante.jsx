import styles from './CrachaVisitante.module.css'

export default function CrachaVisitante({ nome, acesso }) {
  return (
    <div className={styles.cracha}>
      <p className={styles.nome}>{nome}</p>
      <p>Nível de Acesso: {acesso}</p>
    </div>
  )
}