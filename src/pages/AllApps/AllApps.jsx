import React, { useEffect, useState } from 'react';
import { useLoaderData, useNavigate} from "react-router-dom";
import AllApp from '../AllApp/AllApp';
import { PropagateLoader } from 'react-spinners';

const AllApps = () => {
    const data = useLoaderData();
    const [search, setSearch] = useState("");
    const [filteredApps, setFilteredApps] = useState(data);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    useEffect(() => {
        setLoading(true);

        const delaySearch = setTimeout(() => {
            const filtered = data.filter(app =>
                app.title.toLowerCase().includes(search.toLowerCase())
            );
            setFilteredApps(filtered);

            if(search && filtered.length === 0) {
            navigate("/appNotFound");
        }

        setLoading(false);
    }, 300);

        return () => clearTimeout(delaySearch);
    }, [search, data, navigate]);

    return (
        <div className='max-w-[1600px] mx-auto lg:px-[80px] md:px-8 px-5 lg:mt-20 md:mt-15 mt-10'>
            <div className='text-center'>
                <h1 className='text-[#001931] font-bold text-4xl lg:text-5xl'>Our All Applications</h1>
                <p className='text-[#627382] lg:text-xl text-lg mt-5 mb-10'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>

            <div>
                <div className='flex justify-between mb-4 items-center'>
                    <h3 className='font-semibold lg:text-2xl md:text-xl text-sm'>({filteredApps.length}) Apps Found</h3>

                    <div>
                        <label className="input">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <path d="m21 21-4.3-4.3"></path>
                                </g>
                            </svg>
                            <input 
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)} 
                                placeholder="Search Apps" 
                            />
                        </label>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center mt-10">
                        <PropagateLoader color="#36d7b7" loading={true} size={15} />
                    </div>
                ) : filteredApps.length > 0 ? (
                    <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 lg:gap-5 gap-2'>
                        {filteredApps.map((perApp) => (
                            <AllApp key={perApp.id} perApp={perApp} />
                        ))}
                    </div>
                ) : (
                    <p className='text-center text-[#627382] mt-10 text-xl'>No App Found</p>
                )}
            </div>
        </div>
    );
};

export default AllApps;
