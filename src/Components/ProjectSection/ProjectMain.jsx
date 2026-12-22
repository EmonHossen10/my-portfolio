import React from "react";
import ProjectsText from "./ProjectsText";
import SingleProject from "./SingleProject";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const projects = [
  {
    name: "Quick Grab",
    category: "fullstack",
    featured: true,
    description:
      "A modern full-stack restaurant and food ordering web application. Features an interactive menu, category-based food ordering, live shopping cart, user authentication, and seamless frontend-backend API integration.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST API"],
    picture: "/images/quick-grab.jpg",
    githubLink: "https://github.com/EmonHossen10/quick-grab-client",
    liveLink: "https://quick-grab-frontend.vercel.app/",
  },
];

const ProjectMain = () => {
  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <ProjectsText />

        {/* Projects Grid */}
        <div
          className={
            projects.length === 1
              ? "max-w-[540px] mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          }
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              variants={fadeIn("up", index * 0.15)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="h-full"
            >
              <SingleProject project={project} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectMain;
