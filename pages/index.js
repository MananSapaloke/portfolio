'use client'

import React, { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  SunIcon, 
  MoonIcon, 
  ArrowDownTrayIcon, 
  EnvelopeIcon,
  CodeBracketIcon,
  ChartBarIcon,
  CircleStackIcon as DatabaseIcon,
  CpuChipIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'
import { 
  CodeBracketIcon as CodeBracketSolid,
  ChartBarIcon as ChartBarSolid,
  CircleStackIcon as DatabaseSolid,
  CpuChipIcon as CpuChipSolid
} from '@heroicons/react/24/solid'

// ---------- CONFIG - Edit these values ----------
const YOUR_NAME = 'Manan Sapaloke'
const TAGLINE = 'Aspiring Data Analyst'
const SHORT_DESC = "Transforming complex data into actionable business insights. Specialized in statistical analysis, data visualization, and predictive modeling to drive strategic decision-making and measurable growth across industries."
const resumeLink = 'https://drive.google.com/drive/folders/1HQBGSYviyp-59IQtUk8YcMZOwScDNmyu?usp=sharing'
const githubLink = 'https://github.com/manansapaloke'
const linkedinLink = 'https://www.linkedin.com/in/manansapaloke/'
const email = 'manansapalok@gmail.com'


const PROJECTS = [
  {
    title: 'National Urban Green Cover',
    desc: 'NDVI Trend Analysis for Indian Cities (2010-2023). Interactive Power BI dashboard analyzing urban green cover trends across 10 major Indian cities using satellite-derived vegetation data.',
    tech: ['Power BI', 'DAX', 'Python', 'Data Visualization'],
    github: 'https://github.com/MananSapaloke/NDVI-Trend-Analysis-for-Indian-Cities',
    demo: '#',
    image: '/Urban Green Cover (2).png'
  },
  {
    title: 'PopcornPicks Movie Recommender',
    desc: 'AI-powered movie recommendation system built with Python, Streamlit, and Scikit-learn. Features collaborative filtering, content-based recommendations, and movie exploration tools.',
    tech: ['Streamlit', 'Python', 'TMDb API', 'Scikit-learn'],
    github: 'https://github.com/MananSapaloke/PopcornPicks-Movie-Recommender',
    demo: '#',
    image: '/PopcornPicks.png'
  },
  {
    title: 'India Air Quality Analysis',
    desc: 'Analyzed 1.5M+ air quality records across India using Python, SQL, and Power BI. Built interactive dashboards and uncovered key trends like evening PM2.5 spikes and winter pollution patterns, providing insights for policymakers.',
    tech: ['Python', 'Power BI', 'SQL', 'Data Visualization'],
    github: 'https://github.com/MananSapaloke/India-Air-Quality-Analysis',
    demo: '#',
    image: '/India Air Quality Analysis.png'
  },
  {
    title: 'CreditLens',
    desc: 'CreditLens is a predictive analytics dashboard that identifies loan default risks and provides actionable insights into customer credit behavior.',
    tech: ['Python', 'Machine Learning', 'Data Analytics', 'Dashboard'],
    github: 'https://github.com/MananSapaloke/credit-project',
    demo: '#',
    image: '/CreditLens.png'
  },
]

const INTERNSHIPS = [
  {
    company: 'Musafir India Trip',
    role: 'Data Analysis Intern',
    duration: 'May 2025 - July 2025',
    desc: 'Built and validated forecasting models (Prophet, XGBoost) to predict demand for 20+ destinations. Automated ETL pipelines for 50K+ multi-source records, reducing data preprocessing time by 80%. Conducted in-depth analysis of flight and freight patterns to and from India, uncovering key travel and logistics trends. Translated insights on customer behavior and seasonal demand shifts into strategic recommendations that optimized business growth and operational efficiency.',
    logo: '/musafirindiatrip.jpg'
  },
  {
    company: 'MedXAI',
    role: 'AI Intern',
    duration: 'May 2024 - Aug 2024',
    desc: 'Developed advanced medical image analysis models leveraging YOLOv8 and TensorFlow to detect and classify abnormalities in healthcare datasets. Optimized model runtime by 20% through performance tuning and efficient pipeline design, enhancing real-time diagnostic capabilities. Contributed to the development of AI-driven healthcare solutions aimed at improving medical diagnosis accuracy and supporting clinical decision-making.',
    logo: '/medxai.jpg'
  },
]

const SKILLS = [
  { name: 'Python', level: 90, icon: '⚡' },
  { name: 'Machine Learning', level: 85, icon: '🧠' },
  { name: 'Data Analytics', level: 92, icon: '📊' },
  { name: 'SQL', level: 88, icon: '💾' },
  { name: 'MS Office', level: 80, icon: '📋' },
  { name: 'Power BI', level: 85, icon: '📈' },
]

const EDUCATION = [
  {
    degree: 'B.Tech in Electronics & Computer Engineering',
    school: 'VIT Chennai',
    year: '2022 - 2026',
    gpa: 'CGPA: 8.66'
  },
  {
    degree: 'Class XII',
    school: 'Greenwood Public School, Gwalior',
    year: '2021',
    gpa: '97%'
  },
  {
    degree: 'Class X',
    school: 'Greenwood Public School, Gwalior',
    year: '2019',
    gpa: '95.6%'
  }
]

const POSITIONS = [
  {
    role: 'Project Lead',
    organization: 'Enactus VIT Chennai',
    duration: '2023 - Present',
    desc: 'Led sustainable development projects generating revenue of ₹2,00,000+ with 35% CAGR. Managed team of 15+ members and coordinated with multiple stakeholders.',
    achievements: ['Revenue ₹2,00,000+', '35% CAGR', 'Team of 15+ members'],
    logo: '/enactus.png'
  },
  {
    role: 'Core Committee Member',
    organization: 'TechnoVIT \'23 & \'24, Vibrance \'24',
    duration: '2023 - 2025',
    desc: 'Managed events with 30,000+ attendees, handled guest care, and coordinated logistics for major technical and cultural festivals.',
    achievements: ['30,000+ attendees', 'Guest care management', 'Event coordination'],
    logo: '/technovit.png'
  },
  {
    role: 'Member',
    organization: 'Event Managers Club',
    duration: '2022 - 2024',
    desc: 'Part of the team that organized 10+ events annually with a cumulative footfall of 20,000+. Gained hands-on experience across operations, content creation, design, marketing, and finance.',
    achievements: ['10+ events annually', '20,000+ footfall', 'Operations, content, design, marketing & finance'],
    logo: '/eventmanagersclub.jpg'
  },
]

const ACHIEVEMENTS = [
  {
    title: 'HSBC Hackathon Zonal Finalist',
    year: '2024',
    category: 'Hackathon',
    desc: 'Reached zonal finals in HSBC hackathon, showcasing innovative solutions in fintech domain.'
  },
  {
    title: 'Temenos-SRM Hackathon Finalist',
    year: '2024',
    category: 'Hackathon',
    desc: 'Finalist in Temenos-SRM hackathon, demonstrating expertise in banking technology solutions.'
  },
  {
    title: 'Enactus Nationals - 4th Place',
    year: '2023',
    category: 'Entrepreneurship Exposition',
    desc: 'Secured 4th place nationally in Enactus competition for sustainable development projects.'
  },
]

const ACADEMIC_ACHIEVEMENTS = [
  {
    title: 'Data Analytics Bootcamp',
    year: '2024',
    organization: 'Udemy',
    desc: 'Comprehensive bootcamp covering data analysis, visualization, and statistical modeling techniques.'
  },
  {
    title: 'Cloud Infrastructure 2025 Certified AI Foundations Associate',
    year: '2024',
    organization: 'Oracle',
    desc: 'Certified in Oracle Cloud Infrastructure and AI foundations for modern data platforms.'
  },
  {
    title: 'Data Platform 2025 Certified Foundations Associate',
    year: '2024',
    organization: 'Oracle',
    desc: 'Certified in Oracle Data Platform fundamentals and database management systems.'
  },
  {
    title: 'Google Data Studio',
    year: '2023',
    organization: 'Udemy',
    desc: 'Mastered Google Data Studio for creating interactive dashboards and data visualizations.'
  },
  {
    title: 'Introduction to Python',
    year: '2023',
    organization: 'IBM',
    desc: 'Comprehensive Python programming course covering data structures, algorithms, and data science applications.'
  },
]

// Navbar Component
function Navbar({ dark, setDark }) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a 
          href="#hero" 
          className="font-bold text-xl gradient-text"
          whileHover={{ scale: 1.05 }}
        >
          {YOUR_NAME}
        </motion.a>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a>
          <a href="#internships" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Experience</a>
          <a href="#positions" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Co-curricular</a>
          <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projects</a>
          <a href="#achievements" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Achievements</a>
          <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</a>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

// Hero Section Component
function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 300], [0, 50])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            style={{ y, opacity }}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-5xl lg:text-7xl font-bold mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Hey, I'm
            </motion.h1>
            <motion.h1 
              className="text-5xl lg:text-7xl font-bold mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="gradient-text">{YOUR_NAME}</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {TAGLINE}
            </motion.p>
            
            <motion.p 
              className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {SHORT_DESC}
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.a
                href={resumeLink}
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
                Download Resume
              </motion.a>
              
              <motion.a
                href="#contact"
                className="btn-secondary inline-flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <EnvelopeIcon className="h-5 w-5 mr-2" />
                Contact Me
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="w-80 h-80 mx-auto relative">
              {/* Professional headshot */}
              <div className="w-full h-full rounded-full overflow-hidden shadow-2xl ring-4 ring-white dark:ring-gray-800">
                <img
                  src="/manan-headshot.jpg"
                  alt="Manan Sapaloke - Professional Headshot"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              
              {/* Floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <CodeBracketSolid className="h-8 w-8" />
              </motion.div>
              
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white text-2xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <ChartBarSolid className="h-8 w-8" />
              </motion.div>
              
              <motion.div
                className="absolute top-1/2 -right-8 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <DatabaseSolid className="h-6 w-6" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

// About Section Component
function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Passionate about turning data into insights and building solutions that make a difference
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              I'm a final-year Electronics and Computer Engineering student at VIT Chennai specializing in data analysis and machine learning. My expertise includes Python, SQL, statistical modeling, and data visualization tools like Power BI.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              During internships at MedXAI and Musafir India Trip, I developed predictive models and automated ETL processes for large datasets. I'm passionate about transforming complex data into strategic business insights that drive measurable outcomes.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              My certifications and academic scholarships reflect my commitment to continuous learning in the analytics domain. I thrive on solving challenging problems through data-driven approaches and am eager to contribute to impactful technological solutions.
            </p>

          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <AcademicCapIcon className="h-6 w-6 mr-3 text-blue-600" />
              Education
            </h3>
            
            {EDUCATION.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-800"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                <h4 className="font-semibold text-lg">{edu.degree}</h4>
                <p className="text-gray-600 dark:text-gray-300">{edu.school}</p>
                <p className="text-sm text-gray-500">{edu.year} • {edu.gpa}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Projects Section Component
function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden card-hover flex flex-col"
            >
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full object-cover ${project.title === 'CreditLens' ? 'object-center' : ''}`}
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-3 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Internships Section Component
function InternshipsSection() {
  return (
    <section id="internships" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Work Experience</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            My professional journey and internships
          </p>
        </motion.div>

        <div className="space-y-8">
          {INTERNSHIPS.map((internship, index) => (
            <motion.div
              key={index}
              initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg card-hover"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center overflow-hidden">
                  <img
                    src={internship.logo}
                    alt={internship.company}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-xl font-bold">{internship.role}</h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{internship.duration}</span>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-3">
                    {internship.company}
                  </h4>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {internship.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Positions of Responsibility Section Component
function PositionsSection() {
  return (
    <section id="positions" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Positions of Responsibility</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Leadership roles and organizational contributions
          </p>
        </motion.div>

        <div className="space-y-8">
          {POSITIONS.map((position, index) => (
            <motion.div
              key={index}
              initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg card-hover"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center overflow-hidden">
                  <img
                    src={position.logo}
                    alt={position.organization}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-xl font-bold">{position.role}</h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{position.duration}</span>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-3">
                    {position.organization}
                  </h4>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    {position.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {position.achievements.map((achievement, achIndex) => (
                      <span
                        key={achIndex}
                        className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded-full"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Achievements Section Component
function AchievementsSection() {
  return (
    <section id="achievements" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Achievements</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Recognition and accomplishments in competitions and hackathons
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">🏆</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{achievement.year}</span>
              </div>
              
              <h3 className="font-semibold text-lg mb-2">{achievement.title}</h3>
              <p className="text-sm text-blue-600 dark:text-blue-400 mb-3">{achievement.category}</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {achievement.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Academic Achievements Section Component
function AcademicAchievementsSection() {
  return (
    <section id="academic-achievements" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">My Certifications</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Professional certifications and academic recognition
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACADEMIC_ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-lg card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">🎓</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{achievement.year}</span>
              </div>
              
              <h3 className="font-semibold text-lg mb-2">{achievement.title}</h3>
              <p className="text-sm text-green-600 dark:text-green-400 mb-3">{achievement.organization}</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {achievement.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Skills Section Component
function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-semibold text-lg">{skill.name}</span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
              </div>
              
              <div className="progress-track">
                <motion.div
                  className="progress-fill bg-gradient-to-r from-blue-500 to-purple-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section Component
function ContactSection() {

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Let's work together to build something amazing
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a
                  href={`mailto:${email}`}
                  className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl hover:shadow-lg transition-all duration-300 border border-red-200 dark:border-red-800"
                >
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h3.819v9.273L12 8.64l6.545 4.454V3.821h3.819A1.636 1.636 0 0 1 24 5.457z"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Gmail</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{email}</p>
                  </div>
                </a>
                
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
                >
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-white">GitHub</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">View my projects</p>
                  </div>
                </a>
                
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl hover:shadow-lg transition-all duration-300 border border-blue-200 dark:border-blue-800"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-white">LinkedIn</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Connect with me</p>
                  </div>
                </a>
              </div>
            </div>

          </motion.div>
        </div>
        
        {/* Copyright */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © 2025 Manan Sapaloke. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}


// Main Component
export default function Home() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    // Initialize dark mode from localStorage
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') setDark(true)
  }, [])

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar dark={dark} setDark={setDark} />
      <HeroSection />
      <AboutSection />
      <InternshipsSection />
      <PositionsSection />
      <ProjectsSection />
      <AchievementsSection />
      <AcademicAchievementsSection />
      <SkillsSection />
      <ContactSection />
    </div>
  )
}

