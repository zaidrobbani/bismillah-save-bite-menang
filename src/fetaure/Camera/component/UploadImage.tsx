'use client'

import Image from "next/image";
import React, {useState, useRef} from "react"
import { FiUploadCloud } from "react-icons/fi";
import {uploadImage} from '@/repository/function'

interface cameraProps {
    onLoading?: (loading: boolean) => void
    onFeedback: (feedback:string | null) => void 
}

const UploadImage = ({onLoading, onFeedback} : cameraProps) => {

    const fileInputRef = useRef<HTMLInputElement | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [uploadedImage, setUploadedImage] = useState<File | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [isValidType, setIsValidType] = useState<boolean>(false)
    const [isDragging, setIsDragging] = useState<boolean>(false)

    const openDialogFile = () => {
        if (uploadedImage) return;
        fileInputRef.current?.click();
    }

    const handleFile = (file: File) => {
        const maxSize = 3* 1024 * 1024 // 3MB

        if (!file.type.startsWith('image/')) {
            setError('Must to send Image')
            setIsValidType(false)
            setPreviewUrl(null)
            setIsDragging(false)
            setUploadedImage(null)
        } else if (file.size > maxSize) {
            setError('Must to send Image under 3 MB');
            setIsValidType(false)
            setPreviewUrl(null)
            setIsDragging(false)
            setUploadedImage(null)
        } else {
            setError(null)
            setPreviewUrl(URL.createObjectURL(file))
            setUploadedImage(file)
            setIsValidType(true)
        }
    } 

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        setIsDragging(true)
        e.preventDefault()
    }

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        setIsDragging(true)
        e.preventDefault()
    }

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        setIsDragging(false)
        e.preventDefault();
    }

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files.length === 0) return;
        const file = e.dataTransfer.files?.[0]
        if (file) handleFile(file)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) handleFile(file)
    }

    const handleDelete = () => {
        setIsDragging(false)
        setPreviewUrl(null)
        setUploadedImage(null)
        setIsValidType(false)
        onFeedback(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }

    const handleUploadImage = async () => {

        const token = localStorage.getItem('token')

        if (onLoading) onLoading(true)
        try {
            const response = await uploadImage(uploadedImage as File, token as string)
            onFeedback(response.feedback)
        } catch (err) {
            onFeedback('Gak bisa ambil Data')
        } finally {
            if (onLoading) onLoading(false)
        }
    }

    return (
        <div className="z-10 flex flex-col items-center justify-center w-3/4 gap-4">
            <div 
                className={`flex flex-col items-center justify-center gap-1.5 mt-6 w-full border-2 border-primary-100 p-4 rounded-lg cursor-pointer ${error && 'border-red-500'} ${isDragging && 'bg-blue-200'}`}
                onClick={openDialogFile}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                >
                {isDragging ? (
                    <>
                        <FiUploadCloud className="text-2xl"/>
                        <p className="text-gray-400 font-Inter font-semibold text-sm">drop here your image</p>
                    </>
                ) : previewUrl && isValidType ? (
                    <>
                        <Image
                            src={previewUrl}
                            alt='gambar uploaded'
                            height={500}
                            width={500}
                            className="w-3/4 h-auto rounded-lg"
                        />
                    </>
                ) : (
                    <p className="font-Inter text-gray-400 text-base text-center font-semibold">Drag and Drop or Click to Import File</p>
                )}
                {!isValidType && (<p className="font-Inter text-red-500 text-base text-center font-semibold">{error}</p>)}
                <input 
                    type="file" 
                    hidden
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleChange}
                />
            </div>
            {previewUrl && (
                <div className="flex items-center justify-center gap-3 w-full">
                    <button
                        className="bg-primary-100 text-center font-Inter font-semibold text-base text-white rounded-lg w-1/4 px-5 py-2 cursor-pointer hover:bg-primary-200 transition-all duration-300 ease-in-out"
                        onClick={handleDelete}
                    >
                        Delete
                    </button>
                    <button
                        className="bg-primary-100 text-center font-Inter font-semibold text-base text-white rounded-lg w-1/4 px-5 py-2 cursor-pointer"
                        onClick={handleUploadImage}
                    >
                        Uplaod
                    </button>
                </div>
            )}
        </div>
    )
}

export default UploadImage
