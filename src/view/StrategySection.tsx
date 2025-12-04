import Image from 'next/image';
import React from 'react';
import BoxBorderGradient from 'src/components/custom/BoxBorderGradient';

export default function StrategySection() {
    return (
        <div className="container overflow-y-hidden min-h-[calc(100svh-74px)] flex flex-col justify-center text-center py-[clamp(24px,6svh,96px)]">
            <div data-aos="fade-up">
                <h2>Explore The Strategy</h2>
                <h6 className="mt-4 max-w-[1000px] mx-auto">
                    Luxor is the Liquidity Management Protocol on Aptos, enabling LPs to maximize capital efficiency, reduce impermanent loss, and
                    automate liquidity strategies in real time.
                </h6>
            </div>
            <div className="grid grid-cols-3 mt-8 mobile:grid-cols-1 gap-6">
                <div data-aos="fade-up" data-aos-offset="100" data-aos-easing="ease-in-sine">
                    <BoxBorderGradient className="py-20 space-y-8 flex-col mobile:py-10 mobile:space-y-6">
                        <div className="rounded-full bg-primary w-30 h-30 flex items-center justify-center">
                            <Image src="/imgs/strategy1.png" alt="management" width={55} height={50} />
                        </div>
                        <h4>
                            Dual-Position
                            <br />
                            Management
                        </h4>
                    </BoxBorderGradient>
                </div>
                <div data-aos="fade-up" data-aos-offset="250" data-aos-easing="ease-in-sine">
                    <BoxBorderGradient className="py-20 space-y-8 flex-col mobile:py-10 mobile:space-y-6">
                        <div className="rounded-full bg-primary w-30 h-30 flex items-center justify-center">
                            <Image src="/imgs/strategy2.png" alt="module" width={54} height={50} />
                        </div>
                        <h4>
                            Automation
                            <br />
                            Modules
                        </h4>
                    </BoxBorderGradient>
                </div>
                <div data-aos="fade-up" data-aos-offset="400" data-aos-easing="ease-in-sine">
                    <BoxBorderGradient className="py-20 space-y-8 flex-col mobile:py-10 mobile:space-y-6">
                        <div className="rounded-full bg-primary w-30 h-30 flex items-center justify-center">
                            <Image src="/imgs/strategy3.png" alt="backtest" width={62} height={50} />
                        </div>
                        <h4>
                            Simulation-Based
                            <br />
                            Backtesting
                        </h4>
                    </BoxBorderGradient>
                </div>
            </div>
        </div>
    );
}
