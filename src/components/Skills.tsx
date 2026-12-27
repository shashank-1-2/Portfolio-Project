import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const groups: Record<string, string> = {
  "Programming Languages":
    "Java, C/C++, Python, SQL, JavaScript, TypeScript, VHDL, SystemVerilog",
  "Java & Backend":
    "Core Java, Spring Framework, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, JDBC, Servlets/JSP, Spring Security, JWT, OAuth2, REST APIs, Microservices, Apache Kafka, JUnit, Log4j, FastAPI, Flask, PyTest",
  "Web Development":
    "React.js, Next.js, Node.js, Express.js, Tailwind CSS, Vite, Socket.io, WebRTC",
  "AI, NLP & LLMs":
    "RAG Pipelines, Small Language Models, Prompt Engineering, NeMo Guardrails, Llama Guard, Ragas, TruLens, LangChain, LlamaIndex, Hugging Face Transformers",
  "Data & ML":
    "NumPy, Pandas, Scikit-learn, XGBoost, SHAP, Feature Engineering, ETL Data Pipelines, Document Parsing, Vector Embeddings, ChromaDB, FAISS, PostgreSQL (pgvector), Power BI",
  "FPGA & Embedded Systems":
    "Intel Quartus Prime, Quartus II, Platform Designer (QSys), AMD Vivado, Vitis, ModelSim, SignalTap, ARM Cortex, Nios II, Embedded Linux, Yocto Project, I2C, SPI, UART",
  "Electronics & EDA":
    "Cadence Virtuoso, NI Multisim, MATLAB, Simulink, Analog Circuit Design, Op-Amps, MOSFET/BJT Amplifiers, Signal Processing",
  "DevOps & Tools":
    "Git, GitHub, Maven, Gradle, Docker, AWS, Jenkins CI/CD, Ansible, Terraform, Linux/Bash, VS Code, Eclipse, IntelliJ IDEA, Postman, Jupyter Notebook",
  "Core Computer Science":
    "DSA, OOP, Operating Systems, DBMS, Computer Networks, System Design",
};

const Skills: React.FC = () => {
  const [selected, setSelected] = useState("Programming Languages");

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center px-8 lg:ml-16 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <p className="text-purple-700 text-lg mb-2">My Abilities</p>
          <h2 className="text-5xl font-bold text-white">My Skills</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-2">
            {Object.keys(groups).map((name) => (
              <button
                key={name}
                onClick={() => setSelected(name)}
                className={`w-full flex items-center justify-between text-left p-4 rounded-lg transition-all duration-300 ${
                  selected === name
                    ? "bg-black border-l-4 border-purple-800"
                    : "hover:bg-neutral-900"
                }`}
              >
                <span className="text-white font-bold text-lg">{name}</span>
                {selected === name ? (
                  <ChevronDown className="text-purple-700" size={20} />
                ) : (
                  <ChevronRight className="text-gray-400" size={20} />
                )}
              </button>
            ))}
          </div>

          <div className="bg-black p-8 rounded-lg">
            <h3 className="text-white text-xl font-bold mb-8">{selected}</h3>
            <ul className="flex flex-wrap gap-3">
              {groups[selected].split(", ").map((skill) => (
                <li
                  key={skill}
                  className="px-4 py-2 rounded-lg bg-neutral-900 border border-purple-800 text-gray-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
