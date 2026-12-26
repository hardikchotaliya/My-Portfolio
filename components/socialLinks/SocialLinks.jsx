import React from 'react';
import { AiFillLinkedin, AiFillGithub, AiFillYoutube } from 'react-icons/ai';
import { SiHashnode } from 'react-icons/si';
import styles from './social.module.css';
import Anchor from '../link/Anchor';
import { profile } from '@/lib/profile';

const SocialLinks = () => {
  const links = [
    {
      id: 1,
      ariaLabel: 'linkedin',
      href: profile.links.linkedin,
      icon: AiFillLinkedin,
    },
    {
      id: 2,
      ariaLabel: 'github',
      href: profile.links.github,
      icon: AiFillGithub,
    },
    {
      id: 3,
      ariaLabel: 'hashnode',
      href: profile.links.hashnode,
      icon: SiHashnode,
    },
    {
      id: 4,
      ariaLabel: 'youtube',
      href: profile.links.youtube,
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