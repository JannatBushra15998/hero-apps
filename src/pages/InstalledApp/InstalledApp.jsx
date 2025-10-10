import React, { useEffect, useState } from 'react';
import { useLoaderData } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import { IoStar } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const InstalledApp = () => {
    const data = useLoaderData();
    const [sortOption, setSortOption] = useState("default");

    const [apps, setApps] = useState(
        data.filter(app => app.installed === true)
    );

    useEffect(() => {
        const installed = JSON.parse(localStorage.getItem("installedApps")) || [];
        setApps(installed);
    }, []);

    const handleSort = (e) => {
        const value = e.target.value
        setSortOption(value);

        let sorted = [...apps];
        if (value === "high") {
            sorted.sort((a, b) => b.size - a.size);
        }
        else if (value === "low") {
            sorted.sort((a, b) => a.size - b.size);
        }
        setApps(sorted);
    };

    const handleUninstall = (id) => {
        const updatedApps = apps.filter((app) => app.id !== id);
        setApps(updatedApps);
        localStorage.setItem("installedApps", JSON.stringify(updatedApps));

        const uninstalledApp = apps.find((app) => app.id === id);
        toast.info(`${uninstalledApp.title} has been uninstalled.`, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
        });
    };

    return (
        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10'>
            <ToastContainer/>
            <div className='text-center '>

                <h1 className='text-[#001931] font-bold text-4xl lg:text-5xl'>Your Installed Apps</h1>
                <p className='text-[#627382] lg:text-xl text-lg mt-5 mb-10'>Explore All Trending Apps on the Market developed by us</p>

            </div>

            <div className='flex justify-between mb-4 items-center'>

                <h3 className='font-semibold lg:text-2xl md:text-xl text-sm'>{apps.length} Apps Found</h3>

                {/* <label className="font-medium text-gray-700">Sort by:</label> */}
                <select
                    onChange={handleSort}
                    value={sortOption}
                    
                    className="select">
                    <option value="default" disabled>Sort By Size</option>
                    <option value="high">High-Low</option>
                    <option value="low">Low-High</option>

                </select>
            </div>

            <div className="space-y-4">
                {apps.length === 0 ? (
                    <p className="text-center text-xl text-gray-500 mt-10">
                        No Installed Apps Found
                    </p>
                ) : (
                    apps.map((app) => (
                        <div
                            key={app.id}
                            className="card bg-base-100 w-full shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between lg:p-5 py-4 px-3 items-center">
                                
                                <div className="flex lg:gap-5 gap-2 items-center">
                                    <figure>
                                        <img
                                            src={app.image}
                                            alt={app.title}
                                            className="lg:w-[80px] md:w-[60px] w-fit h-[30px] md:h-[60px] lg:h-[80px] rounded-xl object-cover"
                                        />
                                    </figure>

                                    <div className="flex flex-col ">

                                        <h2 className="card-title text-[#001931] lg:text-lg text-sm ">{app.title}</h2>

                                        <div className="flex lg:gap-6 md:gap-5 gap-4 text-sm text-[#627382] mt-2">

                                            <p className='flex justify-center items-center gap-1 text-[#2DAB70]'><FiDownload/> {app.downloads}</p>

                                            <p className='flex justify-center items-center gap-1 text-[#FF8811]'><IoStar/> {app.ratingAvg}</p>

                                            <p>{app.size} MB</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Uninstall Button */}
                                <div className="card-actions">
                                    <button
                                        onClick={() => handleUninstall(app.id)}
                                        className="btn lg:btn-md btn-sm  bg-[#00D390] hover:bg-[#00B87A] text-white lg:px-4 px-3 py-2 rounded-md font-semibold"
                                    >
                                        Uninstall
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

        </div>

    );
};

export default InstalledApp;