import React from 'react';
import { IconCloud } from './IconCloud';

interface Technology {
  name: string;
  logo: string;
  color: string;
}

interface TechGlobeProps {
  technologies: Technology[];
}

const TechGlobe: React.FC<TechGlobeProps> = ({ technologies }) => {
  // Extract image URLs from technologies
  const imageUrls = technologies.map(tech => tech.logo);

  return (
    <div className="flex justify-center items-center">
      <div className="relative">
        <IconCloud images={imageUrls} />
        <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-50 animate-pulse"></div>
      </div>
    </div>
  );
};

export default TechGlobe;