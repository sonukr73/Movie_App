import React from 'react';
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "../utils/axios";
import { useEffect } from "react";
import Topnav from "./Templates/Topnav";
import Dropdown from "./Templates/Dropdown";
import Cards from "./Templates/Cards";
import Loading from "./Loading";
import InfiniteScroll from "react-infinite-scroll-component";

const Movie = () => {
  document.title = "Shuflix | Movies";
  const navigate = useNavigate();
  const [category, setcategory] = useState("now_playing");
  const [movie, setmovie] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);
  const [loading, setloading] = useState(true);

  const GetMovie = async () => {
    try {
      const { data } = await axios.get(`/movie/${category}?page=${page}`);
      if (data.results.length > 0) {
        setmovie((prevState) => [...prevState, ...data.results]);
        setpage((prev) => prev + 1);
      } else {
        sethasMore(false);
      }
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setloading(false);
    }
  };

  const refreshHandler = () => {
    setloading(true);
    setpage(1);
    setmovie([]);
    sethasMore(true);
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  useEffect(() => {
    if (page === 1 && movie.length === 0) {
      GetMovie();
    }
  }, [page, movie.length]);

  return loading ? (
    <Loading />
  ) : movie.length > 0 ? (
    <div id="scrollableDiv" className="w-screen h-screen overflow-auto">
      <div className="px-[5%] w-full flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line"
          ></i>
          {""}
          Movies
          <small className="ml-2 text-sm text-zinc-600">({category})</small>
        </h1>
        <div className="flex items-center w-[80%]">
          <Topnav />
          <Dropdown
            title="Category "
            options={["popular", "top_rated", "upcoming", "now_playing"]}
            func={(e) => setcategory(e.target.value)}
          />
          <div className="w-[1%]"></div>
        </div>
      </div>
      <InfiniteScroll
        dataLength={movie.length}
        next={GetMovie}
        hasMore={hasMore}
        loader={<h1 className="text-white text-center">Loading...</h1>}
        scrollableTarget="scrollableDiv"
      >
        <Cards data={movie} title="movie" />
      </InfiniteScroll>
    </div>
  ) : (
    <div className="w-screen h-screen flex justify-center items-center bg-[#1F1E24]">
      <h1 className="text-zinc-400 text-2xl">No movies available.</h1>
    </div>
  );
};

export default Movie;