import { moviesApi } from "@/core/api/movie-api";
import { MovieDetails } from "@/infrastructure/interfaces/movie.interface";
import { MoviedbMovieResponse } from "@/infrastructure/interfaces/moviedb-movie.response";
import { movieDetailsMapper } from "@/infrastructure/mappers/movies.mapper";



// rememeber to create an interface that represents the response -- in this case is MovieDBMoviesResponse

export const getMovieAction = async(id:string | number):Promise<MovieDetails> => {

    try{
        
        const {data} = await moviesApi.get<MoviedbMovieResponse>(`/${id}`);
        //console.log(JSON.stringify(data,null,2));
        
        
        
        //console.log(data);
        return movieDetailsMapper(data);
       
    }
    catch(error:any){
        console.log(error);
        throw 'Cannot get movie';
    }
   
};