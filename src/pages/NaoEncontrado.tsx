import { Link } from 'react-router-dom';

function NaoEncontrado() {
  return (
    <section className="pagina texto-pagina">
      <h1>Página não encontrada</h1>
      <p>O endereço acessado não existe neste projeto.</p>
      <Link to="/" className="btn-ver">Voltar para o início</Link>
    </section>
  );
}

export default NaoEncontrado;
