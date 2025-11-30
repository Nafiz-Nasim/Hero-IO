import React from "react";
import { Link } from "react-router";

export default function Nav() {
  return (
    <section>
      <div className=" font-display flex justify-between mx-auto sm:max-w-2xl lg:max-w-7xl sm:mx-auto lg:mx-auto  items-center  py-10 ">
        <div className="logo flex gap-5 items-center  justify-center">
          <img className="h-10" src="/src/assets/png/logo.png" alt="" />
          <h3 className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-transparent bg-clip-text">
            HERO.IO
          </h3>
        </div>
        <div className="links flex gap-5">
          <Link to={"/"}>Home</Link>
          <Link to={"/App"}>Apps</Link>
          <Link to={"/Installation"}>Installation</Link>
        </div>
        <div className="right"> <Link to={"https://github.com/Nafiz-Nasim/Hero-IO"}>
                <button className="btn  px-5 py-3 mt-3  text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2]">
                 Contribute
                </button>
              </Link></div>
      </div>
    </section>
  );
}
