import React from "react";

export default function Fotter() {
  return (
    <section className=" bg-[#001931] h-40 ">
      <div className="mx-auto sm:max-w-2xl lg:max-w-7xl sm:mx-auto lg:mx-auto">
      <div className="layer1 flex items-center justify-between py-10">
          <div className="logo flex gap-5 items-center  justify-center">
          <img className="h-10" src="/src/assets/png/logo.png" alt="" />
          <h3 className=" text-white">
            HERO.IO
          </h3>
        </div>

        <div className="links ">
            <h3 className="text-white">Social Links</h3>

        </div>
      </div>
      <div className="layer2 text-center">
        <h3 className="text-white">Copyright © 2025 - All right reserved</h3>
      </div>



      </div>
    </section>
  );
}
