import { Search, MoreHorizontal } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

export const RightBar = () => {
    return (
        <aside className="hidden lg:block w-[320px] h-screen sticky top-0 p-6 border-l border-slate-800 bg-slate-900/50 backdrop-blur-xl">
            {/* Search */}
            <div className="relative mb-8">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                    type="text"
                    placeholder="Search Tribe"
                    className="w-full bg-slate-800 text-slate-200 pl-12 pr-4 py-3 rounded-full border border-transparent focus:border-indigo-500 focus:bg-slate-900 focus:outline-none transition-all"
                />
            </div>

            {/* Suggested Users */}
            <div className="bg-slate-800/50 rounded-2xl p-4 mb-6">
                <h2 className="text-lg font-bold text-slate-200 mb-4 px-2">Who to follow</h2>
                <div className="flex flex-col gap-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Avatar size="sm" alt={`User ${i}`} />
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-slate-200 hover:underline cursor-pointer">
                                        User {i}
                                    </span>
                                    <span className="text-xs text-slate-500">@user{i}</span>
                                </div>
                            </div>
                            <Button variant="secondary" size="sm" className="rounded-full px-4 h-8 text-xs">
                                Follow
                            </Button>
                        </div>
                    ))}
                </div>
                <button className="w-full text-indigo-400 text-sm mt-4 hover:underline text-left px-2">
                    Show more
                </button>
            </div>

            {/* Trending */}
            <div className="bg-slate-800/50 rounded-2xl p-4">
                <h2 className="text-lg font-bold text-slate-200 mb-4 px-2">Trending</h2>
                <div className="flex flex-col gap-4">
                    {[
                        { tag: '#Tribe', posts: '2.5k' },
                        { tag: '#WebDesign', posts: '12k' },
                        { tag: '#ReactJS', posts: '8.4k' },
                    ].map((topic, i) => (
                        <div key={i} className="flex items-center justify-between px-2 cursor-pointer hover:bg-slate-800/50 p-2 rounded-lg transition-colors">
                            <div>
                                <p className="text-xs text-slate-500">Trending in Tech</p>
                                <p className="text-sm font-bold text-slate-200">{topic.tag}</p>
                                <p className="text-xs text-slate-500">{topic.posts} posts</p>
                            </div>
                            <MoreHorizontal size={16} className="text-slate-500" />
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
};
