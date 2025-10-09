import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const AppDetails = () => {
    const {id} = useParams();
    const appId = parseInt(id)
    const data =useLoaderData();
    const singleApp = data.find(app=>app.id === appId)
    
    const{image, title,companyName,ratingAvg,reviews,size,downloads} = singleApp

    return (
        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10'>
            <img 
            className=' px-4 pt-4 rounded-lg w-[330px] md:h-[330px]' 
            src={image} alt="" />
        </div>
    );
};

export default AppDetails;