import React from 'react'
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "../utils/axios";
import { useEffect } from "react";
import Topnav from "./Templates/Topnav";
import Dropdown from "./Templates/Dropdown";
import Cards from "./Templates/Cards";
import Loading from "./Loading";
import InfiniteScroll from "react-infinite-scroll-component";
const Popular = () => {
    document.title ="Shuflix | Popular";
    const navigate = useNavigate();
  const [category, setcategory] = useState("movie");
  
  const [popular, setpopular] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);
  

    const GetPopular = async () => {
    try {
      const { data } = await axios.get(
        `${category}/popular?page=${page}`,
      );

      if (data.results.length > 0) {
        setpopular((prevState) => [...prevState, ...data.results]);
        setpage(page + 1);
      } else {
        sethasMore(false);
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  const refreshHandler = async () => {
    if (popular.length === 0) {
      GetPopular();
    } else {
      setpage(1);
      setpopular([]);
      GetPopular();
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);
  
  return popular.length > 0 ? (
    <div id="scrollableDiv"
  className="w-screen h-screen overflow-auto">
      <div className="px-[5%] w-full flex items-center justify-between">
        <h1 className=" text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line"
          ></i>
          popular
        </h1>
        <div className="flex items-center w-[80%]">
          <Topnav />
          <Dropdown
            title="Category "
            options={["movie", "tv"]}
            func={(e) => setcategory(e.target.value)}
          />
          <div className="w-[1%]"></div>
        
        </div>
      </div>
      <InfiniteScroll
        dataLength={popular.length}
  next={GetPopular}
  hasMore={hasMore}
  loader={<h1 className="text-white text-center">Loading...</h1>}
  scrollableTarget="scrollableDiv"
      >
        <Cards data={popular} title="{category}" />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
  );
  
}

export default Popular;