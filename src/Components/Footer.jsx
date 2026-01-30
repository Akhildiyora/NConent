import React from 'react'
import {Link} from 'react-router-dom'

const Footer = () => {
  return (
      <div className="bg-[#616161]">
        <div className="py-10 px-8 flex justify-center flex-wrap lg:max-w-[80%] mx-auto space-x-8 space-y-1 bg-transparant text-gray-400">
          <div className="text-xs ">Website ©2025 Restored Anew Ministries</div>
          <div className="text-xs ">Art ©2025 Nancy Conant </div>
          <Link to="" className="text-xs underline hover:decoration-gray-200 cursor-pointer">Terms of Use</Link>
          <Link to="" className="text-xs underline hover:decoration-gray-200 cursor-pointer">Privacy Policy</Link>
        </div>
      </div>
  )
}

export default Footer