// src/components/StatsSection.jsx

import React, { useState, useEffect, useRef } from "react";
import styled, { keyframes } from "styled-components";
import { motion, useInView } from "framer-motion";
import { projects } from "../content/projects";
import { experienceMonths } from "../content/experience";

const gradientMove = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const Section = styled.section`
  padding: 4rem 2rem;
  background: linear-gradient(180deg, var(--bg) 0%, var(--bg-alt) 100%);
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const StatCard = styled(motion.div)`
  background: rgba(var(--card-rgb), 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 20px;
  padding: 2.5rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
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
    transform: translateY(-10px);
    border-color: rgba(99, 102, 241, 0.6);
    box-shadow: 0 20px 60px rgba(99, 102, 241, 0.4);
  }
`;

const Icon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Number = styled.div`
  font-size: 3.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
`;

const Label = styled.div`
  font-size: 1.1rem;
  color: var(--text-3);
  font-weight: 600;
`;

const useCountUp = (end, isVisible, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.floor(end * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(frame);
  }, [isVisible, end, duration]);

  return count;
};

const stats = [
  { icon: "🚀", end: projects.length, label: "Projects Built", suffix: "" },
  { icon: "💼", end: experienceMonths, label: "Months Experience", suffix: "+" },
  { icon: "💻", end: 10, label: "Technologies", suffix: "+" },
  { icon: "⭐", end: 90, label: "Public GitHub Commits", suffix: "+" },
];

const Stat = ({ stat, index }) => {
  const ref = useRef(null);
  const isVisible = useInView(ref, { once: true, amount: 0.5 });
  const count = useCountUp(stat.end, isVisible);

  return (
    <StatCard
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Icon>{stat.icon}</Icon>
      <Number>
        {count}
        {stat.suffix}
      </Number>
      <Label>{stat.label}</Label>
    </StatCard>
  );
};

export const StatsSection = () => {
  return (
    <Section>
      <Container>
        <StatsGrid>
          {stats.map((stat, i) => (
            <Stat key={stat.label} stat={stat} index={i} />
          ))}
        </StatsGrid>
      </Container>
    </Section>
  );
};
