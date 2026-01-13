import { moviesApi } from "@/core/api/movie-api";
import { MovieDBCreditsResponse } from "@/infrastructure/interfaces/moviedb-creditsResponse";
import { castMapper } from "@/infrastructure/mappers/cast.mapper";



// rememeber to create an interface that represents the response -- in this case is MovieDBMoviesResponse

export const getMovieCast = async(movieId:number) => {

    try{
        
        const {data} = await moviesApi.get<MovieDBCreditsResponse>(`/${movieId}/credits`);
        //console.log(JSON.stringify(data,null,2));
        
        
        
        //console.log(data);
        return data.cast.map(castMapper);
       
    }
    catch(error:any){
        console.log(error);
        throw 'Cannot get the Cast of themovie';
    }
   
};