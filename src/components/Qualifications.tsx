import React from "react";
import { GraduationCap, Briefcase, Calendar } from "lucide-react";

const Qualifications: React.FC = () => {
  const education = [
    {
      title: "Surendranath Centenary School (Ranchi)",
      subtitle: "Secondary School Examination, 2021",
      period: "2019-2021",
    },
    {
      title: "Surendranath Centenary School (Ranchi)",
      subtitle: "Senior Secondary School Examination, 2023",
      period: "2021-2023",
    },
    {
      title: "Birla Institute of Technology, Mesra",
      subtitle: "Electronics & Communication Engineering (B.Tech)",
      period: "2023-2027",
    },
  ];

  const experience = [
    {
      title: "Bhabha Atomic Research Centre, Mumbai",
      subtitle: "FPGA & Embedded Software Intern",
      period: "May 2026 - July 2026",
      points: [
        "Built FPGA-SoC solutions on Intel Arria 10 and AMD Versal VMK180 using VHDL/SystemVerilog, Nios II and ARM Cortex, and deployed Yocto-based Embedded Linux.",
        "Developed interrupt-driven hardware/software interfaces and handled board bring-up and firmware validation.",
        "Debugged boot, interrupt and integration issues using SignalTap, JTAG, UART and logic analyzers.",
      ],
    },
    {
      title: "ECE Society (BIT Mesra)",
      subtitle: "Core Coordinator",
      period: "Nov 2023 - Present",
    },
    {
      title: "Electronic Arts",
      subtitle: "Software Engineering Job Simulation",
      period: "Nov 2024 - Dec 2024",
    },
    {
      title: "Web Developer",
      subtitle: "Full-Stack Developer",
      period: "2025 - present",
    },
  ];

  const achievements = [
    "Co-authored a paper in Applied Food Research (Elsevier) on MLP regressor optimization, 2026",
    "Semifinalist, Amazon Hackathon 2025 (top 5% of 10,000+ participants)",
  ];

  const TimelineItem = ({ item }: { item: any }) => (
    <div className="relative flex items-stretch space-x-4">
      <div className="flex flex-col items-center">
        <div className="w-4 h-4 bg-purple-700 rounded-full"></div>
        <div className="w-px flex-1 min-h-16 bg-purple-700 mt-2"></div>
      </div>
      <div className="flex-1 pb-8">
        <h3 className="text-white font-bold text-lg">{item.title}</h3>
        <p className="text-gray-400 mb-2">{item.subtitle}</p>
        {item.points && (
          <ul className="list-disc pl-5 mb-2 max-w-md text-sm text-gray-400 space-y-1">
            {item.points.map((point: string) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <div className="flex items-center space-x-2 text-purple-700">
          <Calendar size={16} />
          <span className="text-sm">{item.period}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="qualification"
      className="min-h-screen flex items-center px-8 lg:ml-16 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <p className="text-purple-700 text-lg mb-2">My Journey</p>
          <h2 className="text-5xl font-bold text-white">Qualifications</h2>
        </div>

        <div className="flex justify-center">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Education */}
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <GraduationCap className="text-white" size={24} />
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>
              <div className="space-y-4">
                {education.map((item, index) => (
                  <TimelineItem key={index} item={item} />
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <Briefcase className="text-white" size={24} />
                <h3 className="text-2xl font-bold text-white">Experience</h3>
              </div>
              <div className="space-y-4">
                {experience.map((item, index) => (
                  <TimelineItem key={index} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Achievements
          </h3>
          <ul className="list-disc pl-5 text-gray-400 space-y-2">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Qualifications;
