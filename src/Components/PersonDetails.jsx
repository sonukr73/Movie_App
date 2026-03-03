import React, { useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asyncloadperson, removeperson } from "../store/actions/personActions";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import HorizontalCards from "./Templates/HorizontalCards";
import { Outlet } from "react-router-dom";
import Trailer from "./Templates/Trailer"; 
import Dropdown from "./Templates/Dropdown";
import { useState } from "react";
const PersonDetails = () => {


   const {pathname} = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const { info } = useSelector((state) => state.person);
    const dispatch = useDispatch();
    const [category, setcategory] = useState("movie");
  
    useEffect(() => {
      dispatch(asyncloadperson(id));
      return () => {
        dispatch(removeperson());
      };
    }, [id]);
  return info ? <div className="px-[10%] w-screen h-[160vh] bg-[#1F1E24]">

       {/* {part 1 navigation} */}
            <nav className="h-[10vh] w-full text-white flex items-center gap-10 text-xl">
              <Link
                onClick={() => navigate(-1)}
                className="hover:text-[#6556CD] ri-arrow-left-line"
              ></Link>
             
            </nav>


            <div className="w-full flex ">

              {/* part 2 left poster and details */}
              <div className="w-[20%]">
          <img
          className="shadow-[8px_17px_38px_2px_rgba(0,0,0,0.5)]  h-[40vh] object-cover"
          src={`https://image.tmdb.org/t/p/original/${
            info.detail.profile_path 
          }`}
          alt=""
        />
        <hr className="mt-8 mb-4 border-none w-[27vh] h-[1.5px] bg-zinc-500"/>

        {/* social media links */}
        <div className="text-2xl text-white flex gap-x-7">
                <a
                target="_blank"
                href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}
              >
                <i className="ri-earth-fill"></i>
              </a>

             <a
                target="_blank"
                href={`https://www.facebook.com/${info.externalid.facebook_id}`}
              >
               <i className="ri-facebook-circle-fill"></i>
              </a>

              <a
                target="_blank"
                href={`https://www.instagram.com/${info.externalid.instagram_id}`}
              >
               <i className="ri-instagram-fill"></i>
              </a>

              <a
                target="_blank"
                href={`https://x.com/${info.externalid.twitter_id}`}
              >
               <i className="ri-twitter-x-fill"></i>
              </a>

        </div>
         
          {/* personal info */}
          <h1 className="text-2xl text-zinc-400 font-semibold my-5">
            Person Info 
          </h1>
          <h1 className="text-lg text-zinc-400 font-semibold">
           Known For
          </h1>
          <h1 className=" text-zinc-400">
            {info.detail.known_for_department}
          </h1>

           <h1 className="text-lg text-zinc-400 font-semibold mt-3">
           Gender
          </h1>
          <h1 className=" text-zinc-400">
            {info.detail.gender === 2 ? "Male" : "Female"}
          </h1>
           <h1 className="text-lg text-zinc-400 font-semibold mt-3">
          D.O.B
          </h1>
          <h1 className=" text-zinc-400">
            {info.detail.birthday}
          </h1>

          <h1 className="text-lg text-zinc-400 font-semibold mt-3">
          Deathday
          </h1>
          <h1 className=" text-zinc-400">
            {info.detail.deathday ? info.detail.deathday : "Still Alive"}
          </h1>
             
             <h1 className="text-lg text-zinc-400 font-semibold mt-3">
          Place of Birth
          </h1>
          <h1 className=" text-zinc-400">
            {info.detail.place_of_birth}
          </h1>

          <h1 className="text-lg text-zinc-400 font-semibold mt-3">
          Also Known As
          </h1>
          <h1 className=" text-zinc-400">
            {info.detail.also_known_as.join(",")}
          </h1>
             

             
              </div>
          {/* part 3 right details and informations */}
              <div className="w-[80%] ml-[3%]">
                <h1 className="text-6xl text-zinc-400 font-black my-2">
            {info.detail.name}
          </h1>
          <h1 className=" text-zinc-200">
           Biography
          </h1>
          <p className="text-zinc-400 mt-3">{info.detail.biography}

          </p>
           <h1 className="mt-5 text-lg text-zinc-200 font-semibold">
          Known For
          </h1>
          <HorizontalCards data={info.combinedCredits.cast} />


            <div className="w-full flex justify-between ">
              <h1 className="mt-5 text-xl text-zinc-200 font-semibold">
          Acting
          </h1>
          <Dropdown title="Category" options={["tv", "movie"]} func={(e) => setcategory(e.target.value)}/>

            </div>

            <div className=" text-zinc-400 w-full mt-5 h-[50vh] overflow-x-hidden overflow-y-auto shadow-xl shadow-[rgba(255,255,255,.3)] border-2 border-zinc-700">
             
             {info[category + "Credits"].cast.map((c,i) =>
             <li key={i} className="hover:text-white p-5 rounded list-disc list-inside hover:bg-[#19191d] duration-300 cursor-pointer">
              <Link to={`/${category}/details/${c.id}`}>
              <span> 
                {" "}
                {c.name ||
              c.title ||
              c.original_name ||
              c.original_title}</span>
              
              <span className="block ml-5 mt-2">
                {c.character && `Character name: ${c.character}`}</span>
              </Link>

             </li>) } 
             

            </div>
              </div>


            </div>


           

  </div>:<Loading/>;
  
}

export default PersonDetails;