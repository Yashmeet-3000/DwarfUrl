"use client"
import React from 'react'
import { useState, useEffect } from 'react'
import { Poppins, Alfa_Slab_One, Suravaram } from "next/font/google";
import Link from 'next/link';
import { ToastContainer, toast } from 'react-toastify';
import Image from 'next/image';

const Pop = Poppins({
  variable: "--Poppins",
  subsets: ["latin"],
  weight: ["400"],
});
const Alfa = Alfa_Slab_One({
  variable: "--Alfa-slab-one",
  subsets: ["latin"],
  weight: ["400"],
});
const LG = Suravaram({
  subsets: ["latin"],
  weight: ["400"],
});


const Page = () => {
  const [urlob, seturlob] = useState([])
  const [loading, setloading] = useState(false)
  async function getob() {
    setloading(true)
    let res = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/get`)
    let a = await res.json()
    seturlob(a)
    setloading(false)

  }
  useEffect(() => {
    getob()

  }, [])
  async function copy(text) {
    await navigator.clipboard.writeText(text)

  }
  async function del(i) {
    console.log(i)
    const b = JSON.stringify(urlob[i])
    seturlob(urlob.filter((_, idx) => idx != i))
    const res = await fetch(`${process.env.NEXT_PUBLIC_HOST}api/del`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: b

      // … 
    });
    toast('Your data has been deleted', {
      style: {
        background: '#9bddf3',
        color: 'white',
        fontWeight: 'bold',
      },
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  }


  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"

      />
      <div className="w-full  min-h-screen relative ">
        <div className="w-full h-full z-0 inset-0 absolute">
          <Image
            src="https://4kwallpapers.com/images/wallpapers/gta-6-teaser-3840x2160-13559.png"
            alt="Background"
            fill
            style={{ objectFit: "cover" }} />

        </div>
        <div className="flex w-full justify-center items-center absolute z-100 ">
          {(loading) && (
            <>
              <div className="flex flex-col my-[200px] items-center justify-center w-[40vw] ">
                <div className={`lg:text-7xl md:text-3xl ${LG.className} text-[35px] text-white `}>Loading...</div>

                <div className="w-full h-2 mt-6 bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-[#e661e8] animate-loadingBar"></div>
                </div>


              </div>


            </>
          )}
          {(!loading && urlob.length == 0) && (
            <div className="lg:text-7xl md:text-3xl text-[35px] text-white my-[200px]">No data</div>

          )}
          {/* {urlob.length === 0 && } */}

          {urlob.length !== 0 && (
            <div className="flex flex-col w-screen  rounded-2xl border-none mx-auto ">
              <div className="w-full flex justify-center items-center  py-10">
                <div className="flex flex-col gap-y-1.5 items-center w-20vw px-2 ">
                  <h1 className={`md:text-6xl text-3xl ${Alfa.className} text-white font-medium`} >Access Your Urls</h1>
                  <div className="bg-white h-[2px] rounded-2xl w-full "></div>
                  <div className=" ">
                    <span className="text-[20px] font-medium font-sans f text-[#2e2e72] ">DWARF</span><span className="text-3xl font-bold">\\</span><span className="text-3xl text-[#2e2e72] font-bold">url</span><span>..</span>
                  </div>
                  <div className="bg-white h-[2px] rounded-2xl w-full "></div>
                </div>

              </div>
              <div className="flex justify-between p-7 md:px-10 items-center">
                <div className="text-3xl text-white font-bold">Original URL</div>
                <div className="text-3xl text-white font-bold">Short URL</div>


              </div>

              {/* Table Header */}
              {Array.isArray(urlob) && urlob.map((item, index) => (

                <div key={index} className="flex flex-col">

                  <div className="flex justify-between p-7 md:px-10 items-center space-x-4 border-white border-t-2">
                    <div className="flex  items-center w-4/10 "><Link className={`active:text-white font-bold ${Pop.className}`} href={item.url} target="_blank"><span className={`md:text-xl text-base ${Pop.className} break-all`}>{item.url}</span></Link></div>
                    <div className="flex justify-center items-center space-x-3 ">
                      <Link className={`active:text-white font-bold ${Pop.className}`} href={item.surl} target="_blank">
                        <span className={`md:text-xl text-base break-all ${Pop.className}`}>{`${process.env.NEXT_PUBLIC_HOST}/${item.surl}`}</span>

                      </Link>
                      <div className="flex space-x-2">
                        <span onClick={() => { copy(`${process.env.NEXT_PUBLIC_HOST}/${item.surl}`) }} className=" material-symbols-outlined text-[24px] active:cursor-pointer hover:cursor-pointer active:text-white text-black  transition-all duration-150 active:scale-90 ">content_copy</span>
                        <span onClick={() => { del(index) }} className=" material-symbols-outlined text-[24px] active:cursor-pointer hover:cursor-pointer active:text-white text-black  transition-all duration-150 active:scale-90 ">delete</span>

                      </div>


                    </div>

                  </div>

                </div>
              ))}


              {/* Table Body */}


            </div>
          )}
        </div>
      </div>

    </>


  )
}

export default Page
