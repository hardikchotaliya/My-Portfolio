import HyperOne from '../customH1/HyperOne';
import SkillCard from './skillsCard/SkillsCard';
// SiPlaywright exists in react-icons 5.3.0, the version in package-lock.json.
// Newer releases of react-icons no longer include it: if the package is
// updated and the build fails on this import, keep 5.3.0 or add an SVG file.
import { SiPlaywright, SiN8N, SiProtractor } from 'react-icons/si';
import { FaInfinity } from 'react-icons/fa';

// How a skill gets its icon (see SkillsCard.jsx):
//   imageSrc          an SVG file in public/svg/skills
//   imageSrc + themed a one-colour SVG file, drawn in the text colour
//   icon + color      an icon from react-icons, already a dependency
//   none of these     a text chip in the same card style
const skillGroups = [
  {
    title: 'Current',
    skills: [
      { name: 'Playwright', icon: SiPlaywright, color: '#2EAD33' },
      { name: 'TypeScript', imageSrc: '/svg/skills/Typescript.svg' },
      { name: 'JavaScript', imageSrc: '/svg/skills/javascript.svg' },
      { name: 'Node.js', imageSrc: '/svg/skills/nodejs.svg' },
      { name: 'n8n', icon: SiN8N, color: '#EA4B71' },
      { name: 'Claude Code', imageSrc: '/svg/skills/claudecode.svg' },
      { name: 'Cursor', imageSrc: '/svg/skills/cursor.svg', themed: true },
      // CI/CD is not a product, so it has no logo: the usual loop symbol.
      { name: 'CI/CD', icon: FaInfinity, color: '#0EA5E9' },
      { name: 'BrowserStack', imageSrc: '/svg/skills/browserstack.svg' },
      { name: 'API testing (Postman)', imageSrc: '/svg/skills/postman.svg' },
      { name: 'AWS', imageSrc: '/svg/skills/aws.svg' },
      { name: 'Git', imageSrc: '/svg/skills/git.svg' },
    ],
  },
  {
    title: 'Earlier',
    skills: [
      { name: 'WebdriverIO', imageSrc: '/svg/skills/wdio.svg' },
      { name: 'Selenium', imageSrc: '/svg/skills/selenium.svg' },
      { name: 'Protractor', icon: SiProtractor, color: '#ED163A' },
      { name: 'Cucumber', imageSrc: '/svg/skills/cucumber.svg' },
      { name: 'Mocha', imageSrc: '/svg/skills/mocha.svg' },
    ],
  },
];

const Skills = () => {
  const skillstext = `What I work in today, and what I used on the way here.`;
  return (
    <div id="skills" className="container lg:my-24">
      <div className="flex flex-col items-center">
        <HyperOne value="My Skills" />
        <p className="lg:text-2xl lg:text-center text-xl p-4 text-justify">
          {skillstext}
        </p>
      </div>
      {skillGroups.map((group) => (
        <div key={group.title} className="mt-12">
          <h3 className="text-2xl font-bold text-center">{group.title}</h3>
          <ul className="mt-6 flex justify-center flex-wrap lg:mx-32 z-1 gap-x-3 gap-y-6 sm:gap-x-4">
            {group.skills.map((skill) => {
              // A text chip already shows the name, so it gets no label.
              const hasIcon = Boolean(skill.imageSrc || skill.icon);
              return (
                <li
                  key={skill.name}
                  className="flex flex-col items-center gap-2 w-20 sm:w-24"
                >
                  {/* "skillCard" keeps the light-theme card colour from globals.css */}
                  <div className="skillCard">
                    <SkillCard
                      name={skill.name}
                      imageSrc={skill.imageSrc}
                      icon={skill.icon}
                      color={skill.color}
                      themed={skill.themed}
                    />
                  </div>
                  {hasIcon && (
                    <span className="text-xs sm:text-sm text-center leading-tight">
                      {skill.name}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Skills;
