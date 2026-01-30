import { useParams } from "react-router-dom"
import artworkData from "../Data/artworkData"

export default function ArtworkPage() {
    const { title, name } = useParams()

    const artwork =
        artworkData[title]?.find((a) => a.name === name)

    if (!artwork) {
        return <div className="text-white p-20">Artwork Not Found</div>
    }

    return (
        <div className="bg-[#616161]">
            <div className="min-h-screen lg:max-w-[80%] mx-auto bg-black text-white px-6 md:px-16 py-12">

                {/* TITLE */}
                <h1 className="text-xl md:text-4xl mb-12">
                    {artwork.title}
                </h1>

                {/* MAIN GRID */}
                <div className="flex flex-col md:flex-row gap-8">

                    {/* IMAGE */}
                    <div className="relative w-full aspect-square border border-gray-700 ">
                        <img
                            src={artwork.image}
                            alt={artwork.title}
                            className="w-full h-full aspect-square object-contain p-0.5"
                        />
                    </div>

                    {/* PURCHASE OPTIONS */}
                    <div className="flex flex-col justify-between space-y-6 text-base">

                        {artwork.products.map((item, i) => (
                            <div key={i} className="space-y-2">

                                <div className="flex items-center justify-between">
                                    <span>{item.label}</span>

                                    <div className="flex items-center gap-4">
                                        <span>{item.price}</span>

                                        {item.available ? (
                                            <button className="bg-red-700 px-5 py-1">
                                                BUY
                                            </button>
                                        ) : (
                                            <button className="bg-gray-600 px-4 py-1 cursor-not-allowed">
                                                SOLD
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {item.description && (
                                    <p className="text-gray-400 pr-18 max-w-116 text-sm">
                                        {item.description}
                                    </p>
                                )}

                            </div>
                        ))}

                        <p className="text-xs text-gray-500 py-5 md:py-2 text-center md:text-start">
                            Shipping costs calculated in cart
                        </p>

                    </div>
                </div>
                        <div className="mt-8 border border-gray-500"></div>
                {/* DESCRIPTION BLOCK */}
                <div className="mt-12 max-w-4xl space-y-4 text-gray-400 text-sm leading-relaxed">

                    <p>
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi
                    </p>

                    <p>
                        Lorem ipsum dolor sit amet, cons ectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat
                    </p>

                    <p>
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi
                    </p>

                    <p>
                        Lorem ipsum dolor sit amet, cons ectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat
                    </p>

                    <p>
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi
                    </p>

                    <p>
                        Lorem ipsum dolor sit amet, cons ectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat
                    </p>
                </div>

            </div>
        </div>
    )
}