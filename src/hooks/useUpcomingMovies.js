import { useEffect } from "react";
import { API_OPTIONS, TMDB_KEY, MOCK_MOVIES } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUpcomingMovies } from "../utils/moviesSlice";

const useUpcomingMovies= () => {
    const dispatch = useDispatch();
    const upcomingMovies = useSelector((state) => state.movies.upcomingMovies);

        useEffect(()=>{
            const getUpcomingMovies = async() => {
                if (!TMDB_KEY) {
                    dispatch(addUpcomingMovies(MOCK_MOVIES));
                    return;
                }

                const data = await fetch("https://api.themoviedb.org/3/movie/upcoming?page=1" , API_OPTIONS);
                const json = await data.json();
                dispatch(addUpcomingMovies(json.results)); 
            };

            if(!upcomingMovies)
                getUpcomingMovies();
        } ,[dispatch, upcomingMovies]);
};

export default useUpcomingMovies;