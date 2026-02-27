"use client";
import { motion } from "framer-motion";
const projects = [
  {
    title: "Home Lab Penetration Testing",
    description:
      "Designed and deployed a virtual lab environment for vulnerability assessment and penetration testing.",
    tools: ["Nmap", "Wireshark", "Burp Suite", "Linux"],
  },
  {
    title: "Network Traffic Analysis",
    description:
      "Captured and analyzed suspicious network packets to identify abnormal traffic behavior.",
    tools: ["Wireshark", "TCP/IP", "Linux"],
  },
  {
    title: "Linux System Hardening",
    description:
      "Configured firewall rules and secured Linux services to reduce attack surface.",
    tools: ["Linux", "Firewall", "Security Patching"],
  },
  {
    title: "IoT Device Security Testing",
    description:
      "Tested embedded device communication security and analyzed authentication weaknesses.",
    tools: ["MicroPython", "Embedded Systems", "Packet Analysis"],
  },
]; 
// projects box:  tittle; description; tools

export default function Projects() {
  console.log("Projects rendered");
  return (
    <main className="min-h-screen bg-black text-white p-10">


      <h1 className="text-4xl font-bold mb-12 text-center">
        Projects
      </h1>


      <div className="grid md:grid-cols-2 gap-8">  {/* Grid  md:grid-cols-2: 2 columns  gap-8: gap */}
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="border border-gray-700 p-6 rounded-xl hover:scale-105 transition duration-300"
          >
            <h2 className="text-2xl font-bold">
              {project.title}
            </h2>

            <p className="text-gray-400 mt-3">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tools.map((tool, i) => (
                <span
                  key={i}
                  className="bg-gray-800 px-3 py-1 rounded-full text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </main>
  );
}