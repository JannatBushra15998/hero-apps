import React from 'react';
import App from '../App/App';
import { useNavigate } from 'react-router-dom';

const Apps = ({ data }) => {

    const navigate = useNavigate();
    
    return (
        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10'>

            <div className='text-center '>

                <h1 className='text-[#001931] font-bold text-4xl lg:text-5xl'>Trending Apps</h1>
                <p className='text-[#627382] text-lg lg:text-xl mt-5 mb-10'>Explore All Trending Apps on the Market developed by us</p>

            </div>

            <div className='grid lg:grid-cols-4 grid-cols-2 lg:gap-5 gap-2'>
                {
                    data.map((singleApp) => <App key={singleApp.id} singleApp={singleApp}></App>)
                }
            </div>

            <div className='flex justify-center items-center mt-10'>
                <button onClick={() => navigate('/Apps')} className="btn btn-primary bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-0">Show All</button>
            </div>
        </div>
    );
};

export default Apps;