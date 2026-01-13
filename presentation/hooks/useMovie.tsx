import { getMovieAction } from "@/core/actions/movie/getMovie.action"
import { getMovieCast } from "@/core/actions/movie/getMovieCast.action"
import { useQuery } from "@tanstack/react-query"

export const useMovie = (id: number) => {
  //-----------One Movie-------------------
        const movieQuery = useQuery({
            queryKey: ['movie', id],
            queryFn: () => getMovieAction(id),
            staleTime: 24 * 60 * 60 * 1000
        })
  //------------Cast-----------------------

        const castQuery = useQuery({
            queryKey: ['movie','cast', id],
            queryFn: () => getMovieCast(id),
            staleTime: 24 * 60 * 60 * 1000
        })

  return {
    movieQuery,
    castQuery
  }


}

