import { getMovieAction } from "@/core/actions/movie/getMovie.action"
import { useQuery } from "@tanstack/react-query"

export const useMovie = (id: number) => {
        const movieQuery = useQuery({
            queryKey: ['movie', id],
            queryFn: () => getMovieAction(id),
            staleTime: 24 * 60 * 60 * 1000
        })

  return {
    movieQuery
  }
}

