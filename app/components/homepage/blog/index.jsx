'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function Blog() {
  // Update these entries with your real certificate images and details.
  // Place images under public/certificates/ and reference like '/certificates/your-image.png'
  const certificates = useMemo(
    () => [
      {
        src: '/certificates/hackerrank-se.jpeg',
        title: 'Software Engineer Intern',
        issuer: 'HackerRank',
        description:
          'Passed HackerRank role certification test.',
      },
      {
        src: '/certificates/hackerrank-sql.jpeg',
        title: 'SQL Basic',
        issuer: 'HackerRank',
        description:
          'Successfully cleared the assessment for the skill SQL Basic.',
      },
      {
        src: '/certificates/hackerrank-sql int.png',
        title: 'SQL Intermediate',
        issuer: 'HackerRank',
        description:
          'Successfully cleared the assessment for the skill SQL Intermediate.',
      },
       {
        src: '/certificates/advance-mysql.jpeg',
        title: 'Advanced My SQL',
        issuer: 'Meta',
        description:
          'Had successfully completed the course.',
      },
       {
        src: '/certificates/meta-dbms.jpeg',
        title: 'Introduction to databases for backend development',
        issuer: 'Meta',
        description:
          'Successfully completed the course.',
      },
       {
        src: '/certificates/google-python.jpeg',
        title: 'Crash course on python',
        issuer: 'Google',
        description:
          'Successfully completed the course.',
      },
       {
        src: '/certificates/accenture-da.jpeg',
        title: 'Data Analytics and Visualization Job Simulation',
        issuer: 'Accenture',
        description:
          'Hands-on experience in analytics by completing practical tasks: Project Understanding, Data Cleaning & Modeling Data, Visualization & Storytelling, Present to the Client',
      },
       {
        src: '/certificates/sms-training.jpeg',
        title: 'Advance Data Science Using Python',
        issuer: 'ShapeMySKills Pvt.Ltd.',
        description:
          'Had successfully completed summer training.',
      },
       {
        src: '/certificates/oasis.jpeg',
        title: 'Data Science Intern',
        issuer: 'Oasis Infobyte',
        description:
          'Successfully completed one month internship in the field of data science.',
      },
       {
        src: '/certificates/ibmdv.jpeg',
        title: 'Data Visualization with Python',
        issuer: 'IBM',
        description:
          'Had successfully completed the course in the field of data visualization with python using multiple libraries and tools.',
      },
       {
        src: '/certificates/pwc-powerbi.jpg',
        title: 'PowerBi Job Simulation',
        issuer: 'PWC',
        description:
          'Hands-on experience in the field of data visualization using PowerBi by creating dashboards for practical tasks.',
      },
       {
        src: '/certificates/supervisedmachinelearning.jpeg',
        title: 'Supervised Machine Learning: Regression and Classification',
        issuer: 'Deeplearning.Ai',
        description:
          'Had successfully completed the course by learning predictive and clasisfication models.',
      },
       {
        src: '/certificates/advance learning algo.jpg',
        title: 'Advanced Learning ALgorithms',
        issuer: 'Deeplearning.Ai',
        description:
          'Had successfully completed the course by building and training neural network along with ensemble methods including random forest and boosted trees to perform multi-class classification.',
      },
      {
        src: '/certificates/ibm-ai.jpeg',
        title: 'Getting Started with Artificial Intelligence',
        issuer: 'IBM SkillsBuild',
        description:
          'Achieved professional excellence in ARtificial Intelligence through IBM SkillsBuild platform.',
      },
      {
        src: '/certificates/ibm-agentic.jpeg',
        title: 'From Learner to Builder:Become and AI Agent Architect',
        issuer: 'IBM SkillsBuild',
        description:
          'Successfully completed training on building and tuning Ai agent using Langraph, API and automation tools .',
      },
      {
        src: '/certificates/devjobsim.jpeg',
        title: 'Developer Job Simulation',
        issuer: 'Accenture',
        description:
          'Gained hands on training on defining technical requirements, unit testing, user acceptance testing, debugging algorithms, designing SDLC etc.',
      },
      {
        src: '/certificates/bcg-strategy.jpg',
        title: 'Strategy Consulting Job Simulation',
        issuer: 'Boston Consultancy Group',
        description:
          'Gained hands on experience on market research, data analysis:foundation & modelling, client recommendation.',
      },
    ],
    []
  );

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((p) => (p - 1 + certificates.length) % certificates.length);
  };

  const nextSlide = () => {
    setCurrent((p) => (p + 1) % certificates.length);
  };

  return (
    <div id='certificate' className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      {/* section ambient glow */}
      <div className="w-[140px] h-[140px] bg-violet-300/20 rounded-full absolute top-6 left-1/2 -translate-x-1/2 blur-3xl" />

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md font-semibold">
            Certifications
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {/* Slideshow with external navigation buttons */}
      <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* background glow behind the slideshow */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
          <div className="h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {/* Prev button - outside the image */}
          <button
            aria-label="Previous certificate"
            onClick={prevSlide}
            className="shrink-0 rounded-full bg-[#0f1430]/70 p-2.5 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] ring-1 ring-violet-500/40 transition hover:bg-violet-600/70"
          >
            <FaChevronLeft />
          </button>

          {/* Slider container */}
          <div className="relative flex-1 overflow-hidden rounded-xl border border-[#1d293a] bg-[#121735]/60 backdrop-blur">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {certificates.map((item, idx) => (
                <div key={idx} className="w-full flex-shrink-0">
                  <div className="group relative mx-auto h-64 sm:h-80 md:h-[420px] w-full bg-gradient-to-br from-[#0e1430] to-[#1b203e] flex items-center justify-center">
                    <Image
                      src={item.src}
                      alt={`Certificate ${idx + 1} - ${item.title}`}
                      fill
                      className="object-contain drop-shadow-[0_0_30px_rgba(139,92,246,0.45)]"
                      sizes="(max-width: 768px) 100vw, 900px"
                    />

                    {/* Hover overlay with metadata */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b102a]/80 via-[#0b102a]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <h3 className="text-white text-lg sm:text-xl font-semibold">{item.title}</h3>
                      <p className="text-violet-200 text-xs sm:text-sm mt-1">Issued by {item.issuer}</p>
                      <p className="text-[#d3d8e8] text-xs sm:text-sm mt-2 line-clamp-3">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next button - outside the image */}
          <button
            aria-label="Next certificate"
            onClick={nextSlide}
            className="shrink-0 rounded-full bg-[#0f1430]/70 p-2.5 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] ring-1 ring-violet-500/40 transition hover:bg-violet-600/70"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Indicators */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {certificates.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to certificate ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-2 w-2 rounded-full transition-all ${
                current === i ? 'w-6 bg-violet-500' : 'bg-violet-300/50 hover:bg-violet-400/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blog;
