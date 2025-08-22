// @flow strict

import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import GlowCard from "../../helper/glow-card";

function Experience() {
  return (
    <div id="experience" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md font-semibold">
            Experiences
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="w-full space-y-4">
          {
            experiences.map(experience => (
              <GlowCard key={experience.id} identifier={`experience-${experience.id}`}>
                <div className="p-4 relative">
                  <Image
                    src="/blur-23.svg"
                    alt="Hero"
                    width={1080}
                    height={200}
                    className="absolute bottom-0 opacity-80"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                        <BsPersonWorkspace size={32} />
                      </div>
                      <div className="">
                        <p className="text-base sm:text-xl font-medium uppercase">
                          {experience.title}
                        </p>
                        <p className="text-sm sm:text-base text-gray-300">
                          {experience.company}
                        </p>
                        <p className="text-xs sm:text-sm text-[#16f2b3]">
                          {experience.duration}
                        </p>
                      </div>
                    </div>
                    {experience.skills && experience.skills.length > 0 && (
                      <div className="flex flex-wrap justify-end gap-2">
                        {experience.skills.map((skill) => (
                          <span
                            key={skill.id}
                            className="px-3 py-1 text-xs sm:text-sm rounded-full border border-[#2a2a3e] text-gray-300 transition-colors duration-200 hover:bg-gradient-to-r from-pink-500/20 to-violet-600/20 hover:border-pink-500/40 hover:text-white"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </GlowCard>
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default Experience;