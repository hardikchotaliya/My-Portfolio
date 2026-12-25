import React from 'react';
import { AiFillLinkedin, AiFillGithub, AiFillYoutube } from 'react-icons/ai';
import { SiHashnode } from 'react-icons/si';
import styles from './social.module.css';
import Anchor from '../link/Anchor';

const SocialLinks = () => {
  const links = [
    {
      id: 1,
      ariaLabel: 'linkedin',
      href: 'https://www.linkedin.com/in/hardikchotaliya/',
      icon: AiFillLinkedin,
    },
    {
      id: 2,
      ariaLabel: 'github',
      href: 'https://github.com/hardikchotaliya',
      icon: AiFillGithub,
    },
    {
      id: 3,
      ariaLabel: 'hashnode',
      href: 'https://hardikchotaliya.hashnode.dev/',
      icon: SiHashnode,
    },
    {
      id: 4,
      ariaLabel: 'youtube',
      href: 'https://www.youtube.com/@HardikChotaliyaOfficial',
      icon: AiFillYoutube,
    },
  ];

  return (
    <div className={`absolute bottom-1 right-0 lg:flex flex flex-col justify-between ${styles.mobile}`}>
      <div className={`social ${styles.wrapper}`}>
        {links.map((link) => {
          const Icon = link.icon;
          if (!Icon) {
            console.error(`Icon not found for ${link.ariaLabel}`);
            return null;
          }
          return (
            <div key={link.id}>
              <Anchor ariaLabel={link.ariaLabel} href={link.href}>
                <Icon size={40} />
              </Anchor>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SocialLinks;