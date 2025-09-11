import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './New folder/navbar';
import Home from './New folder/home';
import About from './New folder/about';
import Terms from './New folder/terms';
import Contact from './New folder/contact';
import TestSideNav from './New folder/TestSideNav';
import PrivacyPolicy from './New folder/privacy';
import CookiePolicy from './New folder/cookie';

function Page() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/terms' element={<Terms />} />
        <Route path='/privacy' element={<PrivacyPolicy />} />
        <Route path='/cookie' element={<CookiePolicy />} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/products' element={<About/>} />
        <Route path='/test-sidenav' element={<TestSideNav />} />
      </Routes>
    </>  
  );
}

export default Page;
