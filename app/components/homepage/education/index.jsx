// @flow strict
import { educations } from "@/utils/data/educations";
import Image from "next/image";


import GlowCard from "../../helper/glow-card";

function Education() {
  return (
    <div id="education" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent  w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md font-semibold">
            Education
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 auto-rows-fr gap-6">
            {
              educations.map(education => (
                <GlowCard key={education.id} identifier={`education-${education.id}`}>
                  <div className="p-6 relative text-white h-full min-h-[240px]">
                    <Image
                      src="/blur-23.svg"
                      alt="Hero"
                      width={1080}
                      height={200}
                      className="absolute bottom-0 opacity-80"
                    />
                    <div className="flex items-start justify-between gap-4 px-3 py-4">
                      <div className="flex flex-col">
                        <p className="text-sm sm:text-xl font-medium uppercase">{education.institution}</p>
                        <p className="text-base sm:text-base font-regular text-gray-300 mt-1">
                          {education.title}
                        </p>
                        {education.activity && (
                          <p className="text-xs sm:text-sm text-gray-400 mt-1">{education.activity}</p>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#16f2b3]">{education.duration}</p>
                    </div>
                  </div>
                </GlowCard>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;