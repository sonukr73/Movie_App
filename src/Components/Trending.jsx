import React from "react";
import { useNavigate } from "react-router-dom";
import Topnav from "./Templates/Topnav";
import Dropdown from "./Templates/Dropdown";
import { useState } from "react";
import axios from "../utils/axios";
import { useEffect } from "react";
import Cards from "./Templates/Cards";
import Loading from "./Loading";
import InfiniteScroll from "react-infinite-scroll-component";

const Trending = () => {
  const navigate = useNavigate();
  const [category, setcategory] = useState("all");
  const [duration, setduration] = useState("day");
  const [trending, settrending] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);
  const [loading, setloading] = useState(true);
  document.title = "Shuflix | Trending";

  const GetTrending = async () => {
    try {
      const { data } = await axios.get(
        `/trending/${category}/${duration}?page=${page}`
      );
      if (data.results.length > 0) {
        settrending((prevState) => [...prevState, ...data.results]);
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

  const refreshHandler = async () => {
    setloading(true);
    setpage(1);
    settrending([]);
    sethasMore(true);
  };

  useEffect(() => {
    refreshHandler();
  }, [category, duration]);

  // After refresh resets state, trigger GetTrending when page resets to 1
  useEffect(() => {
    if (page === 1 && trending.length === 0) {
      GetTrending();
    }
  }, [page, trending.length]);

  return loading ? (
    <Loading />
  ) : trending.length > 0 ? (
    <div id="scrollableDiv" className="w-screen h-screen overflow-auto">
      <div className="px-[5%] w-full flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line"
          ></i>
          Trending
        </h1>
        <div className="flex items-center w-[80%]">
          <Topnav />
          <Dropdown
            title="Category "
            options={["movie", "tv", "all"]}
            func={(e) => setcategory(e.target.value)}
          />
          <div className="w-[1%]"></div>
          <Dropdown
            title="Duration "
            options={["day", "week"]}
            func={(e) => setduration(e.target.value)}
          />
        </div>
      </div>
      <InfiniteScroll
        dataLength={trending.length}
        next={GetTrending}
        hasMore={hasMore}
        loader={<h1 className="text-white text-center">Loading...</h1>}
        scrollableTarget="scrollableDiv"
      >
        <Cards data={trending} title={category} />
      </InfiniteScroll>
    </div>
  ) : (
    <div className="w-screen h-screen flex justify-center items-center bg-[#1F1E24]">
      <h1 className="text-zinc-400 text-2xl">No trending content available.</h1>
    </div>
  );
};

export default Trending;
