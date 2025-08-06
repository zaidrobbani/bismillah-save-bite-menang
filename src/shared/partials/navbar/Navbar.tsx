'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Logo from '@/Assets/Navbar/icons/Logo 1.png'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { FcGoogle } from "react-icons/fc";
import Link from 'next/link'

import {
    CallBack
} from '@/repository/function'
import axios from 'axios'



const Navbar = () => {

        
    const pathname = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()
    const [token, setToken] = useState<string | null>(null)
    const [data, setData] = useState<{
        id: string,
        Email: string,
        name: string
    }>({
        id : '',
        Email: '',
        name: ''
    })

    const isActive = (path:string) : boolean => {
        return pathname === path
    }

    const loginWithGoogle = async ()  => {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL_API;

        try {
            const respsonse = await axios.get(`${baseUrl}/auth/google/oauth/redirect`, {
                headers : {
                    "Content-Type" : "application/json",
                    "x-api-key": process.env.NEXT_PUBLIC_KEY_API
                }
            })
            const redirectUrl = respsonse.data.payload.redirect_url

            if (redirectUrl) {
                router.push(redirectUrl)
            }
        } catch (err) {
            console.log("error server : ", err )
        }
    }

    useEffect(() => {
        const code = searchParams.get('code')
        const state = searchParams.get('state')

        const OauthCallback = async () => {
            try {
                const token = await CallBack(code as string, state as string)
                
                if (token) {
                    localStorage.setItem('token', token)
                    setToken(token)
                    router.push('/Home')
                } else {
                    console.log('Error setToken ')
                }
            } catch (err) {
                console.log("Error Client: ", err)
            }
        }
        
        if (code && state) {
            OauthCallback().catch((err) => console.log("Error: ", err))
        }
    },[])

    useEffect(() => {
        const getUserInfo = async () => {
            const baseUrl = process.env.NEXT_PUBLIC_BASE_URL_API;
            const token = localStorage.getItem('token')
            try {
                const response = await axios.get(`${baseUrl}/me`, {
                    headers: {
                        "Content-Type" : "application/json",
                        "x-api-key" : process.env.NEXT_PUBLIC_KEY_API,
                        "Authorization": `Bearer ${token}`
                    }
                })
                setToken(token as string)
                const data = response.data.payload.user
                setData({
                    id : data.ID,
                    Email: data.Email,
                    name: data.Name
                })
            } catch (err) {
                console.log("Error server ", err)
            }
        }
        if (token) getUserInfo().catch((err) => console.log("Error: ", err))
    },[token])

    useEffect(() => {
        const token = localStorage.getItem('token')
        setToken(token as string)
    },[])

    const handleToCamera = async () => {
        if (!token) {
            await alert("Harus login dulu yaa")
            router.push('/Home')
            return
        }
    }

    const handleLogout = async () => {
        const confirm = await window.confirm("apakah kamu yakin logout?")
        if (token && confirm) {
            localStorage.removeItem('token')
            setToken(null)
            router.push('/Home')
        } else {
            return
        }
    }

    return (
        <nav className='flex flex-row items-center justify-between gap-3 w-full h-auto py-4 pl-4 pr-9'>
            <div className='w-1/7 flex items-center justify-center gap-2 p-1'>
                <Image
                    src={Logo}
                    alt='Logo'
                    width={500}
                    height={500}
                    className='w-10 h-10 object-cover'
                />
                <h1 className='font-Inter text-2xl text-foreground font-semibold'><span className='text-primary-100'>Save</span> Bite</h1>
            </div>
            <div className='flex items-center justify-center gap-4 w-1/4 '>
                <Link href={'/Home'}  className={`text-center font-Inter font-semibold text-lg ${isActive('/Home') ? 'text-primary-100' : 'text-foreground'}`}>Home</Link >
                <Link href={token ? '/Camera' : '/Home'} onClick={handleToCamera} className={`text-center font-Inter font-semibold text-lg ${isActive('/Camera') ? 'text-primary-100' : 'text-foreground'}`}>Camera</Link >
                <Link href={'/Menu'} className={`text-center font-Inter font-semibold text-lg ${isActive('/Menu') ? 'text-primary-100' : 'text-foreground'}`}>Menu</Link >
            </div>
            <button 
                className='flex items-center justify-center gap-2 px-6 py-2 font-Inter text-lg font-semibold text-primary-100 bg-transparent border-2 border-primary-100 rounded-full hover:bg-primary-100 hover:text-white cursor-pointer '
                onClick={!token ? loginWithGoogle : handleLogout}
                >
                {!data || !token ? (
                    <>
                        <FcGoogle />
                        Login
                    </>
                ) : (
                    <p className='text-sm'>{data.name}</p>
                )}
            </button>
        </nav>
    )
}

export default Navbar
