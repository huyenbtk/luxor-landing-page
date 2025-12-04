'use client';
import React, { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import ScrollToTopBtn from './ScrollToTopBtn';
import Aos from 'aos';

export default function Layout({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        Aos.init({ duration: 1000 });
    }, []);
    return (
        <div>
            <Header />
            <div>{children}</div>
            <Footer />
            <ScrollToTopBtn />
        </div>
    );
}
