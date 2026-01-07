import { nowPlayingAction } from "@/core/actions/movies/now-playing.action"
import { popularMoviesAction } from "@/core/actions/movies/popular.action"
import { topRatedMoviesAction } from "@/core/actions/movies/top-rated.action"
import { upcomingMoviesAction } from "@/core/actions/movies/upcoming.action"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"


export const useMovies = () => {

    //now playing
    const nowPlayingQuery = useQuery({ 
        queryKey: ['movies', 'nowPlaying'], 
        queryFn: () => nowPlayingAction(), // always fecth with an arrow function
        staleTime: 24 * 60 * 60 * 1000 // 24h >>> keep fresh data for 24h
    })

    //popular movies
    const popularMoviesQuery = useInfiniteQuery({ 
        initialPageParam: 1,
        queryKey: ['movies', 'popular'], 
        queryFn: ({pageParam}) => {
            return popularMoviesAction({page: pageParam})
        }, // always fecth with an arrow function
        staleTime: 24 * 60 * 60 * 1000, // 24h >>> keep fresh data for 24h
        getNextPageParam: (lastPage, pages) => pages.length + 1
    })

    const topRatedMoviesQuery = useInfiniteQuery({ 
        queryKey: ['movies', 'top-rated'], 
        initialPageParam: 1,
        queryFn: ({pageParam}) => {
            return topRatedMoviesAction({page: pageParam})
        }, // always fecth with an arrow function
        staleTime: 24 * 60 * 60 * 1000, // 24h >>> keep fresh data for 24h
        getNextPageParam: (lastPage, pages) => pages.length + 1
    })

    const upcomingMoviesQuery = useQuery({ 
        queryKey: ['movies', 'upcoming'], 
        queryFn: () => upcomingMoviesAction(), // always fecth with an arrow function
        staleTime: 24 * 60 * 60 * 1000 // 24h >>> keep fresh data for 24h
    })

    return {
        nowPlayingQuery,
        popularMoviesQuery,
        topRatedMoviesQuery,
        upcomingMoviesQuery
    }
  
}

