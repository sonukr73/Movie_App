import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "../utils/axios";
import { useEffect } from "react";
import Topnav from "./Templates/Topnav";
import Dropdown from "./Templates/Dropdown";
import Cards from "./Templates/Cards";
import Loading from "./Loading";
import InfiniteScroll from "react-infinite-scroll-component";

const Tvshows = () => {
  document.title = "Shuflix | Tv Shows";
  const navigate = useNavigate();
  const [category, setcategory] = useState("airing_today");

  const [tv, settv] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);

  const GetTv = async () => {
    try {
      const { data } = await axios.get(`/tv/${category}?page=${page}`);

      if (data.results.length > 0) {
        settv((prevState) => [...prevState, ...data.results]);
        setpage(page + 1);
      } else {
        sethasMore(false);
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  const refreshHandler = async () => {
    if (tv.length === 0) {
      GetTv();
    } else {
      setpage(1);
      settv([]);
      GetTv();
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  return tv.length > 0 ? (
    <div id="scrollableDiv"
  className="w-screen h-screen overflow-auto">
      <div className="px-[5%] w-full flex items-center justify-between">
        <h1 className=" text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line"
          ></i>{""}
          Tv Shows
          <small className='ml-2 text-sm text-zinc-600'>({category})
         </small>
        </h1>
        <div className="flex items-center w-[80%]">
          <Topnav />
          <Dropdown
            title="Category "
            options={["on_the_air", "top_rated", "popular", "airing_today"]}
            func={(e) => setcategory(e.target.value)}
          />
          <div className="w-[1%]"></div>
        
        </div>
      </div>
      <InfiniteScroll
        dataLength={tv.length}
  next={GetTv}
  hasMore={hasMore}
  loader={<h1 className="text-white text-center">Loading...</h1>}
  scrollableTarget="scrollableDiv"
      >
        <Cards data={tv} title="tv" />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
  );
};

export default Tvshows;
