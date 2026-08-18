import React from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  diagram?: string[];
}

const projects: Project[] = [
  {
    number: '01',
    title: 'TrustLend',
    category: 'AI-GOVERNED DECENTRALIZED P2P LENDING',
    description:
      'A decentralized P2P lending platform extending credit access beyond traditional collateral. Combines blockchain reputation, community trust mechanisms, and AI-driven credit scoring. Features a Soulbound Reputation NFT, vouch systems, and custom dynamic interest-rate models.',
    githubUrl: 'https://github.com/Meet141106/trustchain-app',
    tech: [
      'React',
      'Solidity',
      'Ethers.js',
      'Hardhat',
      'Polygon Amoy',
      'Supabase',
      'FastAPI',
      'Scikit-learn',
      'OpenZeppelin',
    ],
    metrics: [
      { label: 'AI SCORES', value: 'Random Forest' },
      { label: 'FRAUD ENG', value: 'Isolation Forest' },
      { label: 'CREDIT NFT', value: 'Soulbound ERC-721' },
    ],
  },
  {
    number: '02',
    title: 'CampusConnect',
    category: 'AI / EDTECH / CAREER PLATFORM',
    description:
      'AI-powered student career placement platform engineered for intelligent resume parsing, profile matching, and unified recruitment workflows. Leverages AI endpoints for resume gap analysis and placement readiness validation.',
    githubUrl: 'https://github.com/Meet141106/CampusConnect',
    tech: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Express.js',
      'Supabase',
      'Gemini API',
    ],
    metrics: [
      { label: 'ANALYZER', value: 'Gemini NLP API' },
      { label: 'AWARD', value: '1st Runner-Up' },
      { label: 'HACKATHON', value: 'HackOps 2025' },
    ],
  },
  {
    number: '03',
    title: 'Lumen',
    category: 'P2P ENERGY TRADING PLATFORM',
    description:
      'A decentralized energy distribution platform connecting solar prosumers with consumers. Supports live smart meter data aggregation, edge gateway transactions, and smart contract-backed marketplace settlements.',
    githubUrl: 'https://github.com/Meet141106/Lumen-EnergyTrading',
    tech: [
      'Solidity',
      'Smart Contracts',
      'IoT Gateways',
      'Ethers.js',
      'React',
      'Tailwind CSS',
    ],
    metrics: [
      { label: 'ARCHITECTURE', value: 'IoT + Blockchain' },
      { label: 'SETTLEMENT', value: 'On-Chain Escrow' },
      { label: 'PERSISTENCE', value: 'Real-Time Data' },
    ],
    diagram: [
      'Solar Panel',
      'Smart Meter',
      'Edge Gateway',
      'Oracle / Relayer',
      'Smart Contract',
      'P2P Settlement',
    ],
  },
  {
    number: '04',
    title: 'Communica',
    category: 'COMMUNITY / NGO MOBILE PLATFORM',
    description:
      'Cross-platform Flutter application tailored for NGOs, supporting volunteer scheduling, real-time message streams, event signups, and transparent charity donation logging. Officially presented as a research project.',
    githubUrl: 'https://github.com/Meet141106/Communica',
    tech: [
      'Flutter',
      'Dart',
      'Firebase Auth',
      'Firestore DB',
      'Cloud Messaging',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'Android & iOS' },
      { label: 'RECOGNITION', value: 'Technoscript 2025' },
      { label: 'CHANNELS', value: 'Real-Time stream' },
    ],
  },
  {
    number: '05',
    title: 'FairSplit',
    category: 'FINTECH / EXPENSE MANAGEMENT',
    description:
      'A group expense allocation mobile application providing real-time bill calculations, transaction visibility, and debt minimization settlement logic.',
    githubUrl: 'https://github.com/Meet141106/FairSplit',
    tech: [
      'Flutter',
      'Dart',
      'REST APIs',
      'Local Storage',
    ],
    metrics: [
      { label: 'ALGORITHM', value: 'Debt Minimization' },
      { label: 'TRACKING', value: 'Group Expenses' },
      { label: 'DATABASE', value: 'Sqlite / Local' },
    ],
  },
  {
    number: '06',
    title: 'CharityFire',
    category: 'BLOCKCHAIN / FINTECH / DONATIONS',
    description:
      'A decentralized fundraising tool utilizing public smart contracts to route funds directly to verified charity wallets, eliminating middleman fees and maximizing transaction traceability.',
    githubUrl: 'https://github.com/Meet141106/CharityFire',
    tech: [
      'React.js',
      'Solidity',
      'Web3.js',
      'Ethereum RPC',
      'Supabase',
    ],
    metrics: [
      { label: 'TRACEABILITY', value: 'On-Chain Ledger' },
      { label: 'FEE MODEL', value: '0% Middleman Fees' },
      { label: 'INTEGRATION', value: 'Metamask Wallet' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / SELECTED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll down to unfold the system architecture cards. Each platform was built to solve complex operational challenges.
          </p>
        </motion.div>

        {/* React Bits Stacking Deck */}
        <ScrollStack
          itemDistance={20}
          itemScale={0.035}
          itemStackDistance={28}
          stackPosition="15%"
          scaleEndPosition="6%"
          baseScale={0.88}
          useWindowScroll={true}
        >
          {projects.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-6 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>

                      {/* Visual System Architecture Diagram */}
                      {project.diagram && (
                        <div className="mb-8 p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403]/80 flex flex-wrap gap-y-2 items-center justify-start text-[9px] font-mono tracking-widest text-[#F7E7C4] uppercase">
                          <span className="text-[#8C6D4F] font-bold mr-2">// SYSTEM PIPELINE:</span>
                          {project.diagram.map((step, idx) => (
                            <React.Fragment key={step}>
                              {idx > 0 && <span className="text-[#8C6D4F]/60 px-1.5">→</span>}
                              <span className="px-2 py-0.5 rounded bg-[#171310] border border-[#8C6D4F]/30 text-[#E8D7C5]">{step}</span>
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>VIEW ON GITHUB</span>
                      <span className="text-xs">↗</span>
                    </a>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

      </div>
    </section>
  );
};

export default ProjectsSection;