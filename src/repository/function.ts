'use server'

import axios from "axios"

export const CallBack = async (code : string, state: string) => {

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL_API;

    try {
        const response = await axios.post(`${baseUrl}/auth/google/oauth/callback`, {
            code,
            state,
        }, {
            headers: {
                "Content-Type" : "application/json",
                "x-api-key" : process.env.NEXT_PUBLIC_KEY_API
            }
        })
        return response.data.payload.token
    } catch (err) {
        console.log("Error fetching API: ", err)
    } 
}

export const uploadImage = async (file: File, token: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL_API;
    
    const formData = new FormData();
    formData.append("image", file)
    
    try {
        const response = await axios.post(`${baseUrl}/analyses`, formData, {
            headers: {
                "Content-Type" : "multipart/form-data",
                "Authorization" : `Bearer ${token}`,
                "x-api-key" : process.env.NEXT_PUBLIC_KEY_API
            }
        })
        return response.data.payload.analysis
    } catch (err) {
        console.log("Error: ", err)
    }
}

export const getHistoryAnalysis = async (token : string, page: number, limit: number) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL_API;
    try {
        const response = await axios.get(`${baseUrl}/me/analyses`, {
            headers: {
                "Content-Type" : "application/json",
                "Authorization" : `Bearer ${token}`,
                "x-api-key" : process.env.NEXT_PUBLIC_KEY_API
            },
            params: {
                page,
                limit
            }
        })
        return response.data.payload.analyses
    } catch (err) {}
} 
export const getHistoryAnalysisMeta = async (token : string, page: number, limit: number) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL_API;
    try {
        const response = await axios.get(`${baseUrl}/me/analyses`, {
            headers: {
                "Content-Type" : "application/json",
                "Authorization" : `Bearer ${token}`,
                "x-api-key" : process.env.NEXT_PUBLIC_KEY_API
            },
            params: {
                page,
                limit
            }
        })
        return response.data.payload.meta
    } catch (err) {}
} 