import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import ProjectModal from "./ProjectModal";

const Work: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filters = ["All", "Web", "App", "Design", "AI/ML", "Embedded"];

  const projects = [
    {
      id: 7,
      title: "MeetStream Video Conferencing",
      category: "Web",
      image: "",
      demo: "https://meet-stream-sigma.vercel.app/",
      description:
        "Real-time video conferencing platform with Clerk authentication, protected rooms, WebRTC audio and video, and live chat over a custom Socket.io signaling layer.",
      created: "Aug 2026 - Sept 2026",
      technologies: "React.js, Node.js, Express.js, Socket.io, WebRTC, Clerk",
      role: "Full Stack Developer",
      viewLink: "https://meet-stream-sigma.vercel.app/",
    },
    {
      id: 8,
      title: "Customer Churn Prediction and Retention Dashboard",
      category: "AI/ML",
      image: "",
      demo: "",
      description:
        "PostgreSQL pipeline for RFM segmentation, cohort retention and lifetime value, an XGBoost churn model explained with SHAP, and a Power BI dashboard.",
      created: "Oct 2026 - Nov 2026",
      technologies:
        "PostgreSQL, Python, Pandas, Scikit-learn, XGBoost, SHAP, Power BI",
      role: "Data Analyst and ML Developer",
      viewLink: "",
    },
    {
      id: 9,
      title: "Compliance Document Intelligence RAG Pipeline",
      category: "AI/ML",
      image: "",
      demo: "",
      description:
        "Question answering over compliance questionnaires and policy PDFs using semantic chunking, hybrid BM25 and vector retrieval, and Ragas evaluation, served through FastAPI.",
      created: "Jan 2026 - Mar 2026",
      technologies:
        "Python, LangChain, FastAPI, ChromaDB, Hugging Face, Docker",
      role: "AI Developer",
      viewLink: "",
    },
    {
      id: 10,
      title: "ESP32 Thermal Night Vision System",
      category: "Embedded",
      image: "",
      demo: "https://github.com/shashank-1-2/ESP32-Thermal-NightVision-System",
      description:
        "Smart surveillance system with thermal and visible video, ultrasonic alerts, a servo pan-tilt mount and an onboard web server for Wi-Fi streaming and control.",
      created: "Jan 2026 - Apr 2026",
      technologies: "ESP32-CAM, Embedded C/C++, MLX90640, I2C",
      role: "Embedded Developer",
      viewLink:
        "https://github.com/shashank-1-2/ESP32-Thermal-NightVision-System",
    },
    {
      id: 11,
      title: "Microwave Extraction Profile Prediction (MLP)",
      category: "AI/ML",
      image: "",
      demo: "https://doi.org/10.1016/j.afres.2026.102733",
      description:
        "Neural network that predicts 11 phytochemical properties from microwave power and time, with a validation R² of 0.73.",
      created: "Aug 2025 - Dec 2025",
      technologies: "Python, Scikit-learn, Pandas, NumPy",
      role: "ML Developer",
      viewLink: "https://doi.org/10.1016/j.afres.2026.102733",
    },
    {
      id: 1,
      title: "RazorPay Website (Clone)",
      category: "Web",
      image:
        "https://d6xcmfyh68wv8.cloudfront.net/blog-content/uploads/2025/07/Kaisori-Blog.png",
      demo: "https://shashank-1-2.github.io/Razorpay-ui-clone-/",
      description:
        "A modern payment gateway website interface inspired by Razorpay’s official design, showcasing clean layout, responsive sections, and interactive elements.",
      created: "26 Jun 2025",
      technologies: "React, Tailwind CSS, Node.js",
      role: "Frontend Developer",
      viewLink: "https://shashank-1-2.github.io/Razorpay-ui-clone-/",
    },
    {
      id: 2,
      title: "Apple iPhone 15 Landing Page Design & Build",
      category: "App",
      image:
        "https://iplanet.one/cdn/shop/files/iPhone15Pro_hero_large_2x_iPhone15Pro.png?1694017832269",
      demo: "https://shashank-1-2.github.io/iPhone-15/",
      description:
        "A premium and responsive Apple iPhone 15 product website featuring elegant UI, GSAP animations, and high-resolution visuals for an immersive experience.",
      created: "4 Jul 2025",
      technologies: "React, Tailwind CSS, GSAP",
      role: "Frontend",
      viewLink: "https://shashank-1-2.github.io/iPhone-15/",
    },
    {
      id: 3,
      title: "Hypercars Slider Animation Interface",
      category: "Design",
      image:
        "https://i.pinimg.com/736x/5f/17/a9/5f17a9a0bb580779debf43858b44e2a4.jpg",
      demo: "https://shashank-1-2.github.io/Slider-Carousel-Animation/",
      description:
        "A visually stunning slider showcasing luxury hypercars with smooth GSAP animations, interactive transitions, and responsive layout — designed for an immersive user experience.",
      created: "14 Jul 2025",
      technologies: "Figma, Photoshop, Illustrator",
      role: "UI/UX Designer & Frontend Developer",
      viewLink: "https://shashank-1-2.github.io/Slider-Carousel-Animation/",
    },
    {
      id: 4,
      title: "AI Image Generator App",
      category: "App",
      image: "https://static.digit.in/banner-3.jpg",
      demo: "https://shashank-1-2.github.io/Image-Generator/",
      description:
        "A powerful AI image generation web app built with a full-stack architecture, integrating a modern frontend with a Clipdrop API-powered backend to generate stunning visuals from text prompts.",
      created: "June 2025 - July 2025",
      technologies:
        "React, Tailwind CSS, Node.js, TypeScript, Vite, Clipdrop API",
      role: "Full Stack Developer",
      viewLink: "https://shashank-1-2.github.io/Image-Generator/",
    },
    // {
    //   id: 5,
    //   title: 'Restaurant Brand Package',
    //   category: 'Design',
    //   image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400',
    //   demo: '#',
    //   description: 'Complete branding package for a premium restaurant including menu design, signage, and digital assets.',
    //   created: '18 Dec 2024',
    //   technologies: 'Photoshop, InDesign, Figma',
    //   role: 'Brand Designer',
    //   viewLink: 'www.restaurant-brand.com',
    // },
    {
      id: 6,
      title: "Personal Portfolio Website UI Design & Build",
      category: "Web",
      image:
        "https://cdn.prod.website-files.com/606a802fcaa89bc357508cad/61701b4e166c837543d8f0ce_2_How%20To%20a%20Create%20Personal%20Portfolio%20Website-p-1600.png",
      demo: "https://shashank-1-2.github.io/Portfolio-Project/",
      description:
        "Personal portfolio website showcasing creative work with smooth animations and responsive design.",
      created: "20 Jul 2025",
      technologies: "React, TypeScript, Tailwind",
      role: "Full Stack Developer",
      viewLink: "https://shashank-1-2.github.io/Portfolio-Project/",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const handleProjectClick = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };
  return (
    <>
      <section id="project" className="min-h-screen px-8 lg:ml-16 py-20">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <p className="text-purple-700 text-lg mb-2">My Portfolio</p>
            <h2 className="text-5xl font-bold text-white">Recent Work</h2>
          </div>

          {/* Filters */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap justify-center gap-2 bg-neutral-900 p-2 rounded-lg">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                    activeFilter === filter
                      ? "bg-purple-700 text-white"
                      : "text-gray-400 hover:text-white hover:bg-gray-700"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-neutral-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-purple-900 to-neutral-900 text-white text-xl font-bold text-center">
                      {project.title}
                    </div>
                  )}
                </div>

                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => handleProjectClick(project)}
                    className="bg-purple-700 hover:bg-purple-900 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300 flex items-center space-x-2"
                  >
                    <span>Demo</span>
                    <ExternalLink size={16} />
                  </button>
                </div>

                <div className="p-6">
                  <h3 className="text-white font-bold text-lg mb-2">
                    {project.title}
                  </h3>
                  <button
                    onClick={() => handleProjectClick(project)}
                    className="text-purple-900 hover:text-purple-700 font-medium flex items-center space-x-1 transition-colors duration-300"
                  >
                    <span>Demo</span>
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
};

export default Work;
