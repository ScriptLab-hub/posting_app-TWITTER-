import { cn } from './Button';

export const Avatar = ({ src, alt, size = 'md', className }) => {
    const sizes = {
        sm: 'w-8 h-8',
        md: 'w-10 h-10',
        lg: 'w-16 h-16',
        xl: 'w-24 h-24',
    };

    return (
        <div className={cn('relative rounded-full overflow-hidden bg-slate-700 shrink-0', sizes[size], className)}>
            {src ? (
                <img src={src} alt={alt || 'Avatar'} className="w-full h-full object-cover" />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold bg-slate-800">
                    {alt ? alt[0].toUpperCase() : '?'}
                </div>
            )}
        </div>
    );
};
