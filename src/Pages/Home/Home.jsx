import React from "react";
import { useLoaderData } from "react-router";

import AppsCard from "../../Components/AppsCard/AppsCard";
import { Link } from "react-router";



export default function Home() {
  const eightAppData = useLoaderData();
  
  return (
    <section>
      <div className=" mx-auto sm:max-w-2xl lg:max-w-7xl sm:mx-auto lg:mx-auto flex flex-col items-center justify-center">
        <div className="text font-display text-center">
          <h3 className="text-5xl font-semibold text-[#001931]">
            We Build <br />{" "}
            <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-transparent  bg-clip-text">
              Productive{" "}
            </span>
              <span>Apps</span>
          </h3>
          <p className="mt-5 text-[#627382]">
            At HERO.IO , we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting. <br /> Our goal is to turn your
            ideas into digital experiences that truly make an impact.
          </p>
        </div>

        <div className="buttons flex gap-10 my-10">
          <button className="border-2 border-[#627382] px-3 py-2">
            Google Play
          </button>
          <button className="border-2 border-[#627382] px-3 py-2">
            App Store
          </button>
        </div>

        <div className="img">
          <img src="/src/assets/png/hero.png" alt="" />
        </div>
      </div>
      <div className="trusted-section bg-linear-to-r from-[#632EE3] to-[#9F62F2]  ">
        <div className="text text-white flex flex-col items-center justify-center">
          <h3 className="text-4xl font-semibold mt-10">
            Trusted by Millions, Built for You
          </h3>

          <div className="boxs flex items-center  gap-30 my-10">
            <div className="box1 flex flex-col items-center justify-center">
              <p className="text-sm">Total Downloads</p>
              <h3 className="font-extrabold text-5xl">29.6M</h3>
              <p className="text-sm">21% more than last month</p>
            </div>
            <div className="box2 flex flex-col items-center justify-center">
              <p className="text-sm">Total Reviews</p>
              <h3 className="font-extrabold text-5xl">906K</h3>
              <p className="text-sm">46% more than last month</p>
            </div>
            <div className="box3 flex flex-col items-center justify-center">
              <p className="text-sm">Active Apps</p>
              <h3 className="font-extrabold text-5xl">132+</h3>
              <p className="text-sm">31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>
      {/* Tranding Apps */}
      <div className="mx-auto sm:max-w-2xl lg:max-w-7xl sm:mx-auto lg:mx-auto flex flex-col items-center justify-center">
        <div className="text text-center">
          <h3 className="text-2xl font-bold font-display">Trending Apps</h3>
          <p className=" text-neutral-400">
            Explore All Trending Apps on the Market developed by us
          </p>

<div className="cards flex felx-row flex-wrap gap-5 items-center justify-center my-10">
 {
             eightAppData.map((data)=><AppsCard key={data.id} data={data}></AppsCard> )
          }
</div>
<Link ><button class="btn btn-soft btn-primary my-10">See more</button></Link>
         
        </div>
      </div>
    </section>
  );
}
