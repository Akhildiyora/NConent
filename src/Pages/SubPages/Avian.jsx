import { Link } from 'react-router-dom'
import artworkData from "../../Data/artworkData"


export default function Avian() {
    const artworks = artworkData.avian

    return (
        <div className="bg-[#616161]">
            <div className="min-h-screen lg:max-w-[80%] mx-auto bg-black text-white px-6 md:px-16 py-8">
                {/* Page Title */}
                <h1 className="text-3xl mb-12">Avian</h1>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {artworks.map((art) => (
                        <Link to={`/avian/${art.name}`} key={art.name}>

                            {/* Title */}
                            <p className="mt-6 mb-3 text-base text-gray-300 text-nowrap">
                                {art.title}
                            </p>

                            {/* Image Frame */}
                            <div className="relative aspect-square border border-gray-700 overflow-hidden p-0.5">
                                <img
                                    src={art.image}
                                    alt={art.title}
                                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}