import { useParams } from "react-router-dom"

import Avian from "../Pages/SubPages/Avian"
import Biblical from "../Pages/SubPages/Biblical"
import Equine from "../Pages/SubPages/Equine"
import Floral from "../Pages/SubPages/Floral"
import MostPopular from "../Pages/SubPages/MostPopular"
import People from "../Pages/SubPages/People"
import PetPortraits from "../Pages/SubPages/PetPortraits"
import StillLife from "../Pages/SubPages/StillLife"
import Wildlife from "../Pages/SubPages/Wildlife"

const components = {
  "mostpopular": MostPopular,
  "petportraits": PetPortraits,
  "wildlife": Wildlife,
  "equine": Equine,
  "people": People,
  "floral": Floral,
  "stilllife": StillLife,
  "biblical": Biblical,
  "avian": Avian,
}

export default function CategoryPage() {
  const { title } = useParams()
  const Component = components[title]

  if (!Component) {
    return <div className="bg-[#616161]">
      <div className="min-h-screen lg:max-w-[80%]  mx-auto bg-black text-white flex items-center justify-center">
        <h1 className="text-center mt-20">Page Not Found</h1>
      </div>
    </div>
  }

  return <Component />
}
