import type { StudentProfile } from '../types';

export const PRESET_AVATAR_EMOJIS = [
  '🚀',
  '🦊',
  '🐼',
  '🦉',
  '🦁',
  '⚡',
  '📚',
  '🎨',
  '🌟',
  '🌱',
  '🔬',
  '🎧',
];

interface StudentAvatarProps {
  student: Pick<StudentProfile, 'name' | 'avatarColor' | 'avatarDataUrl' | 'avatarEmoji'>;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<StudentAvatarProps['size']>, string> = {
  xs: 'w-5 h-5 text-[11px]',
  sm: 'w-7 h-7 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-2xl',
};

export function StudentAvatar({ student, size = 'md', className = '' }: StudentAvatarProps) {
  const sizeCls = SIZE_CLASSES[size];

  if (student.avatarDataUrl) {
    return (
      <img
        src={student.avatarDataUrl}
        alt={`${student.name}'s profile picture`}
        className={`${sizeCls} rounded-full object-cover shrink-0 bg-slate-100 ${className}`}
      />
    );
  }

  return (
    <span
      className={`${sizeCls} rounded-full flex items-center justify-center font-bold text-white shrink-0 select-none ${className}`}
      style={{ backgroundColor: student.avatarColor }}
      aria-hidden="true"
    >
      {student.avatarEmoji ? student.avatarEmoji : student.name.slice(0, 1).toUpperCase()}
    </span>
  );
}

/**
 * Center-crops any uploaded photo into a crisp 160x160 JPEG data URL (~8–16 KB)
 * so custom profile pictures load instantly and stay safe inside localStorage.
 */
export function compressAvatarImage(file: File, targetSize = 160): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (PNG, JPG, or WEBP).'));
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      reject(new Error('Image is larger than 12 MB. Please pick a smaller photo.'));
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas is unavailable in this browser.'));
          return;
        }
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetSize, targetSize);
        ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
        resolve(dataUrl);
      } catch {
        reject(new Error('Could not process that photo. Try a JPG or PNG image.'));
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not load that image file.'));
    };
    img.src = objectUrl;
  });
}
