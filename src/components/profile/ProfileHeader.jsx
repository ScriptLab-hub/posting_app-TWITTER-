import { MapPin, Link as LinkIcon, Calendar } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

export const ProfileHeader = ({ user, onEditClick }) => {
    return (
        <div className="border-b border-slate-800">
            {/* Cover Image */}
            <div className="h-48 bg-gradient-to-r from-indigo-500 to-purple-500 relative">
                {user.cover_url && (
                    <img
                        src={user.cover_url}
                        alt="Cover"
                        className="w-full h-full object-cover"
                    />
                )}
            </div>

            {/* Profile Info */}
            <div className="px-4 pb-4">
                <div className="relative flex justify-between items-end -mt-16 mb-4">
                    <div className="p-1 bg-slate-900 rounded-full">
                        <Avatar src={user.avatar_url} alt={user.username} size="xl" className="border-4 border-slate-900" />
                    </div>
                    <Button onClick={onEditClick} variant="outline" className="rounded-full mb-4">
                        Edit Profile
                    </Button>
                </div>

                <div>
                    <h1 className="text-2xl font-bold text-slate-50">{user.full_name}</h1>
                    <p className="text-slate-500">@{user.username}</p>
                </div>

                <p className="mt-4 text-slate-200">
                    {user.bio || "No bio yet."}
                </p>

                <div className="flex flex-wrap gap-4 mt-4 text-slate-500 text-sm">
                    {user.location && (
                        <div className="flex items-center gap-1">
                            <MapPin size={16} />
                            <span>{user.location}</span>
                        </div>
                    )}
                    {user.website && (
                        <div className="flex items-center gap-1">
                            <LinkIcon size={16} />
                            <a href={user.website} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">
                                {user.website.replace(/^https?:\/\//, '')}
                            </a>
                        </div>
                    )}
                    <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>Joined {new Date(user.joined_at).toLocaleDateString()}</span>
                    </div>
                </div>

                <div className="flex gap-4 mt-4">
                    <div className="flex gap-1">
                        <span className="font-bold text-slate-50">{user.following_count}</span>
                        <span className="text-slate-500">Following</span>
                    </div>
                    <div className="flex gap-1">
                        <span className="font-bold text-slate-50">{user.followers_count}</span>
                        <span className="text-slate-500">Followers</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-t border-slate-800 mt-2">
                {['Posts', 'Replies', 'Media', 'Likes'].map((tab) => (
                    <button
                        key={tab}
                        className={`flex-1 py-4 text-sm font-medium hover:bg-slate-800/50 transition-colors relative ${tab === 'Posts' ? 'text-slate-50' : 'text-slate-500'
                            }`}
                    >
                        {tab}
                        {tab === 'Posts' && (
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-full mx-4" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};
