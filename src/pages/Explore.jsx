import { useState } from 'react';
import { Search, TrendingUp, Hash } from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';

export const Explore = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('trending');

    const trendingTopics = [
        { tag: '#Tribe', posts: '2.5k', trend: '+125%' },
        { tag: '#WebDesign', posts: '12k', trend: '+45%' },
        { tag: '#ReactJS', posts: '8.4k', trend: '+89%' },
        { tag: '#TailwindCSS', posts: '5.2k', trend: '+67%' },
        { tag: '#JavaScript', posts: '15k', trend: '+34%' },
    ];

    const suggestedUsers = [
        {
            id: 1,
            username: 'sarah_codes',
            full_name: 'Sarah Williams',
            avatar_url: 'https://i.pravatar.cc/150?u=sarah',
            bio: 'Frontend Developer | React enthusiast',
        },
        {
            id: 2,
            username: 'mike_coffee',
            full_name: 'Mike Chen',
            avatar_url: 'https://i.pravatar.cc/150?u=mike',
            bio: 'Full Stack Developer | Coffee lover',
        },
        {
            id: 3,
            username: 'alex_dev',
            full_name: 'Alex Johnson',
            avatar_url: 'https://i.pravatar.cc/150?u=alex',
            bio: 'UI/UX Designer & Developer',
        },
    ];

    return (
        <div className="min-h-screen pb-20 md:pb-0">
            <div className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4">
                <div className="flex items-center gap-3 mb-3">
                    <img
                        src="/tribe-logo.png"
                        alt="Tribe"
                        className="w-8 h-8 object-contain md:hidden"
                    />
                </div>
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search Tribe"
                        className="w-full bg-slate-800 text-slate-200 pl-12 pr-4 py-3 rounded-full border border-transparent focus:border-indigo-500 focus:bg-slate-900 focus:outline-none transition-all"
                    />
                </div>
            </div>

            <div className="flex border-b border-slate-800">
                {[
                    { id: 'trending', label: 'Trending', icon: TrendingUp },
                    { id: 'people', label: 'People', icon: Hash },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 py-4 text-sm font-medium hover:bg-slate-800/50 transition-colors relative flex items-center justify-center gap-2 ${activeTab === tab.id ? 'text-slate-50' : 'text-slate-500'
                            }`}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                        {activeTab === tab.id && (
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-full mx-4" />
                        )}
                    </button>
                ))}
            </div>

            {activeTab === 'trending' && (
                <div className="p-4">
                    <h2 className="text-lg font-bold text-slate-200 mb-4">Trending Topics</h2>
                    <div className="flex flex-col gap-3">
                        {trendingTopics.map((topic, i) => (
                            <div
                                key={i}
                                className="p-4 bg-slate-800/30 hover:bg-slate-800/50 rounded-xl cursor-pointer transition-colors border border-slate-800"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-slate-500 mb-1">Trending in Tech</p>
                                        <p className="text-lg font-bold text-slate-200">{topic.tag}</p>
                                        <p className="text-xs text-slate-500 mt-1">{topic.posts} posts</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center gap-1 text-green-400 text-sm font-medium">
                                            <TrendingUp size={16} />
                                            {topic.trend}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'people' && (
                <div className="p-4">
                    <h2 className="text-lg font-bold text-slate-200 mb-4">Suggested for you</h2>
                    <div className="flex flex-col gap-4">
                        {suggestedUsers.map((user) => (
                            <div
                                key={user.id}
                                className="p-4 bg-slate-800/30 hover:bg-slate-800/50 rounded-xl transition-colors border border-slate-800"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex gap-3 flex-1 min-w-0">
                                        <Avatar src={user.avatar_url} alt={user.username} size="md" />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold text-slate-200 hover:underline cursor-pointer truncate">
                                                {user.full_name}
                                            </p>
                                            <p className="text-sm text-slate-500 truncate">@{user.username}</p>
                                            <p className="text-sm text-slate-400 mt-1">{user.bio}</p>
                                        </div>
                                    </div>
                                    <Button variant="secondary" size="sm" className="rounded-full px-4 shrink-0">
                                        Follow
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
