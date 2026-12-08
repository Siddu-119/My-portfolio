import React from 'react';
import ProjectCard from './ProjectCard';
import sdmPreview from '../assets/projects/sdm-polytechnic-preview.png';

export default function ProjectSDM({ compact = false, animateAttr = 'more' }) {
  return (
    <ProjectCard
      compact={compact}
      animateAttr={animateAttr}
      category="Web Development Project"
      title="SDM Polytechnic Clone Website"
      imageSrc={sdmPreview}
      imageAlt="SDM Polytechnic Clone Website live demo preview"
      descriptionItems={[
        'Built a functional clone of SDM Polytechnic using React, HTML, CSS, and JavaScript.',
        'Implemented multi-page routing, department views, and reusable UI components.',
      ]}
      technologies={[
        'React',
        'React Router',
        'JavaScript',
        'HTML',
        'CSS',
        'Git',
        'GitHub',
        'Vercel',
      ]}
      highlights={[
        'Live deployment on Vercel.',
        'Strengthened front-end component architecture and debugging workflow.',
      ]}
      liveDemoUrl="https://collagewebsitclon.vercel.app/"
      repositoryUrl="https://github.com/Siddu-119/Collegeclonewebsite"
    />
  );
}
