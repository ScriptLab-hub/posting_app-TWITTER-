import { supabase } from './supabase';

export const getPosts = async () => {
    try {
        const { data: posts, error } = await supabase
            .from('posts')
            .select('*, profiles(*)')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { data: posts.map(p => ({ ...p, author: p.profiles })), error: null };
    } catch (err) {
        return { data: [], error: err };
    }
};

export const createPost = async (content, mediaUrl = null) => {
    try {
        const { data: { user } } = await supabase.auth.getUser();
        const { data: post, error } = await supabase
            .from('posts')
            .insert([{ user_id: user.id, content, media_url: mediaUrl }])
            .select('*, profiles(*)')
            .single();

        if (error) throw error;
        return { data: { ...post, author: post.profiles }, error: null };
    } catch (err) {
        return { data: null, error: err };
    }
};

export const likePost = async (postId) => {
    try {
        const { data: { user } } = await supabase.auth.getUser();
        const { data, error } = await supabase
            .from('likes')
            .insert([{ user_id: user.id, post_id: postId }])
            .select().single();
        return { data, error };
    } catch (err) {
        return { data: null, error: err };
    }
};

export const unlikePost = async (postId) => {
    try {
        const { data: { user } } = await supabase.auth.getUser();
        const { error } = await supabase
            .from('likes')
            .delete()
            .eq('post_id', postId)
            .eq('user_id', user.id);
        return { error };
    } catch (err) {
        return { error: err };
    }
};

export const checkIfLiked = async (postId) => {
    try {
        const { data: { user } } = await supabase.auth.getUser();
        const { data } = await supabase
            .from('likes')
            .select('id')
            .eq('post_id', postId)
            .eq('user_id', user.id)
            .maybeSingle();
        return { liked: !!data, error: null };
    } catch (err) {
        return { liked: false, error: err };
    }
};

export const getComments = async (postId) => {
    try {
        const { data: comments, error: commentsError } = await supabase
            .from('comments')
            .select('*')
            .eq('post_id', postId)
            .order('created_at', { ascending: true });

        if (commentsError) throw commentsError;

        const userIds = [...new Set(comments.map(c => c.user_id))];
        const { data: profiles } = await supabase
            .from('profiles')
            .select('*')
            .in('id', userIds);

        const profileMap = {};
        profiles?.forEach(p => { profileMap[p.id] = p; });

        return {
            data: comments.map(c => ({ ...c, author: profileMap[c.user_id] })),
            error: null
        };
    } catch (err) {
        return { data: [], error: err };
    }
};

export const createComment = async (postId, content) => {
    try {
        const { data: { user } } = await supabase.auth.getUser();
        const { data: comment, error: commentError } = await supabase
            .from('comments')
            .insert([{ user_id: user.id, post_id: postId, content }])
            .select().single();

        if (commentError) throw commentError;

        const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

        return { data: { ...comment, author: profile }, error: null };
    } catch (err) {
        return { data: null, error: err };
    }
};

export const getProfile = async (userId) => {
    try {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();
        return { data, error };
    } catch (err) {
        return { data: null, error: err };
    }
};

export const updateProfile = async (userId, updates) => {
    try {
        const { data, error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', userId)
            .select()
            .single();
        return { data, error };
    } catch (err) {
        return { data: null, error: err };
    }
};

export const getUserPosts = async (userId) => {
    try {
        const { data: posts, error } = await supabase
            .from('posts')
            .select('*, profiles(*)')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { data: posts.map(p => ({ ...p, author: p.profiles })), error: null };
    } catch (err) {
        return { data: [], error: err };
    }
};

export const getFollowerCount = async (userId) => {
    try {
        const { count, error } = await supabase
            .from('follows')
            .select('*', { count: 'exact', head: true })
            .eq('following_id', userId);
        return { count: count || 0, error };
    } catch (err) {
        return { count: 0, error: err };
    }
};

export const getFollowingCount = async (userId) => {
    try {
        const { count, error } = await supabase
            .from('follows')
            .select('*', { count: 'exact', head: true })
            .eq('follower_id', userId);
        return { count: count || 0, error };
    } catch (err) {
        return { count: 0, error: err };
    }
};

export const subscribeToNewPosts = (callback) => {
    return supabase
        .channel('posts')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'posts' }, callback)
        .subscribe();
};

export const uploadImage = async (file, bucket = 'avatars') => {
    try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { data, error } = await supabase.storage
            .from(bucket)
            .upload(filePath, file);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
            .from(bucket)
            .getPublicUrl(filePath);

        return { data: publicUrl, error: null };
    } catch (err) {
        console.error('Upload error:', err);
        return { data: null, error: err };
    }
};
