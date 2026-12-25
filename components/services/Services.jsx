import ServicesCard from './ServiceCard';
import HyperOne from '../customH1/HyperOne';

// "What I do". Each description is 20 words or fewer and states only facts
// that are already public.
const cards = [
  {
    src: '/svg/framework.svg',
    title: 'QA automation architecture',
    description:
      'Took one UI suite from Protractor to WebdriverIO to Playwright + TypeScript, and automated 75% of the regression process.',
  },
  {
    src: '/svg/automation.svg',
    title: 'AI-assisted QA and LLM output validation',
    description:
      'Built an LLM-validation pipeline in n8n for catalog-content checks that took about 30 minutes per product by hand.',
  },
  {
    src: '/svg/sprint.svg',
    title: 'Team leadership and release governance',
    description:
      'Cimpress High Ownership Award, March 2023. Speaker at The Test Tribe Mumbai, 2025. Daily test execution rate above 90%.',
  },
];

const Services = () => {
  return (
    <div id="what-i-do">
      <HyperOne value={'What I do'} />
      <div className="my-12 grid lg:grid-cols-3 sm:grid-cols-1 m-5 md:grid-cols-2 gap-8">
        {cards.map((card, index) => (
          <ServicesCard
            key={card.title}
            src={card.src}
            alt={card.title}
            title={card.title}
            description={card.description}
            className={`logo${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;
