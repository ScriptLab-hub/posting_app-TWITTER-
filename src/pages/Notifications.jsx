import { useEffect, useState } from 'react';
import { Heart, MessageCircle, UserPlus, Loader2 } from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';

const NotificationItem = ({ notification }) => {
    const getIcon = () => {
        switch (notification.type) {
            case 'like':
                return <Heart size={20} className="text-pink-500 fill-current" />;
            case 'comment':
                return <MessageCircle size={20} className="text-indigo-500" />;
            case 'follow':
                return <UserPlus size={20} className="text-purple-500" />;
            default:
                return null;
        }
    };

    const timeAgo = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const seconds = Math.floor((now - date) / 1000);

        if (seconds < 60) return 'Just now';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };

    return (
        <div className={`flex gap-3 p-4 border-b border-slate-800 hover:bg-slate-900/50 transition-colors cursor-pointer ${!notification.read ? 'bg-indigo-500/5' : ''}`}>
            <div className="mt-1">{getIcon()}</div>
            <Avatar src={notification.actor.avatar_url} alt={notification.actor.username} size="md" />
            <div className="flex-1 min-w-0">
                <p className="text-slate-200">
                    <span className="font-bold hover:underline">{notification.actor.full_name}</span>
                    {' '}
                    <span className="text-slate-400">{notification.message}</span>
                </p>
                {notification.content && (
                    <p className="text-slate-500 text-sm mt-1 line-clamp-2">{notification.content}</p>
                )}
                <p className="text-slate-500 text-sm mt-1">{timeAgo(notification.created_at)}</p>
            </div>
            {!notification.read && (
                <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 shrink-0" />
            )}
        </div>
    );
};

export const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        const mockNotifications = [
            {
                id: 1,
                type: 'like',
                actor: {
                    username: 'sarah_codes',
                    full_name: 'Sarah Williams',
                    avatar_url: 'https://i.pravatar.cc/150?u=sarah',
                },
                message: 'liked your post',
                content: 'Just launched my new portfolio! 🚀',
                created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
                read: false,
            },
            {
                id: 2,
                type: 'comment',
                actor: {
                    username: 'mike_coffee',
                    full_name: 'Mike Chen',
                    avatar_url: 'https://i.pravatar.cc/150?u=mike',
                },
                message: 'commented on your post',
                content: 'This looks amazing! Great work 👏',
                created_at: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
                read: false,
            },
            {
                id: 3,
                type: 'follow',
                actor: {
                    username: 'alex_dev',
                    full_name: 'Alex Johnson',
                    avatar_url: 'https://i.pravatar.cc/150?u=alex',
                },
                message: 'started following you',
                created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
                read: true,
            },
            {
                id: 4,
                type: 'like',
                actor: {
                    username: 'jane_design',
                    full_name: 'Jane Cooper',
                    avatar_url: 'https://i.pravatar.cc/150?u=jane',
                },
                message: 'liked your post',
                content: 'Coffee ☕ + Code 💻 = ❤️',
                created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
                read: true,
            },
        ];

        await new Promise(resolve => setTimeout(resolve, 500));
        setNotifications(mockNotifications);
        setLoading(false);
    };

    const filteredNotifications = notifications.filter(n => {
        if (filter === 'all') return true;
        return n.type === filter;
    });

    return (
        <div className="min-h-screen pb-20 md:pb-0">
            <div className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
                <div className="p-4 flex items-center gap-3">
                    <img
                        src="/tribe-logo.png"
                        alt="Tribe"
                        className="w-8 h-8 object-contain md:hidden"
                    />
                    <h1 className="text-xl font-bold text-slate-50">Notifications</h1>
                </div>

                <div className="flex border-t border-slate-800">
                    {[
                        { id: 'all', label: 'All' },
                        { id: 'like', label: 'Likes' },
                        { id: 'comment', label: 'Comments' },
                        { id: 'follow', label: 'Follows' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setFilter(tab.id)}
                            className={`flex-1 py-3 text-sm font-medium hover:bg-slate-800/50 transition-colors relative ${filter === tab.id ? 'text-slate-50' : 'text-slate-500'
                                }`}
                        >
                            {tab.label}
                            {filter === tab.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-full mx-4" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-8">
                    <Loader2 className="animate-spin text-indigo-500" size={32} />
                </div>
            ) : filteredNotifications.length === 0 ? (
                <div className="text-center p-8 text-slate-500">
                    <p>No notifications yet</p>
                </div>
            ) : (
                <div>
                    {filteredNotifications.map((notification) => (
                        <NotificationItem key={notification.id} notification={notification} />
                    ))}
                </div>
            )}
        </div>
    );
};
