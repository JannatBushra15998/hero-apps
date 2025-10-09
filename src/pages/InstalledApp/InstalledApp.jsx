import React from 'react';
import { useLoaderData } from "react-router-dom";

const InstalledApp = () => {
    const data = useLoaderData();
    console.log(data)

    return (
        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10'>
            <div className='text-center '>

                <h1 className='text-[#001931] font-bold text-5xl'>Your Installed Apps</h1>
                <p className='text-[#627382] text-xl mt-5 mb-10'>Explore All Trending Apps on the Market developed by us</p>

            </div>
        </div>
    );
};

export default InstalledApp;