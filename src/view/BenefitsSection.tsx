import React from 'react';

const benefits = [
    {
        title: 'Higher, More Stable Returns',
        content: 'Your liquidity is always deployed in optimized ranges, auto-rebalanced, and auto-compounded.',
    },
    {
        title: 'Zero Manual Management',
        content: 'Luxor automates everything - from providing liquidity to exiting and redeploying.',
    },
    {
        title: 'Reduced Impermanent Loss',
        content: 'Dual-position strategies minimize IL, protecting your capital even during high volatility.',
    },
    {
        title: 'Data-Driven Decisions',
        content: 'On-chain backtesting and simulations can preview performance, validate strategies.',
    },
];

export default function BenefitsSection() {
    return (
        <div className="container min-h-[calc(100svh-74px)] flex flex-col justify-center space-y-8 py-[clamp(24px,6svh,96px)]">
            <h2 className="text-center" data-aos="fade-up">
                User Benefits
            </h2>
            <div className="grid grid-cols-2 mobile:grid-cols-1 gap-6">
                {benefits.map((benefit, index) => (
                    <div
                        data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
                        key={index}
                        style={{
                            background: 'linear-gradient(180deg, #141D1B 0%, #070707 100%), #070707',
                            boxShadow: '0px -5px 4px 0px #87F5CE33 inset',
                            borderRadius: '8px',
                        }}
                        className="desktop:space-y-5 desktop:px-20 p-10 space-y-3"
                    >
                        <div className="space-y-2">
                            <h4 className="text-primary font-extrabold">{benefit.title}</h4>
                            <div style={{ height: '1px', background: 'linear-gradient(90deg, #87F5CE 0%, rgba(65, 189, 199, 0) 100%)' }}></div>
                        </div>
                        <h6>{benefit.content}</h6>
                    </div>
                ))}
            </div>
        </div>
    );
}
