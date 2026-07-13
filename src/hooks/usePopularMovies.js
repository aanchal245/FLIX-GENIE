import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS, TMDB_KEY, MOCK_MOVIES } from "../utils/constants";
import { useEffect } from "react";
import { addPopularMovies } from "../utils/moviesSlice";


const usePopularMovies = () => {

    const dispatch = useDispatch();
    const popularMovies = useSelector((state) => state.movies.popularMovies);

    useEffect(()=>{
        const getPopularMovies = async() => {
            if (!TMDB_KEY) {
                dispatch(addPopularMovies(MOCK_MOVIES));
                return;
            }

            const data = await fetch("https://api.themoviedb.org/3/movie/popular?page=1" , API_OPTIONS);
            const json = await data.json();
            dispatch(addPopularMovies(json.results));
        };

        if(!popularMovies)
            getPopularMovies();
    } ,[dispatch, popularMovies]);  
};

export default usePopularMovies;