'use client'

import Spline from "@splinetool/react-spline"
import Link from "next/link"

export default function Home() {
    return (
        <div className='flex-1 w-full h-[100dvh] rounded-xl bg-gray-900 relative'>
            <div className="absolute p-1 px-3 bg-white/10 backdrop-blur-lg border-1 border-white/10 left-[50%] translate-x-[-50%] top-[15%] rounded-full " >
                <span className="text-[#1fd5f9]">Jarvis </span> Your ai assistant
                <span className="absolute bg-[#1fd5f9] text-black px-2 rotate-[-3deg] rounded-full right-[-3%] top-[80%]">
                    Hello!
                    <span className="absolute top-full left-5 w-0 h-0 border-t-6 border-t-[#1fd5f9] border-l-6 border-l-transparent border-r-6 border-r-transparent"></span>
                </span>
            </div>
            <Spline scene="https://prod.spline.design/aMiw1shJGQjvWqjn/scene.splinecode" className='w-full h-full' />
            <div className="absolute bottom-0 w-full h-20 bg-black flex justify-center items-center gap-2 p-3">
                <Link href='/room' className="p-2 flex-1 bg-white text-black backdrop-blur-lg border-1 border-white/10 rounded-full text-md text-center">Start</Link>
                <Link href='https://github.com/m0hamed-ux/Jarvis' className="p-2 flex-1 bg-white/10 backdrop-blur-lg border-1 border-white/10 rounded-full text-md text-center">Source code</Link>
            </div>
        </div>
    )
}