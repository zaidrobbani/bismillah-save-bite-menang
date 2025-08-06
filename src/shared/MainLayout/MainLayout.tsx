import Navbar from '@/shared/partials/navbar/Navbar'
import Footer from '@/shared/partials/footer/Footer'


const page = ({children} : {children: React.ReactNode}) => {

    return (
        <div className='relative flex flex-col items-center justify-center overflow-hidden p-5 gap-3'>
            <Navbar/>
            <div className='min-h-[65vh] flex flex-col items-center justify-start w-full p-5'>{children}</div>
            <Footer/>
        </div>
    )
}

export default page
