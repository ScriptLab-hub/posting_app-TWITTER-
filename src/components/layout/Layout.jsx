import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { RightBar } from './RightBar';
import { MobileNav } from './MobileNav';

export const Layout = () => {
    return (
        <div className="min-h-screen bg-slate-900 text-slate-50 flex justify-center">
            {/* Left Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 max-w-[600px] w-full border-r border-slate-800 min-h-screen pb-20 md:pb-0">
                <Outlet />
            </main>

            {/* Right Sidebar */}
            <RightBar />

            {/* Mobile Navigation */}
            <MobileNav />
        </div>
    );
};
