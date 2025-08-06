import { StaticImageData } from "next/image"
export type CardItemMenu = {
    id: number 
    image: StaticImageData | string
    title: string
    description: string
    time: string
    people: string
    slug?: string
    steps?: Array<{
        stepNumber: number
        description: string
    }>
}