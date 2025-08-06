import React from 'react'
import {cardItemsMenu} from '@/data/data'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { StaticImageData } from 'next/image'

interface paramsProps {
    params: {
        slug : string
    }
}

const index = ({params} : paramsProps) => {

    const menu = cardItemsMenu.find((item) => item.slug === params.slug)

    if (!menu) notFound()

    return (
        <div className='flex items-center justify-center flex-col gap-4 w-full p-2'>
            <h1 className='font-Inter font-semibold text-4xl text-foreground text-center'><span className='text-primary-100'>{menu.title.split(' ')[0]} </span>{menu.title.split(' ')[1]}</h1>
            <div className='w-1/3 flex items-center justify-center'>
                <Image
                    src={menu.image as StaticImageData | string}
                    alt={menu.title}
                    width={500}
                    height={500}
                    className='w-full h-full object-cover rounded-xl'
                />
            </div>
            {menu.steps && (
                <ol className='flex flex-col items-start justify-center gap-4 list-none w-[80%] p-5'>
                    {menu.steps.map((items, index) => (
                        <li key={index} className='flex items-center justify-center gap-2 '>
                            <span className='w-8 h-8 rounded-full px-2 py-1 bg-primary-100 text-white font-inter text-base font-semibold text-center'>{items.stepNumber}</span>
                            <p className={`${items.stepNumber % 2 === 1 ? 'text-primary-100' : 'text-black'} font-Inter font-semibold `}>{items.description}</p>
                        </li>
                    ))}
                </ol>
            )}
        </div>
    )
}

export default index
