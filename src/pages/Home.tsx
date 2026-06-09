import { useSearchParams } from 'react-router-dom';
import CartaoFilme from '../components/CartaoFilme';
import { FILMES } from '../data/filmes';
import { useFilmeFiltrado } from '../hooks/useFilmeFiltrado';

const GENEROS = ['Todos', 'Ação', 'Ficção Científica', 'Crime'];

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const busca = searchParams.get('busca') ?? '';
  const generoSelecionado = searchParams.get('genero') ?? 'Todos';
  const filmesFiltrados = useFilmeFiltrado(FILMES, busca, generoSelecionado);

  function atualizarFiltros(novaBusca: string, novoGenero = generoSelecionado) {
    const params = new URLSearchParams();

    if (novaBusca) {
      params.set('busca', novaBusca);
    }

    if (novoGenero !== 'Todos') {
      params.set('genero', novoGenero);
    }

    setSearchParams(params);
  }

  return (
    <section className="pagina">
      <div className="cabecalho-pagina">
        <h1>Catálogo de filmes</h1>
        <p>Escolha um filme para ver os detalhes.</p>
      </div>

      <div className="filtros-home">
        <label className="campo-busca">
          <span>Buscar filme</span>
          <input
            type="search"
            value={busca}
            onChange={(event) => atualizarFiltros(event.target.value)}
            placeholder="Digite o nome do filme"
          />
        </label>

        <div className="filtro-generos" aria-label="Filtrar por gênero">
          {GENEROS.map((genero) => (
            <button
              key={genero}
              type="button"
              className={generoSelecionado === genero ? 'btn-genero ativo' : 'btn-genero'}
              onClick={() => atualizarFiltros(busca, genero)}
            >
              {genero}
            </button>
          ))}
        </div>
      </div>

      {filmesFiltrados.length > 0 ? (
        <div className="grid-filmes">
          {filmesFiltrados.map((filme) => (
            <CartaoFilme key={filme.id} filme={filme} />
          ))}
        </div>
      ) : (
        <p className="mensagem-vazia">Nenhum filme encontrado.</p>
      )}
    </section>
  );
}

export default Home;
