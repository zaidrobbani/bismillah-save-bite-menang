'use client'
import React from 'react'
import ClockPutih from '@/Assets/Menu/icons/mingcute_time-line.png'
import PersonPutih from '@/Assets/Menu/icons/Vector.png'
import Image from 'next/image'
import {CardItemMenu} from '@/data/type'
import { useRouter } from 'next/navigation'
import PersonHijau from '@/Assets/Menu/icons/Vector (1).png'
import ClockHijau from '@/Assets/Menu/icons/mingcute_time-line (1).png'

const CardItem = ({
    id,
    image,
    title,
    time,
    people,
    slug,
    description
} : CardItemMenu) => {

    const router = useRouter()

    return (
        <div 
            className={`w-80 h-100 ${id % 2 === 1 ? 'bg-primary-100' : 'bg-white'} flex flex-col items-center justify-between rounded-2xl p-4`}
            onClick={() => router.push(`/Menu/${slug}`)}
            >
            <div className='flex flex-col items-center justify-center gap-3 '>
                <Image
                    src={image}
                    alt='GulaiKambing'
                    width={500}
                    height={500}
                    className='w-full h-auto rounded-lg'
                />
                <h1 className={`font-Inter font-semibold text-xl ${id % 2 === 1 ? 'text-white' : 'text-primary-100'}`}>{title}</h1>
                <p className={`font-Inter font-semibold text-xs ${id % 2 === 1 ? 'text-white' : 'text-primary-100'} text-justify `}>{description}</p>
            </div>
            <div className='flex w-full items-center justify-start gap-4'>
                <div className='flex items-center justify-center gap-1'>
                    {id % 2 === 1 ? (
                        <Image
                            src={ClockPutih}
                            alt='ClockPutih'
                            height={500}
                            width={500}
                            className='w-5 h-5 '
                        />
                    ) : (
                        <Image
                            src={ClockHijau}
                            alt='ClockHijau'
                            height={500}
                            width={500}
                            className='w-5 h-5 '
                        />
                    )}
                    <p className={`font-Inter ${id % 2 === 1 ? 'text-white' : 'text-primary-100'} font-semibold text-sm`}>{time}</p>
                </div>
                <div className='flex items-center justify-center gap-2'>
                    {id % 2 === 1 ? (
                        <Image
                            src={PersonPutih}
                            alt='PersonPutih'
                            height={500}
                            width={500}
                            className='w-5 h-5 '
                        />
                    ) : (
                        <Image
                            src={PersonHijau}
                            alt='PersonHijau'
                            height={500}
                            width={500}
                            className='w-5 h-5 '
                        />
                    )}
                    <p className={`font-Inter ${id % 2 === 1 ? 'text-white' : 'text-primary-100'} font-semibold text-sm`}>{people}</p>
                </div>
            </div>
        </div>
    )
}

export default CardItem
