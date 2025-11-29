import React from "react";
import { Link } from "react-router";
import Nav from "../../Components/Nav/Nav";
import Fotter from "../../Components/Fotter/Fotter";

export default function Eerror() {
  return (
    <section>
      <Nav/>
 <div className="flex flex-col  items-center  justify-center min-h-screen">

      <img src="/src/assets/png/error-404.png" alt="" />
      <div className="text font-display">
        <h3 className=" mt-5    font-semibold text-5xl">
          Oops, page not found!
        </h3>
        <p className=" mt-3 text-center text-[#627382]">
          The page you are looking for is not available.
        </p>
      </div>
      <Link to={"/"}>
        <button className="btn  px-5 py-3 mt-3  text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2]">
          Go Back !
        </button>
      </Link>

    </div>
    <Fotter/>
    </section>
   
  );
}
