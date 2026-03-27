import hamsterImg from '../assets/hamster.png';

interface HamsterAvatarProps {
    size?: 'small' | 'large';
}

export const HamsterAvatar = ({ size = 'small' }: HamsterAvatarProps) => {
    const sizeClass = size === 'large' ? 'hamster-avatar-large' : 'hamster-avatar';
    return (
        <div className={sizeClass}>
            <img src={hamsterImg} alt="Hamster Avatar" />
        </div>
    );
};
