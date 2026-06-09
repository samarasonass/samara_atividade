import { useNavigate, useParams } from 'react-router-dom';
import { FILMES } from '../data/filmes';

function DetalheFilme() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const filme = FILMES.find((item) => item.id === Number(id));

  if (!filme) {
    return (
      <section className="pagina">
        <p>Filme não encontrado.</p>
        <button className="btn-secundario" onClick={() => navigate('/')}>
          Voltar para o início
        </button>
      </section>
    );
  }

  return (
    <section className="pagina-detalhe">
      <button className="btn-secundario" onClick={() => navigate(-1)}>
        Voltar
      </button>

      <div className="detalhe-conteudo">
        <div className="detalhe-capa" aria-hidden="true">🎞️</div>

        <div className="detalhe-info">
          <h1>{filme.titulo}</h1>
          <p className="meta-filme">
            {filme.ano} · {filme.genero} · {filme.duracao} min
          </p>
          <p className="sinopse">{filme.sinopse}</p>
        </div>
      </div>
    </section>
  );
}

export default DetalheFilme;
