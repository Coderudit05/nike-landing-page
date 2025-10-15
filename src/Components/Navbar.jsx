import React from 'react';


function Navbar() {
    return (
        <div className=' w-full h-10 flex justify-between items-cente px-4'>
            <div id="logo">
                {/* make  img size smaller  */}
                <img  src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Nike Logo" className="h-8 w-14 cursor-pointer" />
            </div>

            <ul className='flex gap-10 cursor-pointer text-white font-semibold'>
                <li>Menu</li>
                <li>Location</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            <div>
                <button className='bg-blue-500 text-white px-4 py-1 rounded-full text-center cursor-pointer hover:bg-indigo-600 transition-all ease-in-out'>Login</button>
            </div>
        </div>
    );
}

export default Navbar;