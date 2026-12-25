import React from 'react';
import Image from 'next/image';
import HyperOne from '../customH1/HyperOne';

// To add a certificate, add one line here. The image goes in public/imgs.
// Each entry renders once; the alt text is built from name, issuer and year.
// prettier-ignore
const certificates = [
  { name: 'Certified Tester Foundation Level (CTFL)', issuer: 'ISTQB', year: 2016, image: '/imgs/istqb-certi.jpg' },
  { name: 'LambdaTest Test Automation Professional', issuer: 'LambdaTest', year: 2025, image: '/imgs/lambdatest-certi.jpeg' },
  { name: 'WebdriverIO + Node.js', issuer: 'Udemy', year: 2021, image: '/imgs/wdioJS-certi.jpg' },
];

const Certificates = () => {
  return (
    <div id="certificates" className="py-16 w-full overflow-hidden">
      <HyperOne value="Certificates" />
      <ul className="mt-8 flex flex-wrap justify-center gap-8 px-5">
        {certificates.map((cert) => (
          <li
            key={cert.image}
            className="inline-flex flex-col items-center mx-4 w-48 sm:w-56 md:w-64 flex-shrink-0"
          >
            <div className="relative w-full h-32 sm:h-36 md:h-60">
              <Image
                src={cert.image}
                alt={`${cert.name}, ${cert.issuer}, ${cert.year}`}
                layout="fill"
                objectFit="contain"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Certificates;
