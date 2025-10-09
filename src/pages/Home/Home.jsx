import React from 'react';
import Banner from '../../components/Banner/banner';
import Apps from '../Apps/Apps';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    console.log(data)
    return (
        <div className=''>
            <Banner></Banner>
            <Apps data={data}></Apps>
        </div>
    );
};

export default Home;