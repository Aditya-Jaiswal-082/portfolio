// src/components/AboutSection.jsx

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { audienceContent } from "../content/audienceContent";

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
`;

const gradientMove = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const Section = styled.section`
  padding: 5rem 2rem;
  background: linear-gradient(180deg, var(--bg-alt) 0%, var(--bg) 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
    top: -250px;
    right: -250px;
    border-radius: 50%;
    animation: ${pulse} 8s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
    bottom: -200px;
    left: -200px;
    border-radius: 50%;
    animation: ${pulse} 6s ease-in-out infinite;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  position: relative;
  z-index: 1;
`;

const Title = styled(motion.h2)`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  color: var(--text);
  text-align: center;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: var(--text-3);
  text-align: center;
  max-width: 700px;
  margin: 0 auto 1rem;
  line-height: 1.8;
`;

const Description = styled(motion.p)`
  font-size: 1.1rem;
  color: var(--text-2);
  text-align: center;
  max-width: 800px;
  margin: 0 auto 4rem;
  line-height: 1.8;
  padding: 2rem;
  background: rgba(var(--card-rgb), 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 20px;
`;

const SkillsTitle = styled(motion.h3)`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--text);
  text-align: center;
`;

const SkillsHint = styled(motion.p)`
  font-size: 1rem;
  color: var(--accent-text);
  text-align: center;
  margin-bottom: 3rem;
  font-weight: 600;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  max-width: 1100px;
  margin: 0 auto;
  position: relative;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const SkillCategory = styled(motion.div)`
  background: rgba(var(--card-rgb), 0.5);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 20px;
  padding: 2rem;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899);
    background-size: 200% 200%;
    animation: ${gradientMove} 3s ease infinite;
  }

  &:hover {
    border-color: rgba(99, 102, 241, 0.5);
    box-shadow: 0 10px 40px rgba(99, 102, 241, 0.2);
  }

  ${({ $expanded }) => $expanded && `
    border-color: rgba(99, 102, 241, 0.8);
    box-shadow: 0 20px 60px rgba(99, 102, 241, 0.4);
  `}
`;

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CategoryLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CategoryIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
`;

const CategoryName = styled.h4`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--text);
`;

const ExpandIcon = styled.div`
  width: 35px;
  height: 35px;
  background: rgba(99, 102, 241, 0.2);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-text);
  font-size: 1.5rem;
  font-weight: bold;
  transition: all 0.3s ease;
  transform: ${({ $expanded }) => ($expanded ? 'rotate(45deg)' : 'rotate(0deg)')};
`;

const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const SkillItem = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SkillName = styled.span`
  color: var(--text-2);
  font-weight: 600;
  font-size: 1rem;
`;

const SkillPercentage = styled.span`
  color: var(--accent-text);
  font-weight: 700;
  font-size: 0.9rem;
`;

const SkillBarContainer = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(99, 102, 241, 0.1);
  border-radius: 10px;
  overflow: hidden;
  position: relative;
`;

const SkillBarFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899);
  background-size: 200% 100%;
  border-radius: 10px;
  animation: ${gradientMove} 3s ease infinite;
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
`;

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
`;

const ExpandedCardModal = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: rgba(var(--card-rgb), 0.98);
  border: 2px solid rgba(99, 102, 241, 0.6);
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);

  &::-webkit-scrollbar {
    width: 10px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(99, 102, 241, 0.1);
    border-radius: 10px;
    margin: 15px 0;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(99, 102, 241, 0.5);
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(99, 102, 241, 0.7);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899);
    background-size: 200% 200%;
    animation: ${gradientMove} 3s ease infinite;
    border-radius: 20px 20px 0 0;
  }

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

const ExpandedSection = styled.div`
  margin-bottom: 2.5rem;

  &:last-child {
    margin-bottom: 1.5rem;
  }
`;

const ExpandedTitle = styled.h5`
  font-size: 1.4rem;
  color: var(--accent-text);
  font-weight: 700;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ExpandedText = styled.p`
  font-size: 1.05rem;
  color: var(--text-2);
  line-height: 1.9;
  margin-bottom: 1.25rem;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
`;

const ProjectItem = styled.div`
  background: rgba(99, 102, 241, 0.1);
  padding: 1.5rem;
  border-radius: 14px;
  border: 1px solid rgba(99, 102, 241, 0.3);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(99, 102, 241, 0.15);
    border-color: rgba(99, 102, 241, 0.5);
    transform: translateY(-2px);
  }
`;

const ProjectName = styled.div`
  font-weight: 700;
  color: var(--text);
  margin-bottom: 0.75rem;
  font-size: 1.15rem;
`;

const ProjectDesc = styled.div`
  font-size: 0.95rem;
  color: var(--text-3);
  line-height: 1.6;
`;

const HighlightsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const HighlightItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  color: var(--text-2);
  font-size: 1rem;
  line-height: 1.7;
  padding: 1rem 1.25rem;
  background: rgba(99, 102, 241, 0.05);
  border-radius: 10px;
  border-left: 3px solid #6366f1;

  &::before {
    content: '✨';
    font-size: 1.3rem;
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const CloseButton = styled.button`
  border: none;
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  width: 36px;
  height: 36px;
  background: rgba(99, 102, 241, 0.2);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-text);
  font-size: 1.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  transform: rotate(45deg);
  z-index: 10;

  &:hover {
    background: rgba(99, 102, 241, 0.4);
    transform: rotate(45deg) scale(1.1);
  }
`;

const skills = [
  {
    category: "Data Science & Analytics",
    icon: "📊",
    description: "Analyzing data end-to-end — cleaning, exploring, modeling, and visualizing — to extract insights and support data-driven decision making.",
    items: [
      { name: "Python (Pandas, NumPy)", level: 85 },
      { name: "SQL", level: 82 },
      { name: "Power BI & DAX", level: 78 },
      { name: "Excel (Advanced)", level: 85 },
      { name: "Statistics & EDA", level: 78 },
      { name: "Scikit-learn (ML Basics)", level: 72 },
    ],
    projects: [
      { name: "Quick-Commerce Delivery & Refund Analysis", desc: "Tested what drives refunds across 100K orders with Pandas, SQL, and a chi-square test" },
      { name: "IPL Batting Performance Dashboard", desc: "Cleaned 15,720 batting innings in Pandas and built the Power BI dashboard with DAX" },
      { name: "Superstore Sales Dashboard", desc: "Tracked sales and profit by region, month, and payment mode in Power BI" },
    ],
    highlights: [
      "Data cleaning, validation, and exploratory analysis (EDA) with Pandas & NumPy",
      "SQL joins, CTEs, window functions, and aggregations on MySQL, plus Azure Cosmos DB",
      "Interactive Power BI dashboards with DAX measures, KPI cards, and year-over-year analysis",
      "Hypothesis testing (chi-square) to check what the data really supports",
      "Excel with XLOOKUP, INDEX-MATCH, and conditional formatting, automated with openpyxl",
      "KPI definition and ad-hoc reporting for business questions"
    ]
  },
  {
    category: "Frontend",
    icon: "🎨",
    description: "Building beautiful, responsive, and interactive user interfaces with modern frameworks and best practices — including dashboards for data products.",
    items: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "HTML & CSS", level: 95 },
      { name: "Responsive Design", level: 90 },
    ],
    projects: [
      { name: "Parcel Swift", desc: "Built entire frontend with React, responsive UI, and order tracking" },
      { name: "DayFlow AJ", desc: "Installable React PWA with custom hooks, Context API, and Recharts dashboards" },
      { name: "MY-TO-DO", desc: "Simple to-do list in plain HTML, CSS, and JavaScript" },
    ],
    highlights: [
      "Expert in React hooks (useState, useEffect, useContext, custom hooks)",
      "Component-based architecture for scalable applications, including data dashboards",
      "CSS3 animations, Flexbox, Grid for modern layouts",
      "Mobile-first responsive design approach",
      "Performance optimization with lazy loading and code splitting"
    ]
  },
  {
    category: "Backend",
    icon: "⚙️",
    description: "Designing robust server-side applications with scalable architectures, RESTful APIs, and database management to serve data and applications alike.",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 85 },
      { name: "REST APIs", level: 88 },
    ],
    projects: [
      { name: "Parcel Swift", desc: "Built Node.js backend with Express, MongoDB for delivery tracking system" },
      { name: "Mindlytics", desc: "Flask and Python backend with secure login, survey analysis, and a wellness chatbot" },
    ],
    highlights: [
      "RESTful API design with proper HTTP methods and status codes",
      "MongoDB schema design with Mongoose ODM",
      "JWT authentication and authorization implementation",
      "Middleware creation for logging, error handling, and validation",
      "Database optimization with indexing and aggregation pipelines"
    ]
  },
  {
    category: "DevOps & Deployment",
    icon: "🚀",
    description: "Taking both data pipelines and full-stack applications from local development to live, production-ready deployments.",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 72 },
      { name: "Cloud Deployment (Render/Vercel)", level: 82 },
      { name: "DSA", level: 75 },
      { name: "UI/UX Design", level: 80 },
    ],
    projects: [
      { name: "Live Projects", desc: "DayFlow AJ, Parcel Swift, and Tic-Grid-Toe on Vercel; Mindlytics on Render" },
    ],
    highlights: [
      "Git workflows: branching, merging, pull requests, conflict resolution",
      "Docker containerization for consistent dev, data, and production environments",
      "Deploying full-stack apps and services to production (Render, Vercel)",
      "Data Structures & Algorithms for optimized solutions",
      "UI/UX principles: user research, wireframing, prototyping",
      "Figma for design mockups and component libraries"
    ]
  },
];

export const AboutSection = ({ audience = "dev" }) => {
  const content = audienceContent[audience] || audienceContent.dev;
  // Reorder (never hide) the 4 skill categories based on which audience is active
  const orderedSkills = content.skillsOrder
    .map((name) => skills.find((s) => s.category === name))
    .filter(Boolean);

  const [expandedCategory, setExpandedCategory] = useState(null);
  const closeButtonRef = useRef(null);

  // While the popup is open: Esc closes it, Tab stays inside it, the page
  // behind doesn't scroll, and focus returns to the card afterwards.
  useEffect(() => {
    if (!expandedCategory) return;

    const openedFrom = document.activeElement;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setExpandedCategory(null);
      if (e.key === "Tab") {
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
      openedFrom?.focus?.({ preventScroll: true });
    };
  }, [expandedCategory]);

  const expandedSkill = skills.find(s => s.category === expandedCategory);

  return (
    <Section id="about">
      <Container>
        <Title
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </Title>
        <AnimatePresence mode="wait">
          <Subtitle
            key={`subtitle-${audience}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
          >
            {content.aboutSubtitle}
          </Subtitle>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <Description
            key={`description-${audience}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            {content.aboutDescription}
          </Description>
        </AnimatePresence>

        <SkillsTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Technical Skills
        </SkillsTitle>

        <SkillsHint
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          💡 Click on any skill category to see detailed information
        </SkillsHint>

        <SkillsGrid>
          {orderedSkills.map((category, i) => (
            <SkillCategory
              key={category.category}
              layout
              layoutId={`skill-card-${category.category}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                layout: { duration: 0.6, ease: "easeInOut" },
                opacity: { duration: 0.6, delay: 0.5 + i * 0.1 },
                y: { duration: 0.6, delay: 0.5 + i * 0.1 },
              }}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              onClick={() => setExpandedCategory(category.category)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setExpandedCategory(category.category);
                }
              }}
              $expanded={expandedCategory === category.category}
            >
              <CategoryHeader>
                <CategoryLeft>
                  <CategoryIcon>{category.icon}</CategoryIcon>
                  <CategoryName>{category.category}</CategoryName>
                </CategoryLeft>
                <ExpandIcon $expanded={expandedCategory === category.category}>
                  +
                </ExpandIcon>
              </CategoryHeader>

              <SkillsList>
                {category.items.map((skill, j) => (
                  <SkillItem
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 + j * 0.05 }}
                  >
                    <SkillHeader>
                      <SkillName>{skill.name}</SkillName>
                      <SkillPercentage>{skill.level}%</SkillPercentage>
                    </SkillHeader>
                    <SkillBarContainer>
                      <SkillBarFill
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.7 + i * 0.1 + j * 0.05 }}
                      />
                    </SkillBarContainer>
                  </SkillItem>
                ))}
              </SkillsList>
            </SkillCategory>
          ))}
        </SkillsGrid>
      </Container>

      {createPortal(
        <AnimatePresence>
          {expandedSkill && (
            <Backdrop
              key="skill-popup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setExpandedCategory(null)}
            >
              <ExpandedCardModal
                role="dialog"
                aria-modal="true"
                aria-label={expandedSkill.category}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <CloseButton
                  ref={closeButtonRef}
                  aria-label="Close"
                  onClick={() => setExpandedCategory(null)}
                >
                  +
                </CloseButton>

                <CategoryHeader style={{ marginBottom: '2.5rem', paddingRight: '2rem' }}>
                  <CategoryLeft>
                    <CategoryIcon>{expandedSkill.icon}</CategoryIcon>
                    <CategoryName>{expandedSkill.category}</CategoryName>
                  </CategoryLeft>
                </CategoryHeader>

                <ExpandedSection>
                  <ExpandedTitle>📝 Overview</ExpandedTitle>
                  <ExpandedText>{expandedSkill.description}</ExpandedText>
                </ExpandedSection>

                <ExpandedSection>
                  <ExpandedTitle>🚀 Projects Using {expandedSkill.category}</ExpandedTitle>
                  <ProjectsGrid>
                    {expandedSkill.projects.map((project, idx) => (
                      <ProjectItem key={idx}>
                        <ProjectName>{project.name}</ProjectName>
                        <ProjectDesc>{project.desc}</ProjectDesc>
                      </ProjectItem>
                    ))}
                  </ProjectsGrid>
                </ExpandedSection>

                <ExpandedSection>
                  <ExpandedTitle>⭐ Key Expertise</ExpandedTitle>
                  <HighlightsList>
                    {expandedSkill.highlights.map((highlight, idx) => (
                      <HighlightItem key={idx}>
                        {highlight}
                      </HighlightItem>
                    ))}
                  </HighlightsList>
                </ExpandedSection>
              </ExpandedCardModal>
            </Backdrop>
          )}
        </AnimatePresence>,
        document.body
      )}
    </Section>
  );
};
