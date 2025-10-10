import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { MdRateReview } from "react-icons/md";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import RatingsChart from '../RatingsChart/RatingsChart';



const AppDetails = () => {
    const { id } = useParams();
    const appId = parseInt(id)
    const singleApp = useLoaderData();

    const { image, title, companyName, ratingAvg, reviews, size, downloads, ratings, description } = singleApp;

    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        const installedApps = JSON.parse(localStorage.getItem('installedApps')) || [];
        const installed = installedApps.find(app => app.id === appId);
        if (installed) setIsInstalled(true)
    }, [appId]);

    const handleInstall = () => {
        if (!isInstalled) {
            const installedApps = JSON.parse(localStorage.getItem('installedApps')) || [];
            installedApps.push(singleApp);
            localStorage.setItem('installedApps', JSON.stringify(installedApps));
            setIsInstalled(true);

            toast.success(`${title} installed successfully! 🎉`, {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "colored",
            });
        }
    };

    return (

        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10'>

            <div className=' flex md:flex-row flex-col justify-between lg:items-center md:items-center items-start gap-5'>

                <div className=''>
                    <img
                        className=' px-4 pt-4 rounded-lg lg:w-[330px] md:w-[250px] md:h-[230px] w-[150px] h-[150px] lg:h-[320px]'
                        src={image} alt="" />
                </div>

                <div className='lg:flex-1'>
                    <div>
                        <h1 className='font-bold lg:text-[32px] md:text-2xl text-xl text-[#001931] mb-2'>{title}</h1>

                        <p className='text-[#627382] lg:text-[20px] text-sm'>Developed by <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-semibold'>{companyName}</span></p>
                    </div>

                    <div className='border-t-1 border-[#001931] opacity-20 lg:my-8 my-4'></div>

                    <div className='grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 lg:gap-0 gap-5'>
                        <div>
                            <div className='lg:text-3xl text-2xl text-[#2DAB70]' ><FiDownload />
                            </div>
                            <p className='opacity-80 mt-2 text-[#001931]'>Downloads</p>
                            <h1 className='font-extrabold lg:text-[40px] md:text-4xl text-3xl text-[#001931]'>{downloads}</h1>
                        </div>
                        <div>
                            <div className='lg:text-3xl text-2xl text-[#FF8811]'><FaStar /></div>
                            <p className='opacity-80 mt-2 text-[#001931]'>Average Ratings</p>
                            <h1 className='font-extrabold lg:text-[40px] md:text-4xl text-3xl text-[#001931]'>{ratingAvg}</h1>
                        </div>
                        <div>
                            <div className='lg:text-3xl  text-2xl text-[#632EE3]'><MdRateReview /></div>
                            <p className='opacity-80 mt-2 text-[#001931]'>Total Reviews</p>
                            <h1 className='font-extrabold lg:text-[40px] md:text-4xl text-3xl text-[#001931]'>{reviews}</h1>
                        </div>
                    </div>

                    <button
                        onClick={handleInstall}
                        className='btn lg:btn-xl btn-lg rounded-sm font-semibold text-[20px] text-white bg-[#00D390] mt-4'>{isInstalled ? 'Installed' : `Install Now (${size} MB)`}</button>
                </div>
                <ToastContainer />
            </div>

            <div className='border-t-1 border-[#001931] opacity-20 lg:my-8 my-4'></div>

            <RatingsChart ratings={ratings}></RatingsChart>

            <div className='border-t-1 border-[#001931] opacity-20 my-10'></div>

            <div>
                <h3 className='font-semibold text-2xl text-[#001931] mb-4'>Description</h3>
                <p className='lg:text-xl md:text-lg text-sm text-[#627382]'>{description}</p>
            </div>
        </div>

    );
};

export default AppDetails;