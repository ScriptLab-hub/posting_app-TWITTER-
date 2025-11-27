import { Moon, Sun, Bell, Lock, User, Palette } from 'lucide-react';
import { useState } from 'react';

const SettingItem = ({ icon: Icon, title, description, children }) => (
    <div className="p-4 border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
        <div className="flex items-start gap-4">
            <div className="p-2 bg-indigo-500/10 rounded-full text-indigo-400">
                <Icon size={20} />
            </div>
            <div className="flex-1">
                <h3 className="font-semibold text-slate-200">{title}</h3>
                <p className="text-sm text-slate-500 mt-1">{description}</p>
                {children && <div className="mt-3">{children}</div>}
            </div>
        </div>
    </div>
);

export const Settings = () => {
    const [darkMode, setDarkMode] = useState(true);
    const [notifications, setNotifications] = useState(true);

    return (
        <div className="min-h-screen pb-20 md:pb-0">
            <div className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4">
                <div className="flex items-center gap-3">
                    <img
                        src="/tribe-logo.png"
                        alt="Tribe"
                        className="w-8 h-8 object-contain md:hidden"
                    />
                    <h1 className="text-xl font-bold text-slate-50">Settings</h1>
                </div>
            </div>

            <div className="max-w-2xl">
                <div className="p-4 border-b border-slate-800">
                    <h2 className="text-lg font-bold text-slate-300">Appearance</h2>
                </div>

                <SettingItem
                    icon={darkMode ? Moon : Sun}
                    title="Dark Mode"
                    description="Toggle between light and dark theme"
                >
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-slate-700'
                            }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'
                                }`}
                        />
                    </button>
                </SettingItem>

                <SettingItem
                    icon={Palette}
                    title="Theme Color"
                    description="Customize your accent color"
                >
                    <div className="flex gap-2">
                        {['bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-blue-500', 'bg-green-500'].map((color) => (
                            <button
                                key={color}
                                className={`w-8 h-8 rounded-full ${color} hover:scale-110 transition-transform`}
                            />
                        ))}
                    </div>
                </SettingItem>

                <div className="p-4 border-b border-slate-800 mt-6">
                    <h2 className="text-lg font-bold text-slate-300">Notifications</h2>
                </div>

                <SettingItem
                    icon={Bell}
                    title="Push Notifications"
                    description="Receive notifications about your activity"
                >
                    <button
                        onClick={() => setNotifications(!notifications)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications ? 'bg-indigo-600' : 'bg-slate-700'
                            }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'
                                }`}
                        />
                    </button>
                </SettingItem>

                <div className="p-4 border-b border-slate-800 mt-6">
                    <h2 className="text-lg font-bold text-slate-300">Account</h2>
                </div>

                <SettingItem
                    icon={User}
                    title="Profile Settings"
                    description="Update your profile information"
                />

                <SettingItem
                    icon={Lock}
                    title="Privacy & Security"
                    description="Manage your privacy settings and security"
                />
            </div>
        </div>
    );
};
