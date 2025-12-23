import { Movie } from "./movie.model";

export type FavoriteMovie = Pick<Movie, 'id' | 'poster_path'>