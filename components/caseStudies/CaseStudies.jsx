import HyperOne from '../customH1/HyperOne';
import styles from './caseStudies.module.css';

// Every figure below was supplied by Hardik and is public on his LinkedIn or
// confirmed by him. Do not add, round or estimate a number here.
const intro =
  'Three pieces of work at Cimpress (National Pen), where I lead a QA team of 5–6 people.';

const caseStudies = [
  {
    title: 'WebdriverIO to Playwright + TypeScript',
    problem:
      'Around 800 UI test cases ran on WebdriverIO, with a flaky-test rate of 30%.',
    built:
      'Migrated the suite to Playwright + TypeScript with Claude Code and Cursor, in around two months, alongside active sprint work.',
    result: 'Suite runtime down 40%. Flaky-test rate down from 30% to 10%.',
  },
  {
    title: 'LLM validation for catalog content',
    problem:
      'Catalog-content quality checks were done by hand and took about 30 minutes per product.',
    built:
      'An LLM-validation pipeline, orchestrated in n8n, that runs those checks.',
    result:
      'Checks 30–35 products per batch. Agreement with human review is around 65%.',
  },
  {
    title: 'CI/CD rework',
    problem:
      'The daily run covered too few of the automatable test cases, and the automation did not have its own repo.',
    built:
      'An improved scheduler for the daily run, and a separate repo for the automation.',
    result:
      'More than 90% of all automatable test cases run every day. Fixes ship within 20 minutes.',
  },
];

const parts = [
  { key: 'problem', label: 'Problem' },
  { key: 'built', label: 'What I built' },
  { key: 'result', label: 'Result' },
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="container lg:my-24">
      <div className="flex flex-col items-center">
        <HyperOne value="Case studies" />
        <p className="lg:text-2xl lg:text-center text-xl p-4 text-justify">
          {intro}
        </p>
      </div>
      <div className="my-12 grid lg:grid-cols-3 sm:grid-cols-1 m-5 md:grid-cols-2 gap-8">
        {caseStudies.map((study) => (
          <article key={study.title} className={`${styles.card} p-6`}>
            <h3 className="text-2xl font-bold p-2">{study.title}</h3>
            <dl className="p-2 text-lg">
              {parts.map((part) => (
                <div key={part.key} className="mt-3">
                  <dt className="font-bold text-[#0EA5E9]">{part.label}</dt>
                  <dd>{study[part.key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
