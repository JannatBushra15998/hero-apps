import React from 'react';
import { IoStar } from "react-icons/io5";
import { FiDownload } from "react-icons/fi";
import { Link } from 'react-router';

const App = ({ singleApp }) => {

    const{title, downloads, ratingAvg, image, id}=singleApp

    return (
        <Link to={`/appDetails/${id}`}>
            <div className="card w-full rounded-sm bg-base-100  shadow-md ">
                <figure>
                    <img className=' px-2 pt-4 rounded-lg w-full md:h-[330px] h-[150px]'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body !py-2 px-2">
                    <h2 className="card-title lg:text-xl md:text-lg text-sm my-1 whitespace-nowrap overflow-hidden ">
                        {title}</h2>
            
                    <div className="card-actions justify-between font-medium">
                        <div className="text-[#00D390] btn btn-sm bg-[#F1F5E8] border-0"><FiDownload />{downloads}</div>
                        <div className="text-[#FF8811] btn btn-sm bg-[#FFF0E1] border-0 flex justify-center items-center"><IoStar />{ratingAvg}</div>
                    </div>
                </div>
            </div>
        </Link>
        
    );
};

export default App;