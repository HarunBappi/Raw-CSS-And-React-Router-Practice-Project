import React from 'react';
import Header from './Components/Header/Header';
import { Outlet } from 'react-router';
import Footer from './Components/Footer/Footer';
import Sidebar from './Components/Sidebar/Sidebar';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <div className='flex content'>
                <Sidebar></Sidebar>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;