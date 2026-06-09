import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface FavoritosContextValue {
  favoritos: number[];
  alternarFavorito: (id: number) => void;
  estaFavorito: (id: number) => boolean;
}

const FavoritosContext = createContext<FavoritosContextValue | undefined>(undefined);

interface FavoritosProviderProps {
  children: ReactNode;
}

export function FavoritosProvider({ children }: FavoritosProviderProps) {
  const [favoritos, setFavoritos] = useState<number[]>(() => {
    const favoritosSalvos = localStorage.getItem('cineapp:favoritos');
    return favoritosSalvos ? JSON.parse(favoritosSalvos) as number[] : [];
  });

  useEffect(() => {
    localStorage.setItem('cineapp:favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  function alternarFavorito(id: number) {
    setFavoritos((favoritosAtuais) =>
      favoritosAtuais.includes(id)
        ? favoritosAtuais.filter((favoritoId) => favoritoId !== id)
        : [...favoritosAtuais, id],
    );
  }

  function estaFavorito(id: number) {
    return favoritos.includes(id);
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, alternarFavorito, estaFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  const contexto = useContext(FavoritosContext);

  if (!contexto) {
    throw new Error('useFavoritos deve ser usado dentro de FavoritosProvider');
  }

  return contexto;
}
