import { Link } from 'react-router-dom';
import { useFavoritos } from '../contexts/FavoritosContext';
import type { Filme } from '../types/filme';

interface CartaoFilmeProps {
  filme: Filme;
}

function CartaoFilme({ filme }: CartaoFilmeProps) {
  const { alternarFavorito, estaFavorito } = useFavoritos();
  const favorito = estaFavorito(filme.id);

  return (
    <article className="card-filme">
      <div className="card-capa" aria-hidden="true">🎞️</div>

      <div className="card-info">
        <div className="card-titulo">
          <h3>{filme.titulo}</h3>
          <button
            type="button"
            className={favorito ? 'btn-favorito ativo' : 'btn-favorito'}
            onClick={() => alternarFavorito(filme.id)}
            aria-label={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            title={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            ♥
          </button>
        </div>

        <p>{filme.ano}</p>
        <span className="badge-genero">{filme.genero}</span>
        <Link to={`/filme/${filme.id}`} className="btn-ver">
          Ver detalhes
        </Link>
      </div>
    </article>
  );
}

export default CartaoFilme;
