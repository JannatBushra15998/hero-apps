import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { MdRateReview } from "react-icons/md";

const AppDetails = () => {
    const { id } = useParams();
    const appId = parseInt(id)
    const data = useLoaderData();
    const singleApp = data.find(app => app.id === appId)

    const { image, title, companyName, ratingAvg, reviews, size, downloads } = singleApp

    return (
        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10 flex md:flex-row flex-col justify-between items-center gap-5'>

            <div className=''>
                <img
                    className=' px-4 pt-4 rounded-lg w-[330px] h-[330px]'
                    src={image} alt="" />
            </div>

            <div className='flex-1'>
                <div>
                    <h1 className='font-bold text-[32px] text-[#001931] mb-2'>{title}</h1>

                    <p className='text-[#627382] text-[20px]'>Developed by <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-semibold'>{companyName}</span></p>
                </div>

                <div className='border-t-1 border-[#001931] opacity-20 my-8'></div>

                <div className='grid lg:grid-cols-6 md:grid-cols-5 grid-cols-3'>
                    <div>
                        <div className='text-3xl text-[#2DAB70]' ><FiDownload />
                        </div>
                        <p className='opacity-80 mt-2 text-[#001931]'>Downloads</p>
                        <h1 className='font-extrabold text-[40px] text-[#001931]'>{downloads}</h1>
                    </div>
                    <div>
                        <div className='text-3xl text-[#FF8811]'><FaStar c /></div>
                        <p className='opacity-80 mt-2 text-[#001931]'>Average Ratings</p>
                        <h1 className='font-extrabold text-[40px] text-[#001931]'>{ratingAvg}</h1>
                    </div>
                    <div>
                        <div className='text-3xl text-[#632EE3]'><MdRateReview /></div>
                        <p className='opacity-80 mt-2 text-[#001931]'>Total Reviews</p>
                        <h1 className='font-extrabold text-[40px] text-[#001931]'>{reviews}</h1>
                    </div>
                </div>

                <button className='btn btn-xl rounded-sm font-semibold text-[20px] text-white bg-[#00D390] mt-2'>Install Now ({size} MB)</button>
            </div>
        </div>
    );
};

export default AppDetails;