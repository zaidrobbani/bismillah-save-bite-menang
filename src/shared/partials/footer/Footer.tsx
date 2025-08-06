import React from 'react'
import Image from 'next/image'
import PesawatKertas from '@/Assets/footer/icons/Group 9.png'
import Pisang from '@/Assets/footer/icons/Group 15.png'
import Hiasan from '@/Assets/footer/images/Group 2.png'

const Footer = () => {
    return (
        <div className='w-full flex items-center justify-between gap-2 p-5'>
            <Image
                src={PesawatKertas}
                alt='PesawatKertas'
                width={500}
                height={500}
                className='w-10 h-10 object-cover'
            />
            <Image
                src={Hiasan}
                alt='Hiasan'
                width={500}
                height={500}
                className='z-0 absolute -bottom-[80%] left-[5%] w-300 h-250'
            />
            <Image
                src={Pisang}
                alt='Pisang'
                width={500}
                height={500}
                className='w-20 h-20 object-cover'
            />
        </div>
    )
}

export default Footer
