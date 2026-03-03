import React, { useEffect } from "react";
import Sidenav from "./Templates/Sidenav";
import Topnav from "./Templates/Topnav";
import axios from "../utils/axios";
import { useState } from "react";
import Header from "./Templates/Header";
import HorizontalCards from "./Templates/HorizontalCards";
import Dropdown from "./Templates/Dropdown";
import Loading from "./Loading";

const Home = () => {
  document.title = "SSC | Homepage";
  const [wallpaper, setwallpaper] = useState(null);
  const [trending, settrending] = useState(null);
  const [category, setcategory] = useState("all");
  const [loading, setloading] = useState(true);

  const GetHeaderWallpaper = async () => {
    try {
      const { data } = await axios.get(`/trending/all/day`);
      let randomdata =
        data.results[(Math.random() * data.results.length).toFixed()];
      setwallpaper(randomdata);
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  const GetTrending = async () => {
    try {
      const { data } = await axios.get(`/trending/${category}/day`);
      settrending(data.results);
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    setloading(true);
    !wallpaper && GetHeaderWallpaper();
    GetTrending();
  }, [category]);

  return loading ? (
    <Loading />
  ) : wallpaper && trending ? (
    <>
      <Sidenav />
      <div className="w-[80%] h-full overflow-auto overflow-x-auto">
        <Topnav />
        <Header data={wallpaper} />

        <div className="p-5 flex justify-between">
          <h1 className="text-3xl font-semibold text-zinc-400">Trending</h1>
          <Dropdown
            title="filter"
            options={["all", "movie", "tv"]}
            func={(e) => setcategory(e.target.value)}
          />
        </div>

        <HorizontalCards data={trending} />
      </div>
    </>
  ) : (
    <div className="w-screen h-screen flex flex-col justify-center items-center bg-[#1F1E24]">
      <h1 className="text-zinc-400 text-2xl">Unable to load content.</h1>
      <p className="text-zinc-600 text-sm mt-2">Please check your internet connection and try again.</p>
    </div>
  );
};

export default Home;

