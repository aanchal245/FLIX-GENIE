
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS, TMDB_KEY, MOCK_MOVIES } from "../utils/constants";
import { addNowPlayingMovies } from "../utils/moviesSlice";

const useNowPlayingMovies = () => {
  //fetch the data and put it onto the store
  const dispatch = useDispatch();

  //For Memoization
  const nowPlayingMovies = useSelector((store) => store.movies.nowPlayingMovies);

 
  useEffect(()=>{
    const getNowPlayingMovies = async () => {
      if (!TMDB_KEY) {
        dispatch(addNowPlayingMovies(MOCK_MOVIES));
        return;
      }

      const data = await fetch('https://api.themoviedb.org/3/movie/now_playing?page=1' , API_OPTIONS);
      const json = await data.json();
      dispatch(addNowPlayingMovies(json.results));
    };

    if(!nowPlayingMovies) 
       getNowPlayingMovies();
  }, [dispatch, nowPlayingMovies]);
};

export default useNowPlayingMovies;
 