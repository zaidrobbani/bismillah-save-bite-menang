import React from 'react'
import SlugContainer from '@/fetaure/Menu/[slug]/index'
import MainLayout from '@/shared/MainLayout/MainLayout'

interface paramsProps {
    params: {
        slug : string
    }
}

const page = ({params} : paramsProps) => {
    return (
        <MainLayout>
            <SlugContainer params={params}/>
        </MainLayout>
    )
}

export default page
