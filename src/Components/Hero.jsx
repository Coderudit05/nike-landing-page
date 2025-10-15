import React from 'react';
import shoeImage from './nike_shoe_img.png';

function Hero() {
    return (
        <div className='bg-white/5 rounded mt-10 flex items-center justify-center gap-4 p-4'>
            <div id="content" className='h-full w-1/2 flex flex-col justify-center pl-16 text-start'>
                <h1 className='text-8xl font-extrabold text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-red-500 hover:via-yellow-500 hover:to-green-500 transition-all'>
                    YOUR FEET <br /> DESERVE <br /> THE BEST
                </h1>
                <p className='mt-4 text-2xl w-[80%] text-gray-300'>
                    YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
                    YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
                </p>
                <div className='mt-6 flex gap-4'>
                    <button className='bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-600 transition-all'>
                        Shop Now
                    </button>
                    <button className='border border-gray-300 text-gray-300 px-6 py-2 rounded-full hover:bg-gray-100 transition-all'>
                        Category
                    </button>
                </div>
            </div>

            <div id="image" className='h-full w-1/2 pr-10 mr-12'>
                <img 
                    src={shoeImage} 
                    alt="Nike Shoe" 
                    className="object-cover h-[500px] w-auto drop-shadow-2xl hover:scale-110 hover:rotate-10 transition-all duration-500 ease-out" 
                />
            </div>
        </div>
    );
}

export default Hero;