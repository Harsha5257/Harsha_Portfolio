// @flow strict

import { publications } from "@/utils/data/publications";
import Image from "next/image";
import { BsBook } from "react-icons/bs";
import GlowCard from "../../helper/glow-card";

function Publications() {
  return (
    <div id="publications" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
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
            Publications
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="w-full space-y-4">
          {publications.map((pub) => (
            <GlowCard key={pub.id} identifier={`publication-${pub.id}`}>
              <div className="p-4 relative">
                <Image
                  src="/blur-23.svg"
                  alt="Hero"
                  width={1080}
                  height={200}
                  className="absolute bottom-0 opacity-80 pointer-events-none"
                />
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="text-violet-500 transition-all duration-300 hover:scale-125 flex-shrink-0 mt-1">
                      <BsBook size={32} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-base sm:text-xl font-medium uppercase">
                        {pub.title}
                      </p>
                      <p className="text-sm sm:text-base text-gray-300">
                        Co-author: {pub.coAuthor}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-300">
                        Publication: {pub.publication}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
                    <p className="text-xs sm:text-sm text-[#16f2b3] whitespace-nowrap">
                      {pub.publicationDate}
                    </p>
                    {pub.url && pub.url.trim() !== '' && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-6 py-2 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline"
                      >
                        View Publication
                      </a>
                    )}
                  </div>
                </div>

                {pub.description && (
                  <div className="mt-5 text-sm text-[#d3d8e8] text-justify">
                    {pub.description}
                  </div>
                )}
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Publications;
