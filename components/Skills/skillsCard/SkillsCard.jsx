import Image from 'next/image';
import style from './skillsCard.module.css';
import { Suspense } from 'react';
import Fallback from '@/components/image/Fallback';

const cardClass = `${style.card} cursor-pointer overflow-hidden w-w70p h-h70p flex justify-center items-center relative p-2 rounded-xl hover:p-3 hover:rounded-50 hover:border-primary bg-hblack transition-all duration-300 border-2 border-transparent`;

// A skill is drawn in one of four ways:
//   icon      a react-icons component, in `color`
//   themed    a one-colour SVG file drawn in the text colour, so it shows in
//             the dark and the light theme
//   imageSrc  an SVG file shown as it is
//   none      a text chip in the same card style
const SkillCard = ({ name, imageSrc, icon: Icon, color, themed }) => {
  if (Icon) {
    return (
      <div title={name} className={cardClass}>
        <Icon role="img" aria-label={name} size={42} color={color} />
      </div>
    );
  }
  // No icon for this skill: a text chip in the same card style.
  if (!imageSrc) {
    return (
      <div
        className={`${style.card} ${style.chip} cursor-pointer overflow-hidden flex justify-center items-center relative rounded-xl hover:border-primary bg-hblack transition-all duration-300 border-2 border-transparent`}
      >
        <span className="font-semibold whitespace-nowrap">{name}</span>
      </div>
    );
  }
  if (themed) {
    return (
      <div title={name} className={cardClass}>
        <span
          role="img"
          aria-label={name}
          className={style.themed}
          style={{
            WebkitMaskImage: `url(${imageSrc})`,
            maskImage: `url(${imageSrc})`,
          }}
        />
      </div>
    );
  }
  return (
    <div title={name} className={cardClass}>
      {' '}
      <Suspense fallback={<Fallback />}>
        <Image
          width={55}
          height={55}
          alt={name}
          src={imageSrc}
          loading="lazy"
        />
      </Suspense>
    </div>
  );
};

export default SkillCard;
