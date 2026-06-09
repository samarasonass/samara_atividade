import type { Filme } from '../types/filme';

export function useFilmeFiltrado(filmes: Filme[], busca: string, genero: string) {
  const textoBusca = busca.trim().toLowerCase();

  return filmes.filter((filme) => {
    const combinaComBusca = filme.titulo.toLowerCase().includes(textoBusca);
    const combinaComGenero = genero === 'Todos' || filme.genero === genero;

    return combinaComBusca && combinaComGenero;
  });
}
