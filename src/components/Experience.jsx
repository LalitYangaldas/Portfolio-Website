import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

import { motion } from 'framer-motion';
import { styles } from '../styles';
import { experiences } from '../constants';
import { SectionWrapper } from '../hoc';
import { textVariant } from '../utils/motion';


const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      key={experience.title}
      contentStyle={{ background: '#1d1f21', color: '#fff' }}
      contentArrowStyle={{ borderRight: '7px solid #232631' }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex items-center justify-center w-full h-full">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-[60%] h-[60%] object-contain"
          />
        </div>
      }
    >
      <h3 className="text-white text-[24px] font-bold">{experience.title}</h3>
      <p className="text-secondary text-[16px] font-semibold mt-1 mb-3">
        {experience.company_name}
      </p>
      <ul className="mt-5 list-disc ml-5 space-y-2">
        {experience.points.map((point, index) => (
          <li key={`point-${index}`} className="pl-1 text-white-100 text-[14px] leading-relaxed">
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};


const ExperienceComponent = () => {
  return (
    <>
      {/* Section Header */}
      <motion.div variants={textVariant()} className="mt-4 text-center">
        <p className={styles.sectionSubText}>What I have accomplished so far</p>
        <h2 className={styles.sectionHeadText}>Work & Projects</h2>
      </motion.div>

      {/* Timeline */}
      <div className="mt-20 flex flex-col">
        <VerticalTimeline layout="1-column" lineColor="#232631">
          {experiences.map((experience, index) => (
            <ExperienceCard key={`experience-${index}`} experience={experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};


const Experience = SectionWrapper(ExperienceComponent, "work");

export default Experience;