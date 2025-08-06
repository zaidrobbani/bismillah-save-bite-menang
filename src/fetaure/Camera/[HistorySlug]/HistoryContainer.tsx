'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import {getHistoryAnalysis, getHistoryAnalysisMeta} from '@/repository/function'
import Image, { StaticImageData } from 'next/image'


interface analysis {
    detected_items?: string[] | null,
    usable_ingredients?: string[] | null,
    unusable_ingredients?: string[] | null,
    feedback: string
    image_url: StaticImageData | string
    created_at?: string
}

const HistoryContainer = () => {

    const searchParams = useSearchParams()
    const router = useRouter()

    const page : number = Number(searchParams.get('page')) || 1
    const limit = Number(searchParams.get('limit')) || 3
    const [data, setData] = useState<analysis[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)
    const [metaPage, setMetaPage] = useState<number>(1)

    useEffect(() => {
        const token = localStorage.getItem('token')
        const getHistory = async () => {
            if (loading) setLoading(true)
            try {
                const response = await getHistoryAnalysis(token as string, page, limit)
                const meta = await getHistoryAnalysisMeta(token as string, page, limit)
                setMetaPage(meta.page)
                if (!response || !Array.isArray(response) || response.length === 0) {
                    setData([])
                    setError("Tidak ada History ")
                    setLoading(false)
                } else if (page > metaPage) {
                    setError("Halaman berlebihan")
                    setLoading(false)
                    console.log(meta)
                    setData([])
                } else {
                    setData(response)
                    console.log(response)
                }
            } catch (err) {
                if (loading) setLoading(false)
                setError("Tidak bisa mengambil data History")
                console.log("Error Client: ", err)
            } finally {
                if (loading) setLoading(false)
            }
        }

        getHistory().catch((err) => console.log("Error: ", err))
    },[]) 

    return (
        <div className='z-10 w-1/2 p-6 flex flex-col items-center justify-center bg-primary-100 rounded-lg '>
            {loading ? (
                <p className='font-Inter font-semibold text-white text-xl'>Loading...</p>
            ) : error ? (
                <p className='font-Inter font-semibold text-white text-xl'>{error}</p>
            ) : (
                data?.map((item, index) => (
                    <div key={index} className='bg-primary-100 w-full rounded-lg flex flex-col items-center justify-center text-justify p-5 mt-5'>
                        <Image
                            src={item.image_url as StaticImageData }
                            alt='Gambar'
                            width={500}
                            height={500}
                            className='w-1/2 h-auto rounded-lg'
                        />
                        <span className='html-feedback ' dangerouslySetInnerHTML={{__html: item.feedback }}/>
                    </div>
                ))
            )}
            <div className='flex items-center justify-center gap-4 '>
                <button
                    className='p-4 font-Inter bg-white text-primary-100 font-semibold text-base cursor-pointer rounded-lg'
                    onClick={() => {
                        const prevPage = page - 1
                        router.push(`/Camera/History?page=${prevPage}&limit=${limit}`)
                    }}
                >
                    Next
                </button>
                <p className='font-Inter text-lg font-semibold text-white'>{page}</p>
                <button
                    className='p-4 font-Inter bg-white text-primary-100 font-semibold text-base cursor-pointer rounded-lg'
                    onClick={() => {
                        const nextPage = page + 1
                        router.push(`/Camera/History?page=${nextPage}&limit=${limit}`)
                    }}
                >
                    Next
                </button>
            </div>
        </div>
    )
}

export default HistoryContainer
