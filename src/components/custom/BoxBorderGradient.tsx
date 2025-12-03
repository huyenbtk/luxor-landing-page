import React from 'react';
import { cn } from 'src/lib/utils';

export default function BoxBorderGradient({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div
            style={{
                background: 'linear-gradient(90deg, #87F5CE 0%, #41BDC7 119.32%)',
                borderRadius: '8px',
                padding: '1px',
            }}
        >
            <div className={cn('h-full flex items-center justify-center bg-background', className)} style={{ borderRadius: '7px' }}>
                {children}
            </div>
        </div>
    );
}
