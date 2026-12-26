import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import HyperOne from '../customH1/HyperOne';
import styles from './certificates.module.css';

// To add a certificate, add one line here. The image goes in public/imgs.
// featured: true puts it in the large row at the top; that row fits three.
// Leave out year if the certificate does not show one.
// prettier-ignore
const certificates = [
  { name: 'Certified Tester Foundation Level (CTFL)', issuer: 'ISTQB', year: 2016, image: '/imgs/istqb-certi.jpg', featured: true },
  { name: 'LambdaTest Test Automation Professional', issuer: 'LambdaTest', year: 2025, image: '/imgs/lambdatest-certi.jpeg', featured: true },
  { name: 'Career Essentials in Generative AI', issuer: 'Microsoft and LinkedIn', year: 2023, image: '/imgs/genAl-certi.jpeg', featured: true },
  { name: 'Certificate of Appreciation', issuer: 'National Pen', image: '/imgs/np-appri-certi.jpg' },
  { name: 'WebdriverIO + Node.js', issuer: 'Udemy', year: 2021, image: '/imgs/wdioJS-certi.jpg' },
  { name: 'Professional Software Test Specialist', issuer: 'SQUAD Infotech', year: 2015, image: '/imgs/psts-certi.jpg' },
  { name: 'Test Automation Foundations', issuer: 'Udemy', year: 2022, image: '/imgs/testAuto-certi.jpg' },
  { name: 'Performance Testing Foundations', issuer: 'LinkedIn Learning', year: 2024, image: '/imgs/performTestFound-certi.jpeg' },
  { name: 'Career Essentials in Software Development', issuer: 'Microsoft and LinkedIn', year: 2025, image: '/imgs/software-dev.jpeg' },
];

const issued = ({ issuer, year }) => (year ? `${issuer}, ${year}` : issuer);
const label = (certificate) => `${certificate.name}, ${issued(certificate)}`;

const featured = certificates.filter((certificate) => certificate.featured);
const others = certificates.filter((certificate) => !certificate.featured);
// The arrows in the enlarged view follow the order on the page.
const inPageOrder = [...featured, ...others];

const Certificate = ({ certificate, onOpen }) => {
  const large = certificate.featured;
  return (
    <button
      type="button"
      aria-label={`Enlarge ${label(certificate)}`}
      onClick={() => onOpen(certificate)}
      className={`${styles.certificate} ${
        large ? `${styles.card} p-4 pb-5` : ''
      } flex flex-col w-full h-full text-left`}
    >
      <span
        className={`${styles.picture} relative block w-full aspect-[4/3] overflow-hidden rounded-xl`}
      >
        <Image
          src={certificate.image}
          alt={label(certificate)}
          fill
          sizes={
            large
              ? '(min-width: 768px) 360px, 100vw'
              : '(min-width: 1024px) 180px, (min-width: 768px) 33vw, 50vw'
          }
          className="object-cover"
        />
      </span>
      <span className={`block ${large ? 'px-2 pt-4' : 'pt-3'}`}>
        <span
          className={`${styles.name} block font-bold leading-snug ${
            large ? 'text-xl' : 'text-base'
          }`}
        >
          {certificate.name}
        </span>
        <span
          className={`${styles.issuer} block mt-1 ${
            large ? 'text-base' : 'text-sm'
          }`}
        >
          {issued(certificate)}
        </span>
      </span>
    </button>
  );
};

// The enlarged view. <dialog> closes on Escape, keeps the keyboard focus inside
// while it is open and returns it to the certificate that was clicked.
const Viewer = ({ certificate, onShow, onClose }) => {
  const dialog = useRef(null);

  useEffect(() => {
    if (certificate && !dialog.current.open) dialog.current.showModal();
  }, [certificate]);

  const step = (by) => {
    const { length } = inPageOrder;
    const next = (inPageOrder.indexOf(certificate) + by + length) % length;
    onShow(inPageOrder[next]);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  };

  const closeOnBackground = (event) => {
    if (event.target === event.currentTarget) dialog.current.close();
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Enlarged certificate"
      className={styles.viewer}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={closeOnBackground}
    >
      {certificate && (
        <>
          <button
            type="button"
            aria-label="Previous certificate"
            onClick={() => step(-1)}
            className={`${styles.arrow} ${styles.previous}`}
          >
            &#8592;
          </button>
          <div className={styles.image}>
            <Image
              key={certificate.image}
              src={certificate.image}
              alt={label(certificate)}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            aria-label="Next certificate"
            onClick={() => step(1)}
            className={`${styles.arrow} ${styles.next}`}
          >
            &#8594;
          </button>
          <div className={styles.caption} aria-live="polite">
            <span className="block font-bold text-lg">{certificate.name}</span>
            <span className={`${styles.issuer} block`}>
              {issued(certificate)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => dialog.current.close()}
            className={styles.close}
          >
            Close
          </button>
        </>
      )}
    </dialog>
  );
};

const Certificates = () => {
  const [enlarged, setEnlarged] = useState(null);

  return (
    <section id="certificates" className="mb-16 lg:my-24">
      <HyperOne value="Certificates" />
      <div className="mt-12 px-5 max-w-6xl mx-auto">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((certificate) => (
            <li key={certificate.image}>
              <Certificate certificate={certificate} onOpen={setEnlarged} />
            </li>
          ))}
        </ul>
        <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-8">
          {others.map((certificate) => (
            <li key={certificate.image}>
              <Certificate certificate={certificate} onOpen={setEnlarged} />
            </li>
          ))}
        </ul>
      </div>
      <Viewer
        certificate={enlarged}
        onShow={setEnlarged}
        onClose={() => setEnlarged(null)}
      />
    </section>
  );
};

export default Certificates;
