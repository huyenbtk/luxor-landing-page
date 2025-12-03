import Image from 'next/image';
import React from 'react';
import { Button } from 'shadcn/button';

export default function Header() {
    return (
        <div className="sticky top-0 left-0 z-50 mt-9">
            <div className="container">
                <div
                    className="w-full flex items-center justify-between rounded-full px-9 py-4 backdrop-blur-md"
                    style={{
                        background: 'linear-gradient(177deg, #273633 2.81%, rgba(19, 25, 24, 0.36) 176.93%)',
                    }}
                >
                    <Image src="/imgs/logo_icon.png" alt="logo" width={35} height={28} className="hidden mobile:block" />
                    <Image src="/imgs/logo.png" alt="logo" width={130} height={28} className="block mobile:hidden" />
                    <div className="flex items-center gap-16 mobile:hidden">
                        <p className="caption">Community</p>
                        <p className="caption">Docs</p>
                    </div>
                    <Button className="gradient">Launch app</Button>
                </div>
            </div>
        </div>
    );
}
