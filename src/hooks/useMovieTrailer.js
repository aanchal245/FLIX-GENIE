import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { API_OPTIONS, TMDB_KEY } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";


const useMovieTrailer = (movie_id) => {
    const dispatch = useDispatch();
    const trailerVideo = useSelector((store) => store.movies.trailerVideo);

    useEffect(()=>{
        const getMovieVideos = async () => {
            if (!TMDB_KEY) {
                // No TMDB key: don't attempt network fetch — signal no trailer available
                dispatch(addTrailerVideo(null));
                return;
            }

            const data = await fetch("https://api.themoviedb.org/3/movie/" + movie_id + "/videos?language=en-US", API_OPTIONS);
            const json = await data.json();
            const filterData = json.results.filter((video) => video.type === "Trailer");
            const trailer = filterData.length ? filterData[0] : json.results[0];
            dispatch(addTrailerVideo(trailer));
        };

        if(!trailerVideo && movie_id)
            getMovieVideos();
    } ,[movie_id, dispatch, trailerVideo]);
};

export default useMovieTrailer;