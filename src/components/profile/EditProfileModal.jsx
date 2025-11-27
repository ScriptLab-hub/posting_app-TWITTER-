import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { updateProfile, uploadImage } from '../../lib/api';
import { Button } from '../ui/Button';
import { X, Camera, Upload } from 'lucide-react';

export const EditProfileModal = ({ user, onClose, onUpdate }) => {
    const [fullName, setFullName] = useState(user?.full_name || '');
    const [bio, setBio] = useState(user?.bio || '');
    const [location, setLocation] = useState(user?.location || '');
    const [website, setWebsite] = useState(user?.website || '');
    const [loading, setLoading] = useState(false);
    const [uploadingAvatar, setUploadingAvatar] = useState(false);
    const [uploadingCover, setUploadingCover] = useState(false);

    const handleAvatarUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingAvatar(true);
        try {
            const { data: imageUrl, error } = await uploadImage(file, 'avatars');

            if (error) {
                alert('Failed to upload image');
            } else {
                const { data: updatedUser } = await updateProfile(user.id, {
                    avatar_url: imageUrl
                });
                if (updatedUser) {
                    onUpdate(updatedUser);
                }
            }
        } catch (error) {
            console.error('Error uploading avatar:', error);
            alert('Failed to upload image');
        } finally {
            setUploadingAvatar(false);
        }
    };

    const handleCoverUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingCover(true);
        try {
            const { data: imageUrl, error } = await uploadImage(file, 'covers');

            if (error) {
                alert('Failed to upload image');
            } else {
                const { data: updatedUser } = await updateProfile(user.id, {
                    cover_url: imageUrl
                });
                if (updatedUser) {
                    onUpdate(updatedUser);
                }
            }
        } catch (error) {
            console.error('Error uploading cover:', error);
            alert('Failed to upload image');
        } finally {
            setUploadingCover(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data, error } = await updateProfile(user.id, {
                full_name: fullName,
                bio,
                location,
                website
            });

            if (error) {
                alert('Failed to update profile');
            } else {
                onUpdate(data);
                onClose();
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-slate-800">
                <div className="sticky top-0 bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-200">Edit Profile</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-800 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Cover Image Upload */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Cover Image
                        </label>
                        <div className="relative h-32 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg overflow-hidden">
                            {user?.cover_url && (
                                <img src={user.cover_url} alt="Cover" className="w-full h-full object-cover" />
                            )}
                            <label className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/60 cursor-pointer transition-colors">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleCoverUpload}
                                    disabled={uploadingCover}
                                    className="hidden"
                                />
                                <div className="flex flex-col items-center gap-2 text-white">
                                    {uploadingCover ? (
                                        <div className="animate-spin">⏳</div>
                                    ) : (
                                        <>
                                            <Camera size={24} />
                                            <span className="text-sm">Change Cover</span>
                                        </>
                                    )}
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Avatar Upload */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Profile Picture
                        </label>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full bg-slate-800 overflow-hidden">
                                    {user?.avatar_url ? (
                                        <img src={user.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-slate-400">
                                            {user?.username?.[0]?.toUpperCase()}
                                        </div>
                                    )}
                                </div>
                                <label className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/60 rounded-full cursor-pointer transition-colors">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarUpload}
                                        disabled={uploadingAvatar}
                                        className="hidden"
                                    />
                                    {uploadingAvatar ? (
                                        <div className="animate-spin text-white">⏳</div>
                                    ) : (
                                        <Camera size={20} className="text-white" />
                                    )}
                                </label>
                            </div>
                            <div className="text-sm text-slate-400">
                                <p>Click to upload</p>
                                <p className="text-xs">JPG, PNG, GIF (max 2MB)</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Your name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Bio
                        </label>
                        <textarea
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            rows={3}
                            maxLength={160}
                            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                            placeholder="Tell us about yourself"
                        />
                        <p className="text-xs text-slate-500 mt-1">{bio.length}/160</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Location
                        </label>
                        <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="City, Country"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Website
                        </label>
                        <input
                            type="url"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="https://yourwebsite.com"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            onClick={onClose}
                            variant="secondary"
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="flex-1"
                        >
                            {loading ? 'Saving...' : 'Save'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
