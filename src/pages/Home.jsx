import { useEffect, useState } from 'react';
import { CreatePost } from '../components/feed/CreatePost';
import { PostCard } from '../components/feed/PostCard';
import { getPosts, subscribeToNewPosts } from '../lib/api';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        loadPosts();

        // Subscribe to new posts
        const subscription = subscribeToNewPosts(async (payload) => {
            if (payload.new) {
                // Reload posts when new post is created
                loadPosts();
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const loadPosts = async () => {
        try {
            const { data } = await getPosts();
            if (data) setPosts(data);
        } catch (error) {
            console.error('Error loading posts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePostCreated = (newPost) => {
        setPosts([newPost, ...posts]);
    };

    return (
        <div className="min-h-screen">
            <div className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4">
                <div className="flex items-center gap-3">
                    <img
                        src="/tribe-logo.png"
                        alt="Tribe"
                        className="w-8 h-8 object-contain md:hidden"
                    />
                    <h1 className="text-xl font-bold text-slate-200">Home</h1>
                </div>
            </div>

            <CreatePost onPostCreated={handlePostCreated} />

            {loading ? (
                <div className="flex justify-center p-8">
                    <Loader2 className="animate-spin text-indigo-500" size={32} />
                </div>
            ) : posts.length === 0 ? (
                <div className="text-center p-8 text-slate-500">
                    <p>No posts yet. Be the first to post!</p>
                </div>
            ) : (
                <div className="pb-20 md:pb-0">
                    {posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            )}
        </div>
    );
};
