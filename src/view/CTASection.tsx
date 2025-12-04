import React from 'react';
import { Button } from 'shadcn/button';

export default function CTASection() {
    return (
        <div className="container min-h-[calc(100svh-74px)] flex flex-col justify-center py-[clamp(24px,6svh,96px)]">
            <div
                style={{
                    height: '500px',
                    background: 'linear-gradient(180deg, rgba(140, 248, 210, 0) 0%, #41BDC7 100%)',
                    padding: '1px',
                    borderRadius: '8px',
                }}
            >
                <div
                    style={{
                        backgroundImage: `url(/imgs/banner.png)`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        width: '100%',
                        height: '100%',
                        borderRadius: '7px',
                        backgroundBlendMode: 'multiply',
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    }}
                >
                    <div
                        style={{
                            background: 'linear-gradient(180deg, rgba(7, 7, 7, 0) 0%, rgba(0, 0, 0, 0.2) 100%)',
                            width: '100%',
                            height: '100%',
                            borderRadius: '7px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                        }}
                    >
                        <h2 className="mobile:max-w-[300px]">The Smartest Way to Deploy Liquidity</h2>
                        <h3 className="mt-4 mobile:mt-2 mobile:max-w-[350px]">Unlock optimized, automated, and intelligent liquidity</h3>
                        <Button className="gradient w-53 mt-8 mobile:hidden" size="lg">
                            Enter app
                        </Button>
                        <Button className="gradient mobile:block hidden mt-8">Enter app</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
