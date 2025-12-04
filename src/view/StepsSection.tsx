import React from 'react';

const steps = [
    {
        title: 'Create Position & Deposit',
        content: 'Add liquidity and start earning immediately with no complex setup.',
    },
    {
        title: 'Auto - manage',
        content: 'Luxor automatically places, adjusts, and rebalances your liquidity into optimal ranges.',
    },
    {
        title: 'Earn Fee',
        content: 'Earn higher, more stable returns through automated strategies.',
    },
];
export default function StepsSection() {
    return (
        <div className="container min-h-[calc(100svh-74px)] flex flex-col justify-center py-[clamp(24px,6svh,96px)]">
            <h2 className="text-center" data-aos="fade-up">
                Smart Liquidity, Simple Steps
            </h2>
            <div className="grid grid-cols-3 mobile:grid-cols-1 tablet:grid-cols-2 gap-6 mt-8">
                {steps.map((step, index) => (
                    <div
                        data-aos="fade-up"
                        data-aos-offset={index * 200}
                        data-aos-easing="ease-in-sine"
                        key={index}
                        className="bg-[#1C2726] flex-col items-start justify-start desktop:space-y-4 space-y-2 p-10 desktop:py-15 border rounded-md"
                    >
                        <div>
                            <h1
                                style={{
                                    background: 'linear-gradient(180deg, #8CF8D2 25.38%, rgba(65, 189, 199, 0.00) 79.31%)',
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                {index + 1}
                            </h1>
                            <h5>{step.title}</h5>
                        </div>
                        <p>{step.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
