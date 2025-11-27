import { useState } from 'react';
import { createPost } from '../../lib/api';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Image, Smile, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const CreatePost = ({ onPostCreated }) => {
    const [content, setContent] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);
    const [isPosting, setIsPosting] = useState(false);
    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim() || isPosting) return;

        setIsPosting(true);
        try {
            const { data, error } = await createPost(content.trim());

            if (error) {
                console.error('Error creating post:', error);
                alert('Failed to create post');
            } else if (data) {
                setContent('');
                setIsExpanded(false);
                if (onPostCreated) {
                    onPostCreated(data);
                }
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to create post');
        } finally {
            setIsPosting(false);
        }
    };

    return (
        <div className="border-b border-slate-800 p-4 bg-slate-900/30">
            <div className="flex gap-3">
                <Avatar
                    src={user?.user_metadata?.avatar_url}
                    alt={user?.user_metadata?.username || user?.email}
                    size="md"
                />
                <form onSubmit={handleSubmit} className="flex-1">
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        onFocus={() => setIsExpanded(true)}
                        placeholder="What's happening?"
                        className="w-full bg-transparent text-slate-200 text-lg placeholder-slate-500 resize-none focus:outline-none"
                        rows={isExpanded ? 3 : 1}
                        maxLength={280}
                    />

                    {isExpanded && (
                        <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-3">
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    className="p-2 text-indigo-400 hover:bg-indigo-500/10 rounded-full transition-colors"
                                    title="Add image"
                                >
                                    <Image size={20} />
                                </button>
                                <button
                                    type="button"
                                    className="p-2 text-indigo-400 hover:bg-indigo-500/10 rounded-full transition-colors"
                                    title="Add emoji"
                                >
                                    <Smile size={20} />
                                </button>
                                <button
                                    type="button"
                                    className="p-2 text-indigo-400 hover:bg-indigo-500/10 rounded-full transition-colors"
                                    title="Schedule"
                                >
                                    <Calendar size={20} />
                                </button>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className={`text-sm ${content.length > 260 ? 'text-red-400' : 'text-slate-500'}`}>
                                    {content.length}/280
                                </span>
                                <Button
                                    type="submit"
                                    disabled={!content.trim() || isPosting}
                                    size="sm"
                                    className="rounded-full px-6"
                                >
                                    {isPosting ? 'Posting...' : 'Post'}
                                </Button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};
