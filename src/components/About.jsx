import React from 'react';
import { Tilt } from 'react-tilt';
import { motion } from 'framer-motion'; // Now properly used!
import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt 
      options={{
        max: 45,
        scale: 1,
        speed: 450
      }}
      className="w-full"
    >
      <motion.div
        variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
        className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
      >
        <div className="bg-tertiary rounded-[20px] py-5 px-8 min-h-[280px] flex justify-evenly items-center flex-col">
          <img src={icon} alt={title} className="w-16 h-16 object-contain" />
          <h3 className="text-white text-[20px] font-bold text-center px-2">{title}</h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const AboutComponent = () => {
  return (
    <motion.div
      className="flex flex-col items-center"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      {/* Section Heading */}
      <motion.div variants={textVariant()} className="text-center">
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview</h2>
      </motion.div>

      {/* Description */}
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px] text-center"
      >
        Hi, I'm Lalit Yangaldas — a Full-Stack Developer & Data Science student passionate about building AI-powered web apps.
        I specialize in integrating models like Whisper AI and GPT to create smart solutions — from real-time transcription to interactive storytelling. My projects include PriceWise, FreeScribe, and an AI Story Generator, built with React, Node.js, and modern APIs.
        As a 2nd-place winner at Innoquest Ideathon 2024, I’m driven by innovation, clean code, and user-centric design.
        Let’s build something great together.
      </motion.p>

      {/* Service Cards */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </motion.div>
  );
};

// Wrap with HOC for section-level effects (e.g., stagger)
const About = SectionWrapper(AboutComponent, "about");

export default About;