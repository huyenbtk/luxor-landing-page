import React from 'react';
import { cn } from 'src/lib/utils';

export default function ButtonGradient({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div
            style={{
                width: 'fit-content',
                background: 'linear-gradient(90deg, #87F5CE 0%, #41BDC7 119.32%)',
                borderRadius: '8px',
                padding: '1px',
                cursor: 'pointer',
            }}
        >
            <div
                className={cn('hover:brightness-110 flex items-center justify-center gap-1 text-[24px] font-semibold px-4 py-2.5', className)}
                style={{ background: '#141B1B', borderRadius: '7px' }}
            >
                {children}
            </div>
        </div>
    );
}
