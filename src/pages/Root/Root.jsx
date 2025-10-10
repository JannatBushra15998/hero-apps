import React from 'react';
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';
import { Outlet, useNavigation } from 'react-router-dom';
import { PropagateLoader } from 'react-spinners';

const Root = () => {
    const navigation = useNavigation();

    return (
        <div className='max-w-[1600px] mx-auto bg-gray-100 min-h-screen flex flex-col'>
            <Navbar />
            
            {navigation.state === 'loading' ? (
                <div className="flex justify-center items-center flex-1">
                    <PropagateLoader color="#36d7b7" loading={true} size={15} />
                </div>
            ) : (
                <div className="flex-1">
                    <Outlet />
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Root;
