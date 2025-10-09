import React from 'react';
import { useLoaderData } from "react-router-dom";
import AllApp from '../AllApp/AllApp';

const AllApps = () => {

    const data = useLoaderData();

    return (
        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10'>

            <div className='text-center '>

                <h1 className='text-[#001931] font-bold text-5xl'>Our All Applications</h1>
                <p className='text-[#627382] text-xl mt-5 mb-10'>Explore All Apps on the Market developed by us. We code for Millions</p>

            </div>

            <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-5'>
                {
                    data.map((perApp) => <AllApp key={perApp.id} perApp={perApp}></AllApp>)
                }
            </div>
        </div>

    );
};

export default AllApps;