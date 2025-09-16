import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";


const ProjectCard = ({ name, description, tags, image, source_code_link }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
      className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl border border-gray-800 hover:border-gray-700 transition-all duration-300 flex flex-col"
    >
      <div className="relative w-full h-40 sm:h-48 flex-shrink-0">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
      </div>
      <div className="p-4 sm:p-6 flex-1 flex flex-col">
        <h3 className="text-white text-lg sm:text-xl font-semibold mb-2 flex-shrink-0">{name}</h3>
        <p className="text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4 flex-shrink-0">
          {tags.map((tag) => (
            <span
              key={tag.name}
              className={`text-xs font-medium px-2 py-1 rounded-full ${tag.color}`}
            >
              {tag.name}
            </span>
          ))}
        </div>
        <a
          href={source_code_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#915eff] text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-[#7a3de6] transition-colors duration-300 self-start mt-auto"
        >
          View Code
        </a>
      </div>
    </motion.div>
  );
};

const WorksComponent = () => {
  return (
    <>
      {/* Section Header */}
      <motion.div variants={textVariant()} className="mt-4 text-center md:text-left">
        <p className={styles.sectionSubText}>My Work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      {/* Description */}
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary text-base max-w-3xl mx-auto text-center md:text-left mt-4 leading-relaxed"
      >
        Following projects showcase my skills and experience through real-world examples of my work.
        Each includes a brief description with links to code repositories. It reflects my ability
        to solve complex problems, integrate AI models, and build full-stack applications effectively.
      </motion.p>

      {/* Projects Grid */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};


const Works = SectionWrapper(WorksComponent, "projects");

export default Works;