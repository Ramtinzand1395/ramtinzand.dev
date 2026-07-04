import { lazy } from 'react';
import { motion } from 'framer-motion';
import { pageTransition } from '../animations/variants';
import { SEO } from '../components/SEO';
import { Hero } from '../sections/Hero';

const About = lazy(() => import('../sections/About').then((module) => ({ default: module.About })));
const Skills = lazy(() => import('../sections/Skills').then((module) => ({ default: module.Skills })));
const Services = lazy(() => import('../sections/Services').then((module) => ({ default: module.Services })));
const Experience = lazy(() => import('../sections/Experience').then((module) => ({ default: module.Experience })));
const Projects = lazy(() => import('../sections/Projects').then((module) => ({ default: module.Projects })));
const Statistics = lazy(() => import('../sections/Statistics').then((module) => ({ default: module.Statistics })));
const Testimonials = lazy(() => import('../sections/Testimonials').then((module) => ({ default: module.Testimonials })));
const BlogPreview = lazy(() => import('../sections/BlogPreview').then((module) => ({ default: module.BlogPreview })));
const Pricing = lazy(() => import('../sections/Pricing').then((module) => ({ default: module.Pricing })));
const FAQ = lazy(() => import('../sections/FAQ').then((module) => ({ default: module.FAQ })));
const Contact = lazy(() => import('../sections/Contact').then((module) => ({ default: module.Contact })));

export const HomePage = () => (
  <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit">
    <SEO />
    <Hero />
    <About />
    <Skills />
    <Experience />
    <Services />
    <Projects />
    <Statistics />
    <Testimonials />
    <BlogPreview />
    <Pricing />
    <FAQ />
    <Contact />
  </motion.div>
);
