import { Home, User, Bell, Settings, LogOut, Search } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '../../contexts/AuthContext';

const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${isActive
                ? 'bg-indigo-500/10 text-indigo-400 font-semibold'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`
        }
    >
        <Icon size={24} />
        <span className="text-lg">{label}</span>
    </NavLink>
);

export const Sidebar = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/login');
    };

    return (
        <aside className="hidden md:flex flex-col w-[280px] h-screen sticky top-0 border-r border-slate-800 p-6 bg-slate-900/50 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-10 px-2">
                <img
                    src="/tribe-logo.png"
                    alt="Tribe Logo"
                    className="w-12 h-12 object-contain drop-shadow-lg"
                />
                <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Tribe
                </h1>
            </div>

            <nav className="flex flex-col gap-2 flex-1">
                <NavItem to="/" icon={Home} label="Home" />
                <NavItem to="/explore" icon={Search} label="Explore" />
                <NavItem to="/notifications" icon={Bell} label="Notifications" />
                <NavItem to="/profile" icon={User} label="Profile" />
                <NavItem to="/settings" icon={Settings} label="Settings" />

                <div className="mt-8">
                    <Button className="w-full py-3 text-lg shadow-indigo-500/25">
                        Post
                    </Button>
                </div>
            </nav>

            <div className="mt-auto pt-6 border-t border-slate-800">
                <button onClick={handleLogout} className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-slate-800 transition-colors text-left group">
                    <Avatar size="md" alt={user?.email} />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-200 group-hover:text-white truncate">
                            {user?.user_metadata?.username || user?.email?.split('@')[0] || 'User'}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    </div>
                    <LogOut size={18} className="text-slate-500 group-hover:text-red-400" />
                </button>
            </div>
        </aside>
    );
};
