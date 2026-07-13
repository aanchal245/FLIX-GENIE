import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS, TMDB_KEY, MOCK_MOVIES } from "../utils/constants";
import { addTopRatedMovies } from "../utils/moviesSlice";
import { useEffect } from "react";


const useTopRatedMovies = () => {
    const dispatch = useDispatch();
    const topRatedMovies = useSelector((state) => state.movies.topRatedMovies);

    useEffect(()=>{
        const getTopRatedMovies = async() => {
            if (!TMDB_KEY) {
                dispatch(addTopRatedMovies(MOCK_MOVIES));
                return;
            }

            const data = await fetch("https://api.themoviedb.org/3/movie/top_rated?page=1" , API_OPTIONS);
            const json = await data.json();
            dispatch(addTopRatedMovies(json.results));
        };

        if(!topRatedMovies)
            getTopRatedMovies();
    },[dispatch, topRatedMovies]);
};

export default useTopRatedMovies;