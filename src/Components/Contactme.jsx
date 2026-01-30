import React from 'react'

const Contactme = () => {
    return (
        <div className="space-y-5">
            {/* CONTACT / SUBSCRIBE SECTION */}
            <div className="text-white flex flex-col itmes-center text-center px-6  bg-black py-20">
                <h2 className="flex flex-wrap justify-center text-4xl md:text-3xl mb-10 font-thin">
                    <span>Stay in the Know</span> <span>(and get 10% off)</span>
                </h2>
                <form className="space-y-5 mx-auto flex flex-col items-center">
                    <div>
                        <label className="block text-sm mb-1 text-left" required>First Name</label>
                        <input type="text" className="w-full max-w-100 min-w-85 bg-gray-300 text-black px-3 py-2 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm mb-1 text-left">Last Name</label>
                        <input type="text" className="w-full max-w-100 min-w-85 bg-gray-300 text-black px-3 py-2 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm mb-1 text-left" required>Email</label>
                        <input type="email" className="w-full max-w-100 min-w-85 bg-gray-300 text-black px-3 py-2 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm mb-1 text-left" required>Mobile Phone</label>
                        <input type="tel" className="w-full max-w-100 min-w-85 bg-gray-300 text-black px-3 py-2 outline-none" />
                    </div>
                    <button type="submit" className="flex-0 w-fit bg-gray-200 text-black px-6 py-2 mt-4 hover:bg-white transition">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Contactme