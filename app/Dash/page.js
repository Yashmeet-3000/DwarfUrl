"use client"
import { useState } from 'react';
import React from 'react'
import { Nanum_Gothic } from 'next/font/google'
import Link from 'next/link';
import { ToastContainer, toast } from 'react-toastify';
import Image from 'next/image';


const Nana = Nanum_Gothic({
  variable: "--Nanum-Gothic",
  subsets: ["latin"],
  weight: ["400"],
});


const Page = () => {
  const [lurl, setlurl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [isurl, setisurl] = useState("")
  function handlechange(e) {
    setlurl(e.target.value)

  }
  function urlgen() {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "url": lurl,
      "surl": shorturl
    });



    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        toast(`${result.message}`, {
          style: {
            background: '#9bddf3',
            color: 'white',
            fontWeight: 'bold',
          },
          position: "top-center",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });


      })
      .catch((error) => console.error(error));
    setisurl(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
    setlurl("")
    setshorturl("")


  }

  function handlechange1(e) {
    setshorturl(e.target.value)

  }
  async function copy(text) {
    await navigator.clipboard.writeText(text)

  }

  function handlechange(e) {
    setlurl(e.target.value)

  }

  return (
    <>
      <ToastContainer
        position="top-center"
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
      <div className="min-h-[120vh] w-full relative ">
        <div className="w-full h-full z-0 inset-0 absolute">
          <Image
            src="https://4kwallpapers.com/images/wallpapers/gta-6-teaser-3840x2160-13559.png"
            alt="Background"
            fill
            style={{ objectFit: "cover" }} />

        </div>
        <div className="flex items-center w-full gap-y-[100px] z-10 absolute flex-col h-full justify-center">
          <div className="flex flex-col lg:flex-row  space-y-6  justify-center lg:space-x-9 items-center p-6 mt-[100px]  w-full ">
            <div className="flex flex-col lg:w-4/10 items-center space-y-1.5 ">
              <h1 className={`2xl:text-[80px] xl:text-[70px] md:text-[50px] text-4xl  text-white  font-bold  `}>Enter your URL</h1>
              <div className="bg-white h-[2px] rounded-2xl w-full "></div>
              <div>
                <span className="text-[20px] font-medium font-sans f text-[#2e2e72] ">DWARF</span><span className="text-3xl font-bold">\\</span><span className="text-3xl text-[#2e2e72] font-bold">url</span><span>..</span>
              </div>
              <div className="bg-white h-[2px] rounded-2xl w-full "></div>
            </div>

            <div className="flex flex-col justify-center gap-y-3 lg:w-4/10 w-full  items-center">
              <input value={lurl} onChange={handlechange} className={`${Nana.className} w-full outline-none w placeholder:text-black placeholder:font-bold font-bold text-[19px] bg-[#a4dfe7] rounded-2xl py-4  px-5 `} type="text" placeholder='Enter the URL' />

              <input value={shorturl} onChange={handlechange1} className={`${Nana.className} w-full outline-none placeholder:text-black placeholder:font-bold font-bold text-[19px] bg-[#a4dfe7] rounded-2xl py-4  px-5 `} type="text" placeholder='Enter the path' />


            </div>

          </div>
          {isurl && (
            <div className="bg-[#da71dc] h-15 md:h-fit flex lg:w-1/2 md:w-3/4 w-fit xl:w-3/10 items-center justify-normal space-x-1  md:justify-between rounded-2xl p-3">

              <Link className={`active:text-white font-bold text-[15px] md:text-[24px] ${Nana.className}`} href={isurl} target="_blank" ><code>{isurl}</code></Link>
              <span onClick={() => { copy(isurl) }} className=" material-symbols-outlined text-[15px] md:text-[24px] active:cursor-pointer hover:cursor-pointer active:text-white text-black  transition-all duration-150 active:scale-90 ">content_copy</span>


            </div>


          )}
          <button onClick={urlgen} disabled={(lurl.length < 1 && shorturl.length < 1)} className="flex items-center py-5 px-10 space-x-2 justify-center w-fit rounded-3xl bg-[#da71dc] hover:cursor-pointer  font-medium text-[18px] transition-all duration-150 hover:font-bold active:font-bold active:scale-90">
            <span className="font-bold text-[24px]">Generate</span>
            <span className="material-symbols-outlined text-[24px] text-black ">add_link</span>


          </button>


        </div>


      </div>
    </>

  )
}

export default Page
