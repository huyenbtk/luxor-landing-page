import Image from 'next/image';
import React from 'react';
import { Button } from 'shadcn/button';
import ButtonGradient from 'src/components/custom/ButtonGradient';

export default function HeroSection() {
    return (
        <div className="min-h-[calc(100svh-110px)] relative overflow-x-hidden flex flex-col justify-center py-[clamp(24px,6svh,96px)]">
            <div className="container">
                <h1>Automating Liquidity</h1>
                <h1>Amplifying Yield on Aptos</h1>
                <h5 className="font-normal w-[60%] mt-4 mobile:w-full">
                    Smart Liquidity Provision on Aptos - Adaptive on-chain liquidity that maximizes yield and minimizes risk
                </h5>
                <div className="flex items-center gap-4 mt-15 mobile:mt-8">
                    <Button className="gradient w-53 mobile:hidden" size="lg">
                        Enter App
                    </Button>
                    <Button className="gradient hidden mobile:block">Enter App</Button>
                    <ButtonGradient className="h-16 w-53 mobile:h-10.5 mobile:w-fit mobile:text-[16px]">Learn More</ButtonGradient>
                </div>
            </div>
            <Image
                src="/imgs/chart.png"
                alt="chart"
                width={1250}
                height={600}
                className="absolute bottom-[5%] right-[50%] desktop:translate-x-[60%] translate-x-[50%]"
            />
        </div>
    );
}
