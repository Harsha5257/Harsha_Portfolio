"use client";

// @flow strict

import { useEffect, useMemo, useState } from "react";
import { skillsData } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";
import Image from "next/image";

function SkillCard({ skill, index }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <div
      className={[
        "w-36 min-w-fit h-fit flex flex-col items-center justify-center transition-all duration-500 m-3 sm:m-5 rounded-lg group relative cursor-pointer",
        "hover:scale-[1.08] hover:-translate-y-1",
        mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
      ].join(" ")}
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      <div className="h-full w-full rounded-lg border border-[#1f223c] bg-[#11152c] shadow-none group-hover:border-violet-500 transition-all duration-500">
        <div className="flex -translate-y-[1px] justify-center">
          <div className="w-3/4">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-3 p-6 relative">
          <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="absolute -inset-2 bg-gradient-to-r from-pink-500/20 via-violet-500/20 to-cyan-500/20 blur-xl" />
          </div>
          <div className="h-8 sm:h-10">
            <Image
              src={skillsImage(skill)?.src}
              alt={skill}
              width={40}
              height={40}
              className="h-full w-auto rounded-lg"
            />
          </div>
          <p className="text-white text-sm sm:text-lg">{skill}</p>
        </div>
      </div>
    </div>
  );
}

function Skills() {
  const [active, setActive] = useState("technologies");
  const categories = useMemo(() => {
    const raw = {
      technologies: [
        "C",
        "Cplusplus",
        "Java",
        "Javascript",
        "Python",
        "HTML",
        "CSS",
        "PHP",
      ],
      backend: ["MySQL", "SQLite", "DBMS"],
      tools: [
        "Bootstrap",
        "Numpy",
        "Pandas",
        "Tensorflow",
        "Pytorch",
        "OpenCV",
        "Matlab",
        "Scikitlearn",
        "Seaborn",
        "Matplotlib",
        "Plotly",
        "Gradio",
        "Streamlit",
      ],
      softwares: [
        "Canva",
        "Photoshop",
        "PremierePro",
        "Microsoftoffice",
        "PowerBi",
        "Tableau",
        "VsCode",
        "Git",
        "Github",
        "MSExcel",
      ],
    };

    const toSet = (arr) => new Set(arr.map((s) => s.toLowerCase()));
    const normalized = Object.fromEntries(
      Object.entries(raw).map(([k, v]) => [k, toSet(v)])
    );

    const buckets = {
      technologies: [],
      backend: [],
      tools: [],
      softwares: [],
    };

    for (const skill of skillsData) {
      const key = skill.toLowerCase();
      if (normalized.technologies.has(key)) buckets.technologies.push(skill);
      else if (normalized.backend.has(key)) buckets.backend.push(skill);
      else if (normalized.tools.has(key)) buckets.tools.push(skill);
      else if (normalized.softwares.has(key)) buckets.softwares.push(skill);
    }

    return buckets;
  }, []);

  const tabs = [
    { key: "technologies", label: "Technologies" },
    { key: "backend", label: "Backend" },
    { key: "tools", label: "Tools" },
    { key: "softwares", label: "Softwares" },
  ];

  const activeSkills = categories[active] || [];

  return (
    <div id="skills" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl  opacity-20"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent  w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md font-semibold">
            Skills
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {/* Tabs */}
      <div className="w-full flex justify-center">
        <div className="inline-flex bg-[#0d1224] border border-[#1f223c] rounded-full p-1 shadow-sm">
          {tabs.map((t) => {
            const isActive = t.key === active;
            return (
              <button
                key={t.key}
                onClick={() => setActive(t.key)}
                className={[
                  "relative px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-full transition-all duration-300",
                  isActive
                    ? "text-white"
                    : "text-gray-300 hover:text-white",
                ].join(" ")}
              >
                <span className="relative z-10">{t.label}</span>
                {isActive && (
                  <span className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 shadow-[0_0_0_1px_rgba(0,0,0,0.2)]"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="w-full my-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 place-items-center">
          {activeSkills.map((skill, idx) => (
            <SkillCard key={`${active}-${skill}-${idx}`} skill={skill} index={idx} />
          ))}
        </div>

        {/* Subtle transition underline */}
        <div className="flex justify-center mt-8">
          <div className="w-3/4">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-pink-500 to-transparent w-full transition-all duration-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
