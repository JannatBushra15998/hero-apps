import React from 'react';
import gPlayImg from '../../assets/Group (2).png'
import appStoreImg from '../../assets/fi_5977575.png'
import heroImg from '../../assets/hero.png'

const Banner = () => {
    return (
        <div className='lg:mt-20 md:mt-15 mt-10' >
            <div className='flex flex-col justify-center items-center'>
                <h1 className='lg:text-7xl md:text-5xl text-3xl  lg:w-[570px] md:w-[400px] w-[250px] text-center font-bold'>We Build <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-black'>Productive</span>  Apps</h1>
                <p className='text-center lg:text-xl md:text-lg text-sm text-[#627382] mt-4 mb-10 md:px-8 px-5'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='flex gap-5'>
                    <a href='https://play.google.com' className="btn btn-ghost border-1 border-gray-300">
                        <img className='w-6 h-6' src={gPlayImg} alt="" />
                        Google Play</a>

                    <a href='https://apps.apple.com' className="btn btn-ghost border-1 border-gray-300">
                        <img className='w-6 h-6' src={appStoreImg} alt="" />
                        App Store</a>
                </div>
            </div>

            <div className='mt-10'>

                <img className='lg:max-w-[700px] w-fit px-5 mx-auto' src={heroImg} alt="" />

                <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex flex-col justify-center items-center text-white lg:p-20 md:p-15 py-10 px-5'>
                    <h3 className='font-bold lg:text-5xl text-3xl text-center lg:mb-10 mb-7'>Trusted by Millions, Built for You</h3>
                    <div className='flex justify-center lg:gap-35 md:gap-20 gap-5 text-center'>
                        <div className='flex flex-col justify-center items-center'>
                            <p className='lg:text-[16px] md:text-sm text-xs'>Total Downloads</p>
                            <h1 className='font-extrabold lg:text-[64px] text-4xl my-3'>29.6M</h1>
                            <p className='lg:text-[16px] md:text-sm text-xs'>21% more than last month</p>
                        </div>
                        <div className='flex flex-col justify-center items-center'>
                            <p className='lg:text-[16px] md:text-sm text-xs'>Total Reviews</p>
                            <h1 className='font-extrabold lg:text-[64px] text-4xl my-3'>906K</h1>
                            <p className='lg:text-[16px] md:text-sm text-xs'>46% more than last month</p>
                        </div>
                        <div className='flex flex-col justify-center items-center'>
                            <p className='lg:text-[16px] md:text-sm text-xs'>Active Apps</p>
                            <h1 className='font-extrabold lg:text-[64px] text-4xl my-3'>132+</h1>
                            <p className='lg:text-[16px] md:text-sm text-xs'>31 more will Launch</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;