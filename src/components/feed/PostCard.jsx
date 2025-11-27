import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { likePost, unlikePost, checkIfLiked, getComments, createComment } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';

export const PostCard = ({ post }) => {
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(post.likes_count || 0);
    const [isLiking, setIsLiking] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState([]);
    const [commentsCount, setCommentsCount] = useState(post.comments_count || 0);
    const [newComment, setNewComment] = useState('');
    const [isCommenting, setIsCommenting] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        checkLikeStatus();
    }, [post.id]);

    const checkLikeStatus = async () => {
        try {
            const { liked: isLiked } = await checkIfLiked(post.id);
            setLiked(isLiked);
        } catch (error) {
            console.error('Error checking like status:', error);
        }
    };

    const handleLike = async () => {
        if (isLiking) return;

        setIsLiking(true);
        const previousLiked = liked;
        const previousCount = likesCount;

        // Optimistic update
        setLiked(!liked);
        setLikesCount(liked ? likesCount - 1 : likesCount + 1);

        try {
            if (liked) {
                const { error } = await unlikePost(post.id);
                if (error) throw error;
            } else {
                const { error } = await likePost(post.id);
                if (error) throw error;
            }
        } catch (error) {
            console.error('Error toggling like:', error);
            // Revert on error
            setLiked(previousLiked);
            setLikesCount(previousCount);
        } finally {
            setIsLiking(false);
        }
    };

    const handleShowComments = async () => {
        if (!showComments) {
            // Load comments
            try {
                const { data } = await getComments(post.id);
                if (data) {
                    setComments(data);
                }
            } catch (error) {
                console.error('Error loading comments:', error);
            }
        }
        setShowComments(!showComments);
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || isCommenting) return;

        setIsCommenting(true);
        try {
            const { data, error } = await createComment(post.id, newComment.trim());

            if (error) {
                console.error('Error creating comment:', error);
                alert('Failed to add comment');
            } else if (data) {
                setComments([...comments, data]);
                setCommentsCount(commentsCount + 1);
                setNewComment('');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to add comment');
        } finally {
            setIsCommenting(false);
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
        <div className="border-b border-slate-800 hover:bg-slate-900/30 transition-colors">
            <div className="p-4 cursor-pointer">
                <div className="flex gap-3">
                    <Avatar
                        src={post.author?.avatar_url}
                        alt={post.author?.username}
                        size="md"
                    />

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2 min-w-0">
                                <span className="font-bold text-slate-200 hover:underline truncate">
                                    {post.author?.full_name || post.author?.username}
                                </span>
                                <span className="text-slate-500 text-sm truncate">
                                    @{post.author?.username}
                                </span>
                                <span className="text-slate-500 text-sm">·</span>
                                <span className="text-slate-500 text-sm whitespace-nowrap">
                                    {timeAgo(post.created_at)}
                                </span>
                            </div>
                            <button className="p-1 hover:bg-indigo-500/10 rounded-full transition-colors shrink-0">
                                <MoreHorizontal size={18} className="text-slate-500" />
                            </button>
                        </div>

                        <p className="text-slate-200 mb-3 whitespace-pre-wrap break-words">
                            {post.content}
                        </p>

                        {post.media_url && (
                            <img
                                src={post.media_url}
                                alt="Post media"
                                className="rounded-2xl max-h-96 w-full object-cover mb-3"
                            />
                        )}

                        <div className="flex items-center justify-between max-w-md">
                            <button
                                onClick={handleLike}
                                disabled={isLiking}
                                className="flex items-center gap-2 text-slate-500 hover:text-pink-500 transition-colors group"
                            >
                                <div className={`p-2 rounded-full group-hover:bg-pink-500/10 transition-all ${liked ? 'animate-heartBeat' : ''
                                    }`}>
                                    <Heart
                                        size={18}
                                        className={liked ? 'fill-pink-500 text-pink-500' : ''}
                                    />
                                </div>
                                <span className={`text-sm ${liked ? 'text-pink-500' : ''}`}>
                                    {likesCount}
                                </span>
                            </button>

                            <button
                                onClick={handleShowComments}
                                className="flex items-center gap-2 text-slate-500 hover:text-indigo-500 transition-colors group"
                            >
                                <div className="p-2 rounded-full group-hover:bg-indigo-500/10 transition-colors">
                                    <MessageCircle size={18} />
                                </div>
                                <span className="text-sm">{commentsCount}</span>
                            </button>

                            <button className="flex items-center gap-2 text-slate-500 hover:text-green-500 transition-colors group">
                                <div className="p-2 rounded-full group-hover:bg-green-500/10 transition-colors">
                                    <Share2 size={18} />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="border-t border-slate-800 bg-slate-900/20">
                    {/* Add Comment Form */}
                    <div className="p-4 border-b border-slate-800">
                        <form onSubmit={handleAddComment} className="flex gap-3">
                            <Avatar
                                src={user?.user_metadata?.avatar_url}
                                alt={user?.user_metadata?.username}
                                size="sm"
                            />
                            <div className="flex-1">
                                <input
                                    type="text"
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Write a comment..."
                                    className="w-full bg-slate-800 text-slate-200 px-4 py-2 rounded-full border border-transparent focus:border-indigo-500 focus:outline-none transition-all"
                                    disabled={isCommenting}
                                />
                            </div>
                        </form>
                    </div>

                    {/* Comments List */}
                    <div className="max-h-96 overflow-y-auto">
                        {comments.length === 0 ? (
                            <div className="p-4 text-center text-slate-500 text-sm">
                                No comments yet. Be the first to comment!
                            </div>
                        ) : (
                            comments.map((comment) => (
                                <div key={comment.id} className="p-4 border-b border-slate-800 hover:bg-slate-900/30">
                                    <div className="flex gap-3">
                                        <Avatar
                                            src={comment.author?.avatar_url}
                                            alt={comment.author?.username}
                                            size="sm"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-semibold text-slate-200 text-sm">
                                                    {comment.author?.full_name || comment.author?.username}
                                                </span>
                                                <span className="text-slate-500 text-xs">
                                                    @{comment.author?.username}
                                                </span>
                                                <span className="text-slate-500 text-xs">·</span>
                                                <span className="text-slate-500 text-xs">
                                                    {timeAgo(comment.created_at)}
                                                </span>
                                            </div>
                                            <p className="text-slate-300 text-sm">{comment.content}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
