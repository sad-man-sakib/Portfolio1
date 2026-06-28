'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Card } from '@/components/ui/Card';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import type { Project } from '@/types/project';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="h-full"
    >
      <Card
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        role="button"
        tabIndex={0}
        variant="glass"
        padding="none"
        className={cn(
          'group relative h-full w-full overflow-hidden text-left',
          'transition-transform duration-500 hover:-translate-y-2'
        )}
      >
        {/* Cover Image Placeholder */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
          {/* We use a colored gradient/pattern as a placeholder until images are added */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
          
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-background/20 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100 flex items-center justify-center">
            <div className="rounded-full bg-accent text-white p-3 transform translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <Heading level={3} size="xl" className="group-hover:text-accent transition-colors">
              {project.title}
            </Heading>
            <span className="shrink-0 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground-muted">
              {project.year}
            </span>
          </div>

          <Text size="base" className="line-clamp-2">
            {project.shortDescription}
          </Text>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span 
                key={tech} 
                className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-foreground-muted"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-foreground-muted">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
