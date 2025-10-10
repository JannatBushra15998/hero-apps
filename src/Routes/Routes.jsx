import React, { Component } from 'react';

import { createBrowserRouter } from "react-router-dom";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import AllApps from '../pages/AllApps/AllApps';
import AppDetails from '../pages/AppDetails/AppDetails';
import InstalledApp from '../pages/InstalledApp/InstalledApp';
import AppNotFound from '../pages/AppNotFound/AppNotFound';


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: () => fetch('/apps8.json'),
                path: "/",
                Component: Home
            },
            {
                path:'/appDetails/:id',
                 loader: () => fetch('/apps8.json'),
                Component: AppDetails
            },
            {
                path: "/Apps",
                loader: () => fetch('/appsData.json'),
                Component: AllApps
            },
            {
                path:'/appDetails/:id',
                 loader: () => fetch('/appsData.json'),
                Component: AppDetails
            },
            {
                path:'/installation',
                 loader: () => fetch('/appsData.json'),
                Component: InstalledApp
            },
            {
                path: '/appNotFound',
                Component: AppNotFound
            },
            { 
                path: "*", 
                Component: ErrorPage
            }
        ]
    }

]);

