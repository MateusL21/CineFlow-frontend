export const getImageUrl = (posterPath: string | null, size: string = 'w500'): string => {
  if (!posterPath) {
    return 'https://via.placeholder.com/500x750?text=Sem+Poster';
  }
  
  // Se o posterPath já é uma URL completa
  if (posterPath.startsWith('http')) {
    return posterPath;
  }
  
  // Constrói a URL do TMDB
  return `https://image.tmdb.org/t/p/${size}${posterPath}`;
};