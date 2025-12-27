"use client"
import Image from "next/image";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { Poppins } from "next/font/google";
import { Alfa_Slab_One } from "next/font/google";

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



export default function Home() {
  let router = useRouter()
  return (
    <>
      <Head>

        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />


      </Head>

      <div className=" w-full min-h-[125vh] relative   ">
        <div className="w-full h-full z-0 inset-0 absolute">
          <Image
            src="https://4kwallpapers.com/images/wallpapers/gta-6-teaser-3840x2160-13559.png"
            alt="Background"
            fill
            priority
            style={{ objectFit: "cover" }}/>
          

        </div>
        <div className="flex flex-col pt-24 w-full  absolute z-10 mx-auto items-center ">
          <div className="flex gap-x-6  items-baseline">
            <span className="md:text-[65px] text-[25px] font-bold text-[white]">Welcome to</span>
            <div className="flex items-baseline  "><span className={`text-[30px] font-bold ${Alfa.className} text-[#2e2e72] `}>DWARF</span><span className="md:text-6xl text-[30px] font-bold">\\</span><span className="md:text-6xl text-[30px] text-[#2e2e72] font-bold">url</span><span className="md:text-6xl text-[30px ]">..</span></div>
          </div>
          <div className="flex flex-col p-3 md:flex-row md:justify-center  w-full md:w-[75vw] md:gap-y-1.5 gap-y-5 md:space-x-10 pt-24 items-center md:mx-auto ">
            <p className={`text-[#ffffff] font-bold ${Pop.className} text-[18px] md:text-[20px] lg:text-[25px] xl:text-[30px] 2xl:text-[35px] text-center md:text-left`}>
              The simplest and smartest way to shorten, manage, and share your links. Whether you are sharing on social media, in emails, or in your bio — make your URLs clean and trackable.
            </p>
            <Image alt="url-picture" src={"/what-is-a-url.jpg"} width={400} height={200} />


          </div>
          <div className="flex justify-center w-full pt-24 px-3">
            <div onClick={() => { router.push('/Dash') }} className="flex items-center border-black border-[1px] p-5 space-x-2 justify-center md:w-5/10 w-7/10  rounded-3xl bg-[#da71dc] hover:cursor-pointer  font-medium text-[18px] transition-all duration-150 hover:font-bold active:font-bold active:scale-90">
              <span className="font-bold text-[20px]">Add URL</span>
              <span className="material-symbols-outlined text-[20px] text-black ">add_link</span>
            </div>

          </div>

        </div>



      </div>

    </>


  );
}
