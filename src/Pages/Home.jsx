import React from "react";
import {Link} from "react-router-dom"
import Contactme from "../Components/Contactme";
import { GoPlay } from "react-icons/go";


export default function HomePage() {
  const categories = [
    { name:"mostpopular", title: "Most Popular", image: "./Images/Animals Planet Most Beautiful Wallpaper.jpg"},
    { name:"petportraits", title: "Pet Portraits", image: "./Images/best-indian-wildlife-photographers-01.jpg"},
    { name:"wildlife", title: "Wildlife", image: "./Images/HD Wallpaper Live For Android Horse.jpeg"},
    { name:"equine", title: "Equine", image: "https://images.unsplash.com/photo-1517849845537-4d257902454a" },
    { name:"people", title: "People", image: "./Images/Most Beautiful Animals Birds Wildlife Wild Life.jpg"},
    { name:"floral", title: "Floral", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6" },
    { name:"stilllife", title: "Still Life", image: "./Images/Most Beautiful Animals HD Wallpaper Points.jpg"},
    { name:"biblical", title: "Biblical", image: "./Images/The Most Beautiful Wallpaper Animals Wllapapers.jpg"},
    { name:"avian", title: "Avian", image: "./Images/vecteezy_bird-photography-bird-pictures-most-beautiful-bird_35634161.jpg"},
  ];

  return (
    <div className="bg-[#616161]">
      <div className="flex flex-col gap-8 lg:max-w-[80%] min-h-screen bg-black text-white mx-auto">

        <div className="w-11/12 md:w-2/3 h-36 bg-transparent border border-gray-400 mx-auto my-10"></div>

        <div className="w-full px-4 md:px-8 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((item, index) => (
            <Link
              to={`/${item.name}`}
              key={index}
              className="relative w-full aspect-square bg-gray-500 overflow-hidden group cursor-pointer"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition"></div>

              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5 flex items-center justify-between">
                <span className="text-2xl">{item.title}</span>
                <span className="text-4xl">›</span>
              </div>
            </Link >
          ))}
        </div>

        <div className="w-11/12 md:w-2/3 h-56 bg-transparent border border-gray-400 mx-auto my-16 flex items-center justify-center z-10">
        <span className="text-gray-400 text-5xl z-30"><GoPlay className="text-gray-400" /></span>
        </div>

        <div className="w-11/12 md:w-2/3 mx-auto text-gray-400 flex flex-col items-start">
          <p>
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod
            tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad mini veniam, quis
            nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
            Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel
            illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui
            blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.
          </p>
          <br />
          <p>
            Lorem ipsum dolor sit amet, cons ectetuer adipiscing elit, sed diam nonummy nibh euismod
            tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad mini veniam, quis
            nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
          </p>
          <br />
          <p>
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod
            tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
            nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex
          </p>
        </div>

        <Contactme />

      </div>
    </div>
  );
}
