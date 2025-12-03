import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const community = [
    {
        title: 'Twitter',
        link: '/',
    },
    {
        title: 'Telegram',
        link: '/',
    },
    {
        title: 'Discord',
        link: '/',
    },
];

const docs = [
    {
        title: 'User Docs',
        link: '/',
    },
    {
        title: 'Technical Docs',
        link: '/',
    },
    {
        title: 'Legal',
        link: '/',
    },
    {
        title: 'Brand Assets',
        link: '/',
    },
];

const security = [
    {
        title: 'Audits',
        link: '/',
    },
    {
        title: 'Bug Bounty',
        link: '/',
    },
    {
        title: 'Term of use',
        link: '/',
    },
    {
        title: 'Privacy Policy',
        link: '/',
    },
];

export default function Footer() {
    return (
        <div className="container">
            <div className="py-15 mobile:py-8 flex mobile:flex-col mobile:gap-8 items-stretch justify-between">
                <div className="flex flex-col justify-between">
                    <Image src="/imgs/logo.png" alt="logo" width={212} height={46} />
                    <p className="mobile:hidden">© 2025 Luxor</p>
                </div>
                <div className="flex items-start justify-between desktop:gap-30 tablet:gap-10">
                    <div className="space-y-4 mobile:space-y-2">
                        <p>Community</p>
                        {community.map((item) => (
                            <p key={item.title} className="link">
                                <Link href={item.link}>{item.title}</Link>
                            </p>
                        ))}
                    </div>
                    <div className="space-y-4 mobile:space-y-2">
                        <p>Documentation</p>
                        {docs.map((item) => (
                            <p key={item.title} className="link">
                                <Link href={item.link}>{item.title}</Link>
                            </p>
                        ))}
                    </div>
                    <div className="space-y-4 mobile:space-y-2">
                        <p>Security</p>
                        {security.map((item) => (
                            <p key={item.title} className="link">
                                <Link href={item.link}>{item.title}</Link>
                            </p>
                        ))}
                    </div>
                </div>
                <p className="hidden mobile:block">© 2025 Luxor</p>
            </div>
        </div>
    );
}
