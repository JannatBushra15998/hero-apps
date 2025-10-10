import React from 'react';
import { createBrowserRouter } from "react-router-dom";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import AllApps from '../pages/AllApps/AllApps';
import AppDetails from '../pages/AppDetails/AppDetails';
import InstalledApp from '../pages/InstalledApp/InstalledApp';
import AppNotFound from '../pages/AppNotFound/AppNotFound';


const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                path: "/",
                loader: async () => {
                    await delay(500); // simulate loading
                    const res = await fetch('/apps8.json');
                    return res.json();
                },
                Component: Home
            },
            {
                path: '/appDetails/:id',
                loader: async ({ params }) => {
                    await delay(500);
                    const res = await fetch('/appsData.json');
                    const apps = await res.json();
                    const app = apps.find(a => a.id === parseInt(params.id));
                    return app;
                },
                Component: AppDetails
            },
            {
                path: "/Apps",
                loader: async () => {
                    await delay(500);
                    const res = await fetch('/appsData.json');
                    return res.json();
                },
                Component: AllApps
            },
            {
                path: '/installation',
                loader: async () => {
                    await delay(500);
                    const res = await fetch('/appsData.json');
                    return res.json();
                },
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

