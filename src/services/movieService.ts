import axios, { type AxiosResponse } from "axios";
import type { Movie } from "../types/movie";

interface MoviesHttpResponse {
  results: Movie[];
}

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  if (!query) return [];

  const options = {
    params: {
      query,
      include_adult: false,
      language: "en-US",
      page: 1,
    },
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  };

  const response: AxiosResponse<MoviesHttpResponse> = await axios.get(
    "https://api.themoviedb.org/3/search/movie",
    options
  );

  return response.data.results;
};
