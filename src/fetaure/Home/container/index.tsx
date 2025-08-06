'use client'
import { motion } from 'framer-motion';
import React from 'react'
import { GoArrowRight } from "react-icons/go";
import { MdOutlineMessage } from "react-icons/md";
import PulauTerapung from '@/Assets/Home/image/image-removebg-preview (1) 1.png'
import Image from 'next/image';

const index = () => {
    return (
        <div className='w-full flex items-center justify-start flex-col gap-4 overflow-hidden'>
            <div className='w-3/4 flex flex-col items-center justify-center gap-1'>
                <h1 className='text-foreground font-Inter text-4xl font-semibold text-center'><span className='text-primary-100'>Visit Us</span> to Check Your Food Waste</h1>
                <h5 className='text-foreground font-Inter text-xl font-semibold text-center'>Transforming Leftovers, <span className='text-primary-100'>Reducing Waste</span></h5>
            </div>
            <div className='flex items-center justify-center gap-2 '>
                <button className='px-7 py-2 flex items-center justify-center gap-3 bg-gradient-to-r from-primary-100 to-primary-200 font-Inter text-base rounded-full text-white'>
                    Get Started
                    <GoArrowRight />
                </button>
                <button className='px-7 py-2 flex items-center justify-center gap-3 bg-transparent border-2 border-primary-100 font-Inter text-base rounded-full text-primary-100'>
                    <MdOutlineMessage />
                    Contact Us
                </button>
            </div>
            <motion.div 
                className='absolute top-[70%] transform -translate-y-1/2 z-10 left-[34%] w-full'
                animate={{ y: [0, -20, 0]}}
                transition={{duration: 3, repeat: Infinity, ease: "easeInOut"}}
            >
                <div className='w-full h-full overflow-hidden'>
                    <div className='w-full h-full shadow-2xl'>
                        <Image
                            src={PulauTerapung}
                            alt='PulauTerapung'
                            width={500}
                            height={500}
                            className='w-120 h-150 object-contain'
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default index
