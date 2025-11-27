import { useEffect, useState } from 'react';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { EditProfileModal } from '../components/profile/EditProfileModal';
import { PostCard } from '../components/feed/PostCard';
import { getUserPosts, getProfile, getFollowerCount, getFollowingCount } from '../lib/api';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Profile = () => {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);
    const navigate = useNavigate();
    const { user: authUser } = useAuth();

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const { data: profileData } = await getProfile(authUser.id);

            if (profileData) {
                const { count: followersCount } = await getFollowerCount(authUser.id);
                const { count: followingCount } = await getFollowingCount(authUser.id);

                setUser({
                    ...profileData,
                    followers_count: followersCount,
                    following_count: followingCount,
                    joined_at: profileData.created_at
                });
            }

            const { data: postsData } = await getUserPosts(authUser.id);
            if (postsData) {
                setPosts(postsData);
            }
        } catch (error) {
            console.error('Error loading profile:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center p-8">
                <Loader2 className="animate-spin text-indigo-500" size={32} />
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-20 md:pb-0">
            <div className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md px-4 py-2 flex items-center gap-4">
                <img
                    src="/tribe-logo.png"
                    alt="Tribe"
                    className="w-7 h-7 object-contain md:hidden"
                />
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-xl font-bold text-slate-50">{user?.full_name || user?.username}</h1>
                    <p className="text-xs text-slate-500">{posts.length} posts</p>
                </div>
            </div>

            {user && <ProfileHeader user={user} onEditClick={() => setShowEditModal(true)} />}

            {showEditModal && (
                <EditProfileModal
                    user={user}
                    onClose={() => setShowEditModal(false)}
                    onUpdate={(updatedUser) => setUser(updatedUser)}
                />
            )}

            <div>
                {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};
