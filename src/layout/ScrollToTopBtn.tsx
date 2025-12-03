'use client';
import { ArrowUp } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Button } from 'shadcn/button';

export default function ScrollToTopBtn() {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        window.addEventListener('scroll', () => {
            setIsVisible(window.scrollY > 100);
        });
    }, []);
    return (
        <div className="fixed bottom-4 right-4 z-50">
            {isVisible && (
                <Button variant="outline" size="icon" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <ArrowUp className="text-primary" />
                </Button>
            )}
        </div>
    );
}
