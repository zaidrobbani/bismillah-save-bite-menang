'use client'
import Image from 'next/image'
import React, {useState, useEffect, useRef, use} from 'react'
import Webcam from 'react-webcam'
import cameraOn from '@/Assets/Camera/icons/solar_camera-bold.png'
import cameraOff from '@/Assets/Camera/icons/solar_camera-bold (1).png'
import CameraIcons from '@/Assets/Camera/icons/solar_camera-bold (2).png'
import { IoMdCamera } from "react-icons/io";
import { MdFlipCameraAndroid } from "react-icons/md";
import {uploadImage} from '@/repository/function'

interface cameraProps {
    onLoading?: (loading: boolean) => void
    onFeedback: (feedback:string | null) => void
}

const Camera = ({onLoading, onFeedback} : cameraProps) => {

    
    const webCamRef = useRef<Webcam>(null);
    const webcamContainerRef = useRef<HTMLDivElement>(null);
    const [webCamWith, setWebCamWith] = useState<number>(0);
    const [facingMode, setFacingMode] = useState<'user' | 'environtment'>('environtment');
    const [isCameraOn, setIsCameraOn] = useState<boolean>(false);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [permissionDenied, setPermissionDenied] = useState<boolean>(false);
    const [flash, setFlash] = useState<boolean>(false);
    const [images, setImages] = useState<string[]>([]);
    const  [capturedImage, setCapturedImage] = useState<string | null>(null)
    const videoContraint = {
        width: 600,
        height: 288.83,
        facingMode: facingMode
    }

    useEffect(() => {
        if (!webcamContainerRef.current) return

        const observer = new ResizeObserver((entries) => {
            for (let entry of entries) {
                const width = entry.contentRect.width
                setWebCamWith(width)
            }

            observer.observe(webcamContainerRef.current as HTMLDivElement);
            return () => observer.disconnect()
        })
    },[webCamWith])

    useEffect(() => {
        const openCamera = async () => {
            if (isCameraOn) {
                if (stream) {
                    stream.getTracks().forEach((track) => track.stop())
                } else {
                    try {
                        const mediaStream = await navigator.mediaDevices.getUserMedia({
                            video : {
                                width : videoContraint.width,
                                height: videoContraint.height,
                                facingMode: videoContraint.facingMode
                            }
                        })

                        setStream(mediaStream)
                        setPermissionDenied(false)

                        if (webCamRef.current) {
                            webCamRef.current.video!.srcObject = mediaStream
                        }
                    } catch (err) {
                        console.log('Camera Err ', err)
                        setPermissionDenied(true)
                    } 
                }
            } else {
                if (stream) {
                    stream.getTracks().forEach((track) => track.stop())
                }
            }
        }
        openCamera().catch((err) => console.log('Error ', err))
    },[isCameraOn, facingMode])
    
    const base64ToFile = (base64: string, fileName: string) : File => {
        const arr = base64.split(',');
        const mimeMatch = arr[0].match(/:(.*?);/)
        const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg'
        const bstr = atob(arr[1])
        let n = bstr.length
        const u8arr = new Uint8Array(n)
        while (n--) {
            u8arr[n] = bstr.charCodeAt(n)
        }

        return new File([u8arr], fileName, {type: mime})
    }

    const captureCamera = async () => {
        setFlash(true)

        await new Promise((res) => setTimeout(res, 1000))

        if (webCamRef.current?.getScreenshot) {
            const imageSrc = webCamRef.current.getScreenshot()
            if (imageSrc) {
                setImages([...images, imageSrc])
                setCapturedImage(imageSrc)

                const token : string = localStorage.getItem('token') as string
                const file : File = base64ToFile(imageSrc, 'capture.jpg')
                if (onLoading) onLoading(true)
                try {
                    const response = await uploadImage(file, token)
                    onFeedback(response.feedback)
                } catch (err) {
                    onFeedback("Gak bisa ngambil analisis")
                    console.log("Error: ", err)
                } finally {
                    if (onLoading) onLoading(false)
                }
            } 
        } 

        setTimeout(() => setFlash(false), 1000)
    }
    
    const toggleCamera = () => {
        setIsCameraOn(!isCameraOn)
        setCapturedImage(null)
        onFeedback(null)
    }

    return (
        <div className='z-10 relative w-3/4 flex flex-col items-center justify-center bg-primary-100 rounded-lg mt-6 p-4'>
                <h1 className='font-Inter text-base font-semibold text-white p-2'>Food Waste</h1>
                {permissionDenied ? (
                    <h1 className='text-center font-Inter font-semibold text-lg text-white'>Permission Denied</h1>
                ) : capturedImage ? (
                    <>
                        <button 
                            className='w-10 h-10 absolute -top-5 -left-5 flex items-center justify-center p-1.5 bg-gradient-to-br from-[#D5D5D5] to-white rounded-lg cursor-pointer'
                            onClick={toggleCamera}
                            >
                            <Image
                                src={cameraOn}
                                alt='cameraOff'
                                width={500}
                                height={500}
                                className='w-full h-full object-cover'
                                />
                        </button>
                        <Image
                            src={capturedImage}
                            alt='capturedImage'
                            height={500}
                            width={500}
                            className={`w-[${videoContraint.width}px] h-[${videoContraint.height}px] object-cover rounded-lg`}
                        />
                    </>
                ) : isCameraOn ? (
                    <>
                        <button 
                            className='w-10 h-10 absolute -top-5 -left-5 flex items-center justify-center p-1.5 bg-gradient-to-br from-[#D5D5D5] to-white rounded-lg cursor-pointer'
                            onClick={toggleCamera}
                            >
                            <Image
                                src={cameraOff}
                                alt='cameraOff'
                                width={500}
                                height={500}
                                className='w-full h-full object-cover'
                                />
                        </button>
                        <div className='relative w-full flex items-center justify-center '>
                            {flash && (<div className={`w-[${videoContraint.width}px] h-[${videoContraint.height}px] animate-pulse bg-white pointer-events-none absolute inset-0`}/>)}
                            <Webcam
                                ref={webCamRef}
                                videoConstraints={videoContraint}
                                audio={false}
                                className='w-full h-full object-cover rounded-lg'
                            />
                        </div>
                    </>
                ) : (
                    <>
                        <button 
                            className='w-10 h-10 absolute -top-5 -left-5 flex items-center justify-center p-1.5 bg-gradient-to-br from-[#D5D5D5] to-white rounded-lg cursor-pointer'
                            onClick={toggleCamera}
                            >
                            <Image
                                src={cameraOn}
                                alt='cameraOn'
                                width={500}
                                height={500}
                                className='w-full h-full object-cover'
                            />
                        </button>
                        <div className='w-[90%] flex items-center justify-center gap-2 p-3'>
                            <Image
                                src={CameraIcons}
                                alt='Camera'
                                width={500}
                                height={500}
                                className='w-1/4 h/4'
                            />
                            <div className='w-full '>
                                <h4 className='font-Inter font-semibold text-xl self-start text-white'>Camera is Off</h4>
                                <p className='font-Inter font-semibold text-xs self-start text-white'>Please press camera button on right corner</p>
                            </div>
                        </div>
                    </>
                )}
                {isCameraOn && (
                    <div className='flex items-center justify-center gap-3'>
                        <button 
                            className='w-10 h-10 rounded-full flex items-center justify-center bg-white mt-3 cursor-pointer'
                            onClick={captureCamera}
                            >
                            <IoMdCamera className='text-primary-100'/>
                        </button>
                        <button 
                            className='w-10 h-10 rounded-full flex items-center justify-center bg-white mt-3 cursor-pointer'
                            onClick={() => setFacingMode((prev) => prev === 'user' ? 'environtment' : 'user')}
                            >
                            <MdFlipCameraAndroid  className='text-primary-100'/>
                        </button>
                    </div>
                )}
        </div>
    )
}

export default Camera
