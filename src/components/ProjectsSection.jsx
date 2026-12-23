// src/components/ProjectsSection.jsx

import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { audienceContent } from "../content/audienceContent";
import { projects } from "../content/projects";

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const Section = styled.section`
  padding: 5rem 2rem;
  background: linear-gradient(180deg, var(--bg) 0%, var(--bg-alt) 100%);
  min-height: 100vh;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 150%;
    height: 150%;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    animation: ${float} 20s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 2.5rem 1rem;
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Title = styled(motion.h2)`
  text-align: center;
  font-size: 3.5rem;
  margin-bottom: 1rem;
  font-weight: 800;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled(motion.p)`
  text-align: center;
  font-size: 1.2rem;
  color: var(--text-3);
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 3rem;
    padding: 0 1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    margin-bottom: 2.5rem;
  }
`;

const FilterButtons = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  padding: 0 1rem;

  @media (max-width: 768px) {
    gap: 0.75rem;
    margin-bottom: 2.5rem;
  }
`;

const FilterButton = styled(motion.button)`
  padding: 0.75rem 1.5rem;
  background: ${({ $active }) => 
    $active 
      ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' 
      : 'rgba(99, 102, 241, 0.1)'
  };
  color: ${({ $active }) => ($active ? 'white' : 'var(--text)')};
  border: 2px solid ${({ $active }) => $active ? '#6366f1' : 'rgba(99, 102, 241, 0.3)'};
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
  font-size: 1rem;

  &:hover {
    color: white;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    border-color: #6366f1;
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
  }

  @media (max-width: 768px) {
    padding: 0.65rem 1.25rem;
    font-size: 0.9rem;
  }

  @media (max-width: 480px) {
    padding: 0.6rem 1rem;
    font-size: 0.85rem;
  }
`;

const ProjectsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;

  @media(min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media(min-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    gap: 2rem;
  }

  @media (max-width: 480px) {
    gap: 1.5rem;
  }
`;

const Card = styled(motion.div)`
  background: rgba(var(--card-rgb), 0.5);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 20px;
  padding: 0;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &::before {
    content: '';
    pointer-events: none;
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(99, 102, 241, 0.1),
      transparent
    );
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }

  &:hover {
    transform: translateY(-10px) scale(1.02);
    border-color: rgba(99, 102, 241, 0.5);
    box-shadow: 0 20px 60px rgba(99, 102, 241, 0.3);
  }

  @media (max-width: 768px) {
    &:hover {
      transform: translateY(-5px) scale(1.01);
    }
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2));
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(99, 102, 241, 0.1) 0%,
      transparent 100%
    );
  }

  @media (max-width: 768px) {
    height: 180px;
  }

  @media (max-width: 480px) {
    height: 160px;
  }
`;

const ProjectImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: contain;
  border-radius: 15px;
  z-index: 1;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3));

  @media (max-width: 768px) {
    width: 100px;
    height: 100px;
  }

  @media (max-width: 480px) {
    width: 80px;
    height: 80px;
  }
`;

const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;

  @media (max-width: 768px) {
    padding: 1.25rem;
  }

  @media (max-width: 480px) {
    padding: 1rem;
  }
`;

const ProjectName = styled.h3`
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1.4rem;
  }

  @media (max-width: 480px) {
    font-size: 1.25rem;
  }
`;

const Description = styled.p`
  font-size: 1rem;
  color: var(--text-3);
  margin-bottom: 1.25rem;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    line-height: 1.5;
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;

  @media (max-width: 480px) {
    gap: 0.4rem;
    margin-bottom: 1.25rem;
  }
`;

const TechTag = styled.span`
  padding: 0.4rem 0.8rem;
  background: rgba(99, 102, 241, 0.15);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: var(--accent-text);
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;

  @media (max-width: 480px) {
    padding: 0.35rem 0.7rem;
    font-size: 0.75rem;
  }
`;

const ButtonGroup = styled.div`
  margin-top: auto;
  display: flex;
  gap: 1rem;

  @media (max-width: 480px) {
    gap: 0.75rem;
    flex-direction: column;
  }
`;

const LinkButton = styled(motion.a)`
  flex: 1;
  padding: 0.75rem;
  text-align: center;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ $primary }) => ($primary ? 'white' : 'var(--text)')};
  text-decoration: none;
  background: ${({ $primary }) =>
    $primary
      ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
      : 'rgba(99, 102, 241, 0.2)'
  };
  border: 1px solid rgba(99, 102, 241, 0.4);
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.3);
    border-color: #6366f1;
  }

  @media (max-width: 768px) {
    padding: 0.7rem;
    font-size: 0.85rem;
  }

  @media (max-width: 480px) {
    padding: 0.65rem;
    font-size: 0.8rem;
  }
`;

const PrototypeBadge = styled.div`
  flex: 1;
  padding: 0.75rem;
  text-align: center;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-3);
  background: rgba(99, 102, 241, 0.05);
  border: 1px dashed var(--text-4);
  cursor: default;

  @media (max-width: 768px) {
    padding: 0.7rem;
    font-size: 0.85rem;
  }

  @media (max-width: 480px) {
    padding: 0.65rem;
    font-size: 0.8rem;
  }
`;

export const ProjectsSection = ({ audience = "dev" }) => {
  const [filter, setFilter] = useState("All");
  const content = audienceContent[audience] || audienceContent.dev;

  const categories = ["All", "Data", "Full Stack", "Frontend", "Mobile"];

  // Reorder (never hide) projects based on which audience is active,
  // and swap in an audience-specific description where one exists.
  const orderedProjects = content.projectsOrder
    .map((name) => projects.find((p) => p.name === name))
    .filter(Boolean)
    .map((project) => ({
      ...project,
      description: content.projectDescriptions[project.name] || project.description,
    }));

  const filteredProjects = filter === "All" 
    ? orderedProjects 
    : orderedProjects.filter(p => p.categories.includes(filter));

  return (
    <Section id="projects">
      <Container>
        <Title
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Showcasing my work in data analysis, dashboards, full-stack development, and deployment
        </Subtitle>

        <FilterButtons
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {categories.map((category) => (
            <FilterButton
              key={category}
              aria-pressed={filter === category}
              $active={filter === category}
              onClick={() => setFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </FilterButton>
          ))}
        </FilterButtons>

        <AnimatePresence mode="wait">
          <ProjectsGrid
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredProjects.map((project, i) => (
              <Card
                key={project.name}
                layout
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  layout: { duration: 0.6, ease: "easeInOut" },
                  opacity: { duration: 0.5, delay: i * 0.1 },
                  y: { duration: 0.5, delay: i * 0.1 },
                }}
              >
                <ImageWrapper>
                  <ProjectImage src={project.image} alt={`${project.name} logo`} />
                </ImageWrapper>
                <CardContent>
                  <ProjectName>
                    {project.name}
                    <span style={{ fontSize: '1.2rem' }}>✨</span>
                  </ProjectName>
                  <AnimatePresence mode="wait">
                    <Description
                      key={`${project.name}-${audience}`}
                      as={motion.p}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {project.description}
                    </Description>
                  </AnimatePresence>
                  <TechStack>
                    {project.techStack.map((tech) => (
                      <TechTag key={tech}>{tech}</TechTag>
                    ))}
                  </TechStack>
                  <ButtonGroup>
                    {project.liveDemo ? (
                      <LinkButton
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        $primary
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        🚀 Live Demo
                      </LinkButton>
                    ) : (
                      <PrototypeBadge>{project.statusLabel || "🚧 Not Deployed"}</PrototypeBadge>
                    )}
                    {project.githubRepo && (
                      <LinkButton
                        href={project.githubRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        💻 Code
                      </LinkButton>
                    )}
                  </ButtonGroup>
                </CardContent>
              </Card>
            ))}
          </ProjectsGrid>
        </AnimatePresence>
      </Container>
    </Section>
  );
};
