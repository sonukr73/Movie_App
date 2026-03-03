import React, { useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asyncloadtv, removetv } from "../store/actions/tvActions";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import HorizontalCards from "./Templates/HorizontalCards";
import { Outlet } from "react-router-dom";
import Trailer from "./Templates/Trailer";  

const TvDetails = () => {
  const {pathname} = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const { info } = useSelector((state) => state.tv);
    const dispatch = useDispatch();
  
    useEffect(() => {
      dispatch(asyncloadtv(id));
      return () => {
        dispatch(removetv());
      };
    }, [id]);

   return info ? (
    <div
      style={{
        background: `linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.7),rgba(0,0,0,0.9)),url(https://image.tmdb.org/t/p/original/${
          info.detail.backdrop_path
        })`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
      className=" relative w-screen h-[210vh] px-[10%]"
    >
      {/* {part 1 navigation} */}
      <nav className="h-[10vh] w-full text-white flex items-center gap-10 text-xl">
        <Link
          onClick={() => navigate(-1)}
          className="hover:text-[#6556CD] ri-arrow-left-line"
        ></Link>
        <a target="_blank" href={info.detail.homepage}>
          <i className="ri-external-link-fill"></i>
        </a>

        <a
          target="_blank"
          href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}
        >
          <i className="ri-earth-fill"></i>
        </a>

        <a
          target="_blank"
          href={`https://www.imdb.com/title/${info.externalid.imdb_id}/`}
        >
          imdb
        </a>
      </nav>

      {/* {part 2 poster and detail} */}
      <div className="w-full flex">
        <img
          className="shadow-[8px_17px_38px_2px_rgba(0,0,0,0.5)] h-[45vh] object-cover"
          src={`https://image.tmdb.org/t/p/original/${
            info.detail.poster_path || info.detail.backdrop_path
          }`}
          alt=""
        />

        <div className="content ml-[5%] text-white">
         
          <h1 className="text-5xl font-black ">
            {info.detail.name ||
              info.detail.title ||
              info.detail.original_name ||
              info.detail.original_title}

            <small className="text-2xl font-bold text-zinc-300">
              ({info.detail.first_air_date.split("-")[0]})
            </small>
          </h1>

          <div className="mt-3 mb-3 flex text-white items-center gap-x-3">
            <span
              className=" rounded-full text-xl font-semibold bg-yellow-600
         text-white w-[7vh] h-[7vh] flex justify-center items-center"
            >
              {(info.detail.vote_average * 10).toFixed()}
              <sup>%</sup>
            </span>
            <h1 className="w-[50px] font-semibold text-2xl leading-6">User Score</h1>
            <h1>{info.detail.first_air_date}</h1>
            <h1>{info.detail.genres.map((g) => g.name).join(", ")}</h1>
            <h1>
              {info.detail.runtime}min
            </h1>
          </div>

              <h1 className="text-xl font-semibold italic text-zinc-200">
                {info.detail.tagline}
              </h1>

              <h1 className="text-2xl mb-3 mt-3">
               Overview
              </h1>
              <p>{info.detail.overview}</p>

               <h1 className="text-2xl mb-3 mt-3">
               Languages Available
              </h1>
              <p className="mb-10">{info.translations.join(", ")}</p>

              <Link className="p-5 bg-[#6556CD] rounded-lg" to={`${pathname}/trailer`}>
              <i className="ri-play-fill mr-2"></i>
              Watch Trailer</Link>

        </div>
      </div>

      {/* {part 3  availbale on platforms} */}
      <div className="w-[80%] flex flex-col gap-y-5 mt-10">
        {info.watchproviders && info.watchproviders.flatrate && (
          <div className="flex gap-x-10 items-center text-white">
            <h1>Available on Platforms</h1>

            {info.watchproviders.flatrate.map((w,i) => (
              <img
              key={i}
                title={w.provider_name}
                className="w-[6vh] h-[6vh] object-cover rounded-md"
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt=""
              />
            ))}
          </div>
        )}

        {info.watchproviders && info.watchproviders.rent && (
          <div className="flex gap-x-10 items-center text-white">
            <h1>Available on Rent</h1>

            {info.watchproviders.rent.map((w,i) => (
              <img
              key ={i}
                title={w.provider_name}
                className="w-[6vh] h-[6vh] object-cover rounded-md"
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt=""
              />
            ))}
          </div>
        )}

        {info.watchproviders && info.watchproviders.buy && (
          <div className="flex gap-x-10 items-center text-white">
            <h1>Available to Buy</h1>

            {info.watchproviders.buy.map((w,i) => (
              <img
              key={i}
                title={w.provider_name}
                className="w-[6vh] h-[6vh] object-cover rounded-md"
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt=""
              />
            ))}
          </div>
        )}
      </div>


        {/* {part 4 seasons} */}
        <hr className="mt-10 mb-5 border-none h-[1.5px] bg-zinc-500"/>
        <h1 className="text-2xl font-semibold text-white">
          Seasons
        </h1>
        <div className="w-[100%] flex overflow-y-hidden mb-5 p-5">
          {info.detail.seasons.length > 0 ? info.detail.seasons.map((s,i)=> 
          (
            <div className="w-[15vh] mr-[12%]">
          <img className="shadow-[8px_17px_38px_2px_rgba(0,0,0,0.5)] min-w-[15vw] h-[45vh] object-cover" 
          src={`https://image.tmdb.org/t/p/original/${
               s.poster_path 
        }`} 
        alt="" />
        <h1 className='text-2xl text-zinc-400 mt-3 font-semibold'>
             {s.name}
            </h1>
         </div>
          
          
          ))
        :( <h1 className="text-white text-3xl font-black text-center mt-5">No Seasons Available</h1>

          )}

          
        </div>

        {/* {part 5 recommendations and similar} */}
        <hr className="mt-10 mb-5 border-none h-[1.5px] bg-zinc-500"/>
        <h1 className="text-2xl font-semibold text-white">
          Recommendations and Similar Shows
        </h1>
        <HorizontalCards 
         data={info.recommendations.length > 0
          ? info.recommendations
          : info.similar
        }
          />


        <Outlet />

    </div>
  ) : (
    <Loading />
  );
}

export default TvDetails;