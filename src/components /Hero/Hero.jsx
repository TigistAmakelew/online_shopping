import React from 'react'
import Image1 from "../../assets/hero/Image1.png"
import Image2 from "../../assets/hero/Image2.png"
import Image3 from "../../assets/hero/Image3.png"

const ImageList=[
    {
        id:1,
        img: Image1,
        title:"Upto 50% on all Women's wear ",
        description:"Women's wear Women's wear 50% on all Women's wear"
    },
     {
        id:2,
        img: Image2,
        title:"Upto 30% on all Men's wear ",
        description:"Mens clothes Mens clothes Mens clothes Mens clothes"
    },
     {
        id:3,
        img: Image3,
        title:"Upto 70% on all product service ",
        description:"product service product service product service"
    }

]
const Hero = () => {
  return (
    <div className='relative overflow-hidden 
                   min-h-[550px] sm:min-h-[650px]
                  bg-gray-100 flex justify-center 
                  items-center dark:bg-gray-950
                 dark:text-white duration-200'>
        {/* background pattern  */}
        <div className='h-[700px] w-[700px] 
                        bg-primary/40 absolute 
                        -top-1/2 rounded-3xl right-0 rotate-45 -z-9'>

        </div>
        {/* hero section  */}
        <div className='container pb-8 sm:pb-0'>
            <div className='grid grid-cols-1 sm:grid-cols-2'>
                {/* text content section  */}
                <div 
                   className='flex flex-col 
                   justify-center 
                   gap-4 pt-12 sm:pt-0 
                   text-center sm:text-left
                    order-2 sm:order-1 relative z-10'
                >
                    <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold '>here is title</h1>
                    <p className='text-sm'>this one is the description
                         this one is the description 
                        this one is the description
                     </p>
                     <button className='bg-gradient-to-r from-primary 
                               to-secondary  hover:scale-105 
                               duration-200
                               text-white py-2 px-4 
                               rounded-full'>
                                   Order Now
                        </button>
                </div>
                {/* image content section  */}
                <div className='order-2 sm:order-1'>
                    <div>
                        <img src={Image1} 
                        alt="" 
                        className='w-[300px] h-[300px]
                         sm:h-[450px] sm:scale-125 
                         object-contain mx-auto'
                        />

                    </div>
                </div>

            </div>
        </div>
    </div>
  )
} 

export default Hero