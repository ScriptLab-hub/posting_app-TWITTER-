import { Home, Search, Bell, Mail, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const MobileNavItem = ({ to, icon: Icon }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center justify-center p-3 rounded-xl transition-colors ${isActive ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400'
            }`
        }
    >
        <Icon size={24} />
    </NavLink>
);

export const MobileNav = () => {
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-xl border-t border-slate-800 px-6 py-2 flex justify-between items-center z-50">
            <MobileNavItem to="/" icon={Home} />
            <MobileNavItem to="/explore" icon={Search} />
            <MobileNavItem to="/notifications" icon={Bell} />
            <MobileNavItem to="/messages" icon={Mail} />
            <MobileNavItem to="/profile" icon={User} />
        </div>
    );
};
