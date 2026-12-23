// src/components/Navbar.jsx

import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "../content/profile";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Nav = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${({ $scrolled }) => ($scrolled ? 'rgba(var(--nav-rgb), 0.95)' : 'transparent')};
  backdrop-filter: blur(20px);
  border-bottom: ${({ $scrolled }) => ($scrolled ? '1px solid rgba(99, 102, 241, 0.2)' : 'none')};
  transition: all 0.3s ease;
`;

const NavContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.25rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LogoWrapper = styled(motion.button)`
  border: none;
  background: transparent;
  position: relative;
  width: 58px;
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
`;

const LogoRing = styled.svg`
  position: absolute;
  width: 58px;
  height: 58px;
  animation: ${spin} 8s linear infinite;
  filter: drop-shadow(0 0 6px rgba(99, 102, 241, 0.6));
`;

const LogoCircle = styled.div`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(var(--nav-rgb), 0.95);
  border: 1px solid rgba(99, 102, 241, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
`;

const LogoText = styled.span`
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2.5rem;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  color: var(--text-2);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  position: relative;
  transition: color 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6);
    transition: width 0.3s ease;
  }

  &:hover {
    color: var(--text);
  }

  &:hover::after {
    width: 100%;
  }
`;

const ThemeToggle = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  border: none;
  background: rgba(99, 102, 241, 0.2);
  color: var(--text);
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(99, 102, 241, 0.3);
    transform: scale(1.05);
  }
`;

const AudienceToggle = styled.button`
  height: 50px;
  padding: 0 1.1rem;
  border-radius: 12px;
  border: 1px solid rgba(99, 102, 241, 0.4);
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15));
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(99, 102, 241, 0.7);
    transform: scale(1.03);
  }

  @media (max-width: 640px) {
    padding: 0 0.75rem;
    font-size: 0.75rem;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  width: 45px;
  height: 45px;
  border: none;
  background: rgba(99, 102, 241, 0.2);
  border-radius: 10px;
  color: var(--text);
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 105px;
  right: 1rem;
  background: rgba(var(--card-rgb), 0.98);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 20px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  min-width: 200px;
`;

const MobileNavLink = styled.a`
  color: var(--text-2);
  text-decoration: none;
  font-weight: 600;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(99, 102, 241, 0.1);
    color: var(--text);
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const Navbar = ({ theme, toggleTheme, audience, toggleAudience }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Nav
      $scrolled={scrolled || mobileMenuOpen}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <NavContainer>
        <LogoWrapper
          whileHover={{ scale: 1.05 }}
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <LogoRing viewBox="0 0 58 58">
            <defs>
              <linearGradient id="navLogoRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <circle cx="29" cy="29" r="25.5" fill="none" stroke="rgba(99, 102, 241, 0.18)" strokeWidth="4" />
            <circle
              cx="29" cy="29" r="25.5" fill="none"
              stroke="url(#navLogoRingGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="107 160"
            />
            <circle cx="29" cy="3.5" r="3.5" fill="#ec4899" />
          </LogoRing>
          <LogoCircle>
            <LogoText>AJ</LogoText>
          </LogoCircle>
        </LogoWrapper>

        <NavLinks>
          {navItems.map((item) => (
            <NavLink key={item.label} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </NavLinks>

        <RightSection>
          <AudienceToggle
            onClick={toggleAudience}
            title="Switch between Dev and Data views"
          >
            {audience === "data" ? "📊 Data view" : "💻 Dev view"}
          </AudienceToggle>

          <ThemeToggle
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </ThemeToggle>

          <MobileMenuButton 
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </MobileMenuButton>
        </RightSection>
      </NavContainer>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <MobileNavLink
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </MobileNavLink>
            ))}
          </MobileMenu>
        )}
      </AnimatePresence>
    </Nav>
  );
};
