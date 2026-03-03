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

const People = () => {
  document.title = "Shuflix | People";
  const navigate = useNavigate();
  const [category, setcategory] = useState("popular");
  const [person, setperson] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);
  const [loading, setloading] = useState(true);

  const Getperson = async () => {
    try {
      const { data } = await axios.get(`/person/${category}?page=${page}`);
      if (data.results.length > 0) {
        setperson((prevState) => [...prevState, ...data.results]);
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
    setperson([]);
    sethasMore(true);
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  useEffect(() => {
    if (page === 1 && person.length === 0) {
      Getperson();
    }
  }, [page, person.length]);

  return loading ? (
    <Loading />
  ) : person.length > 0 ? (
    <div id="scrollableDiv" className="w-screen h-screen overflow-auto">
      <div className="px-[5%] w-full flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line"
          ></i>
          {""}
          People
        </h1>
        <div className="flex items-center w-[80%]">
          <Topnav />
          <div className="w-[1%]"></div>
        </div>
      </div>
      <InfiniteScroll
        dataLength={person.length}
        next={Getperson}
        hasMore={hasMore}
        loader={<h1 className="text-white text-center">Loading...</h1>}
        scrollableTarget="scrollableDiv"
      >
        <Cards data={person} title="person" />
      </InfiniteScroll>
    </div>
  ) : (
    <div className="w-screen h-screen flex justify-center items-center bg-[#1F1E24]">
      <h1 className="text-zinc-400 text-2xl">No people data available.</h1>
    </div>
  );
};

export default People;