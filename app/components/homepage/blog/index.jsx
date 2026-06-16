'use client';

import Image from 'next/image';
import { useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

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

      {/* Modern Swiper Carousel */}
      <div className="relative mx-auto w-full px-4 sm:px-6 lg:px-12">
        {/* background glow behind the slideshow */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
          <div className="h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
        </div>

        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 25,
            stretch: 0,
            depth: 150,
            modifier: 1.5,
            slideShadows: true,
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          navigation={true}
          modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
          className="w-full py-10"
        >
          {certificates.map((item, idx) => (
            <SwiperSlide key={idx} className="max-w-[280px] sm:max-w-md md:max-w-lg lg:max-w-xl">
              <div className="group relative mx-auto h-64 sm:h-80 md:h-[420px] w-full bg-gradient-to-br from-[#0e1430] to-[#1b203e] flex items-center justify-center rounded-2xl overflow-hidden border border-[#1d293a] shadow-2xl transition-all duration-300">
                <Image
                  src={item.src}
                  alt={`Certificate ${idx + 1} - ${item.title}`}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, 900px"
                />

                {/* Hover overlay with metadata */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b102a]/95 via-[#0b102a]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end">
                  <h3 className="text-white text-lg sm:text-xl font-bold leading-tight">{item.title}</h3>
                  <p className="text-[#16f2b3] text-xs sm:text-sm mt-1 font-medium">Issued by {item.issuer}</p>
                  <p className="text-[#d3d8e8] text-xs sm:text-sm mt-3 line-clamp-4 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Blog;
