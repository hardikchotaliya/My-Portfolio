import HyperOne from '../customH1/HyperOne';
import SkillCard from './skillsCard/SkillsCard';

// A skill with an imageSrc renders as an icon card. A skill without one has no
// icon in public/svg/skills and renders as a text chip in the same card style.
const skillGroups = [
  {
    title: 'Current',
    skills: [
      { name: 'Playwright' },
      { name: 'TypeScript', imageSrc: '/svg/skills/Typescript.svg' },
      { name: 'JavaScript', imageSrc: '/svg/skills/javascript.svg' },
      { name: 'Node.js', imageSrc: '/svg/skills/nodejs.svg' },
      { name: 'n8n' },
      { name: 'Claude Code' },
      { name: 'Cursor' },
      { name: 'CI/CD' },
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
      { name: 'Protractor' },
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
          <h2 className="text-2xl font-bold text-center">{group.title}</h2>
          <div className="skillCard mt-6 flex justify-center flex-wrap lg:mx-32 z-1 gap-8 ">
            {group.skills.map((skill) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                imageSrc={skill.imageSrc}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;
