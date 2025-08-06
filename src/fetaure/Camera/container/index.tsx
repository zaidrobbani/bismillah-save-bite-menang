'use client'
import Camera from '@/fetaure/Camera/component/Camera'
import UploadedImage from '@/fetaure/Camera/component/UploadImage'
import { useState } from 'react'
import RadioInput from '@/shared/Input/RadioInput'
import { useSearchParams } from 'next/navigation'

const index = () => {

    const searchParams = useSearchParams()
    const [value, setValue] = useState<'Camera' | 'Upload Gambar'>('Camera')
    const [feedback, setFeedback] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const page : number = Number(searchParams.get('page')) || 1
    const limit = Number(searchParams.get('limit')) || 3

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value as 'Camera' | 'Upload Gambar')
    }

    return (
        <div className='relative flex flex-col items-center justify-start gap-2 overflow-hidden'>
            <h1 className='font-Inter text-4xl text-foreground font-semibold text-center'>
                <span className='text-primary-100'>Let’s Analyze</span> Your Food Waste  
            </h1>
            <RadioInput onChange={handleChange} value={value} page={page} limit={limit}/>
            {value === 'Camera' ? (
                <Camera onFeedback={setFeedback} onLoading={setIsLoading}/>
            ) : (
                <UploadedImage onFeedback={setFeedback} onLoading={setIsLoading}/>
            )}
            {isLoading ? <span className='font-Inter text-primary-100 font-semibold text-lg'>Loading ....</span> : feedback && (
                <div className='bg-primary-100 w-1/2 rounded-lg flex flex-col items-center justify-center text-justify p-5 mt-5'>
                    <span className='html-feedback ' dangerouslySetInnerHTML={{__html: feedback as string}}/>
                </div>
            )}
        </div>
    )
}

export default index
