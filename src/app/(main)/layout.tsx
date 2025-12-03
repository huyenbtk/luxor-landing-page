import React from 'react';
import Layout from 'src/layout';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return <Layout>{children}</Layout>;
}
