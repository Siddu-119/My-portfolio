import React from 'react';
import ProjectCard from './ProjectCard';
import sdmPreview from '../assets/projects/sdm-polytechnic-preview.png';

export default function ProjectSDM() {
  return (
    <ProjectCard
      category="Web Development Project"
      title="SDM Polytechnic Clone Website"
      imageSrc={sdmPreview}
      imageAlt="SDM Polytechnic Clone Website live demo preview"
      descriptionItems={[
        'Built a functional clone of SDM Polytechnic using React, HTML, CSS, and JavaScript.',
        'Replicated core features: responsive navigation, media elements, and interactive sections.',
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
        'Hands-on debugging and workflow experience.',
        'Strengthened front-end development understanding.',
      ]}
      liveDemoUrl="https://collagewebsitclon.vercel.app/"
      repositoryUrl="https://github.com/Siddu-119/Collegeclonewebsite"
    />
  );
}
