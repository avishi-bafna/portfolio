import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../hoc';
import style from './styles/about.module.css';
import { textVariant, fadeIn } from '../utils/motion';

const About = () => (
  <>
    <motion.h1 variants={textVariant()} className={style.title}>
      About Me
    </motion.h1>
    <div className={style.para}>
      <motion.p variants={fadeIn('', '', 0.5, 1)} className={style.text}>
        Hey there! I&apos;m
        {' '}
        <a
          href="https://www.linkedin.com/in/avishi-bafna/"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          Avishi Bafna,
        </a>
        {' '}
        a full-stack developer with 2+ years of experience building scalable backend systems and modern web applications. I specialize in API development, microservices architecture, and creating intuitive no-code solutions that streamline operations. Currently at Purplle in Mumbai, I&apos;ve worked on high-impact migrations that significantly reduced API latency and delivered end-to-end internal tools used across the organization.
      </motion.p>
      <motion.p variants={fadeIn('', '', 1, 1)} className={style.text}>
        My technical journey has been dynamic and hands-on. I&apos;ve migrated critical services from PHP to Node.js while maintaining backward compatibility, designed robust microservices with Redis caching and Datadog observability, and built sophisticated React UIs with Tailwind CSS and Ant Design. Working with DronaHQ-based internal tools, I&apos;ve collaborated directly with product and engineering teams to deliver solutions that automate key workflows and reduce manual effort.
      </motion.p>
      <motion.p variants={fadeIn('', '', 1.25, 1)} className={style.text}>
        I&apos;m a Gold Medalist from MIT ADT University (CGPA: 9.08/10) and was
        {' '}
        <a
          href="https://www.youtube.com/watch?v=0cknOI8-oJM"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          featured in Google Cloud&apos;s Facilitator Program
        </a>
        {' '}
        for my contributions. I believe in pragmatic, documentation-driven development and thrive in cross-functional environments where clear communication meets technical excellence. When I&apos;m not optimizing APIs or designing data models, I&apos;m exploring new technologies and building side projects—from AI-powered text-to-speech apps to charity platforms connecting users with NGOs. I also enjoy expressing my creativity through singing and painting, which provide a perfect balance to my technical work.
      </motion.p>
      <motion.p variants={fadeIn('', '', 1.25, 1)} className={style.text}>
        Ready to bring your project to life? Reach out—I&apos;m excited to collaborate!
        {' '}
        <a
          href="https://drive.google.com/file/d/1YPRRhUHM5a9bO8T-QuSx1_r08wEtbjSN/view"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          Check out my resume
        </a>
        {' '}
        for more insights into my journey and qualifications.
      </motion.p>
    </div>
  </>
);

export default SectionWrapper(About, 'about', '');
