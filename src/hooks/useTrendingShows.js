import { useDispatch, useSelector } from "react-redux";
import { addTrendingShows } from "../utils/moviesSlice";
import { useEffect } from "react";
import { API_OPTIONS, TMDB_KEY, MOCK_MOVIES } from "../utils/constants";

const useTrendingShows = () => {
    const dispatch = useDispatch();
    const trendingShows = useSelector((store) => store.movies.trendingShows);

    useEffect(()=>{
        const getTrendingShows = async() => {
            if (!TMDB_KEY) {
                dispatch(addTrendingShows(MOCK_MOVIES));
                return;
            }

            const data = await fetch("https://api.themoviedb.org/3/trending/tv/day?language=en-US" , API_OPTIONS);
            const json = await data.json();
            dispatch(addTrendingShows(json.results));
        };

        if(!trendingShows)
            getTrendingShows();
    } ,[dispatch, trendingShows]);
};

export default useTrendingShows;