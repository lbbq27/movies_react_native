import { Cast } from "../interfaces/cast.interface";
import { MovieDBCast } from "../interfaces/moviedb-creditsResponse";

export const castMapper = (actor: MovieDBCast): Cast  => ({
    id: actor.id,
    name: actor.name,
    character: actor.character??'No character',
    avatar: actor.profile_path ?
     `https://image.tmdb.org/t/p/w500${actor.profile_path}`:
     'https://i.stack.impur.com/l60Hf.png',
});