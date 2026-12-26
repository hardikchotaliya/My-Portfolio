import { AiFillGithub, AiFillLinkedin, AiFillYoutube } from 'react-icons/ai';
import { SiHashnode } from 'react-icons/si';
import Anchor from '../link/Anchor';
import { profile } from '@/lib/profile';

export default function Footer() {
  const links = [
    {
      id: 1,
      ariaLabel: 'linkedin',
      href: profile.links.linkedin,
      icon: <AiFillLinkedin size={40} />,
    },
    {
      id: 2,
      ariaLabel: 'github',
      href: profile.links.github,
      icon: <AiFillGithub size={40} />,
    },
    {
      id: 3,
      ariaLabel: 'hashnode',
      href: profile.links.hashnode,
      icon: <SiHashnode size={40} />,
    },
    {
      id: 4,
      ariaLabel: 'youtube',
      href: profile.links.youtube,
      icon: <AiFillYoutube size={40} />,
    },
  ];
  return (
    <footer className="py-4 z-40">
      <div className="container mx-auto flex justify-center">
        {links.map((link) => (
          <Anchor
            key={link.id}
            className="mx-4"
            ariaLabel={link.ariaLabel}
            href={link.href}
          >
            {link.icon}
          </Anchor>
        ))}
      </div>
      <p className="text-center mt-4 text-lg font-bold">
        © {new Date().getFullYear()} Hardik Chotaliya
      </p>
      <p className="text-center mt-1 text-sm opacity-75">
        Based on a template by{' '}
        <a
          href="https://www.linkedin.com/in/hadil-ben-abdallah"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[#0EA5E9]"
        >
          Hadil Ben Abdallah
        </a>
      </p>
    </footer>
  );
}
