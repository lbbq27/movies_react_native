import { moviesApi } from "@/core/api/movie-api";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";
import { movieMapper } from "@/infrastructure/mappers/movies.mapper";


//------for infinite scroll----
interface Options {
    page?: number,
    limit?: number
}

// rememeber to create an interface that represents the response -- in this case is MovieDBMoviesResponse

export const topRatedMoviesAction = async({page = 1, limit = 10}:Options) => {
    try{
        const {data} = await moviesApi.get<MovieDBMoviesResponse>('/top_rated',{params:{page:page}})
        //console.log(JSON.stringify(data,null,2));
        
        const movies = data.results.map(movieMapper);
        
        //console.log(movies);
        return movies
       
    }
    catch(error:any){
        console.log(error);
        throw 'Cannot get nowPlayingAction';
    }
   
};