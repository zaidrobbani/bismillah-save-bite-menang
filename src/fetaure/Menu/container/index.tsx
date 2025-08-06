'use client'
import React, { useEffect, useRef } from 'react'

import {Swiper, SwiperSlide, SwiperClass} from 'swiper/react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import {NavigationOptions} from 'swiper/types'
import {cardItemsMenu} from '@/data/data'
import Card from '@/fetaure/Menu/component/CardItem'
import Kiri from '@/Assets/Menu/icons/Vector (2).png'
import Kanan from '@/Assets/Menu/icons/Vector (3).png'
import Image from 'next/image'


interface NavigationOption extends NavigationOptions {
    prevEl : HTMLElement | null
    nextEl : HTMLElement | null
}

const index = () => {

    const swiperRef = useRef<SwiperClass>(null)
    const nextEl =  useRef<HTMLDivElement | null>(null)
    const prevEl =  useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (swiperRef.current && prevEl.current && nextEl.current && swiperRef.current.params.navigation) {
            const navigation = swiperRef.current.params.navigation as NavigationOption

            navigation.prevEl = prevEl.current
            navigation.nextEl = nextEl.current

            swiperRef.current.navigation.destroy()
            swiperRef.current.navigation.init()
            swiperRef.current.navigation.update()
        }
    },[]) 

    const handlePrevSlide = () => {
        if (swiperRef.current) {
            swiperRef.current.slidePrev()
        }
    }

    const handleNextSlide = () => {
        if (swiperRef.current) {
            swiperRef.current.slideNext()
        }
    }

    return (
        <div className='flex flex-col items-center justify-center gap-3 w-full '>
            <h1 className='font-Inter font-semibold text-4xl text-foreground text-center'><span className='text-primary-100'>Let’s Know</span> Menu Food Waste  </h1>
            {/* Card COntainer */}
            <div className='z-10 relative w-full flex items-center justify-center overflow-hidden  '>
                {/* Card */}
                <Swiper
                    modules={[Navigation]}
                    grabCursor={true}
                    slidesPerView={3}
                    spaceBetween={6}
                    touchAngle={45}
                    touchRatio={1}
                    simulateTouch={true}
                    allowTouchMove={true}
                    resistanceRatio={0.85}
                    onTouchStart={() => {
                        const swiperEl = document.querySelector('.swiper') as HTMLElement
                        swiperEl.style.cursor = 'grabbing'
                    }}
                    onTouchEnd={() => {
                        const swiperEl = document.querySelector('.swiper') as HTMLElement
                        swiperEl.style.cursor = 'grab'
                    }}
                    breakpoints={{
                        0 : {
                            spaceBetween: 6,
                            slidesPerView: 1
                        },
                        768 : {
                            spaceBetween: 6,
                            slidesPerView: 2
                        },
                        1024 : {
                            spaceBetween: 6,
                            slidesPerView: 3
                        }
                    }}
                    onSwiper={(swiper) => {swiperRef.current = swiper}}
                    className='w-[80%] flex items-center justify-center flex-wrap'
                >
                    {cardItemsMenu.map((item, index) => (
                        <SwiperSlide key={index}>
                            <Card {...item}/>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <button 
                    className='z-20 absolute top-1/2 left-0 flex items-center justify-center w-10 transform -translate-y-1/2 cursor-pointer'
                    onClick={handlePrevSlide}
                >
                    <Image
                        src={Kiri}
                        alt='Kiri'
                        className='w-full h-full object-cover'
                    />
                </button>
                <button 
                    className='z-20 absolute top-1/2 right-0 flex items-center justify-center w-10 transform -translate-y-1/2 cursor-pointer '
                    onClick={handleNextSlide}
                >
                    <Image
                        src={Kanan}
                        alt='Kanan'
                        className='w-full h-full object-cover'
                    />
                </button>
            </div>
        </div>
    )
}

export default index
