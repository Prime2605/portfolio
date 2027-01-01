import React from 'react'
import { FaCode, FaMicrochip, FaTools, FaDatabase, FaGithub, FaWaveSquare, FaLayerGroup } from 'react-icons/fa'
import { SiPython, SiCplusplus, SiHtml5, SiCss, SiFlask, SiArduino, SiLinux, SiVercel } from 'react-icons/si'
import { ScrollVelocityContainer, ScrollVelocityRow } from './ui/ScrollBasedVelocity'

const skillCategories = [
  {
    icon: <FaCode />,
    title: 'Programming & HDL Languages',
    skills: ['Verilog', 'Python', 'C++', 'C', 'HTML (Basics)', 'CSS (Basics)'],
  },
  {
    icon: <FaLayerGroup />,
    title: 'VLSI & ASIC EDA Tools',
    skills: ['Icarus Verilog', 'GTKWave', 'OpenSTA', 'OpenROAD', 'Magic VLSI', 'VLayout', 'Yosys', 'Xilinx Vivado'],
  },
  {
    icon: <FaMicrochip />,
    title: 'FPGA & Hardware Systems',
    skills: ['FPGA (RTL · Simulation · Synthesis)', 'ASIC Design Flow (Learner)', 'Microcontrollers', 'Arduino', 'PCB Design', 'Digital Electronics'],
  },
  {
    icon: <FaTools />,
    title: 'Web (Beginner) & Dev Tools',
    skills: ['Full-Stack Dev (Beginner)', 'Flask', 'Supabase', 'Git & GitHub', 'Linux', 'VS Code'],
  },
]

const Skills = ({ data }) => {
  const categories = data || skillCategories

  return (
    <section className="section" id="skills">
      <div className="section-header" data-aos="fade-right">
        <h2 className="section-title">Skills & Technologies</h2>
      </div>
      <div className="container">

        <ScrollVelocityContainer className="skills-velocity-container" style={{ margin: '40px 0', position: 'relative' }}>
          <ScrollVelocityRow baseVelocity={3} direction={1}>
            {[
              { name: 'Verilog', icon: <FaMicrochip /> },
              { name: 'Python', icon: <SiPython /> },
              { name: 'C++', icon: <SiCplusplus /> },
              { name: 'HTML (Basics)', icon: <SiHtml5 /> },
              { name: 'CSS (Basics)', icon: <SiCss /> },
              { name: 'Flask', icon: <SiFlask /> },
              { name: 'Linux', icon: <SiLinux /> },
              { name: 'Git & GitHub', icon: <FaGithub /> },
            ].map((skill, idx) => (
              <div key={idx} className="velocity-skill-badge">
                <span className="velocity-skill-icon">{skill.icon}</span>
                {skill.name}
              </div>
            ))}
          </ScrollVelocityRow>
          
          <ScrollVelocityRow baseVelocity={3} direction={-1} style={{ marginTop: '24px' }}>
            {[
              { name: 'Icarus Verilog', icon: <FaCode /> },
              { name: 'GTKWave', icon: <FaWaveSquare /> },
              { name: 'OpenSTA', icon: <FaTools /> },
              { name: 'OpenROAD', icon: <FaLayerGroup /> },
              { name: 'Magic VLSI', icon: <FaMicrochip /> },
              { name: 'VLayout', icon: <FaLayerGroup /> },
              { name: 'FPGA (RTL · Sim · Synth)', icon: <FaMicrochip /> },
              { name: 'ASIC Design (Learner)', icon: <FaDatabase /> },
              { name: 'Arduino', icon: <SiArduino /> },
              { name: 'Vercel', icon: <SiVercel /> },
            ].map((skill, idx) => (
              <div key={idx} className="velocity-skill-badge velocity-skill-badge-dark">
                <span className="velocity-skill-icon">{skill.icon}</span>
                {skill.name}
              </div>
            ))}
          </ScrollVelocityRow>
          
          <div style={{ pointerEvents: 'none', position: 'absolute', top: 0, bottom: 0, left: 0, width: '25%', background: 'linear-gradient(to right, var(--bg-primary) 0%, transparent 100%)', zIndex: 2 }}></div>
          <div style={{ pointerEvents: 'none', position: 'absolute', top: 0, bottom: 0, right: 0, width: '25%', background: 'linear-gradient(to left, var(--bg-primary) 0%, transparent 100%)', zIndex: 2 }}></div>
        </ScrollVelocityContainer>

        <div className="skills-container">
          {(Array.isArray(categories) ? categories : skillCategories).map((category, idx) => (
            <div
              className="glass-card skill-category"
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              style={{ padding: '28px' }}
            >
              <div className="skill-category-header">
                <div className="skill-category-icon">
                  {category.icon || <FaCode />}
                </div>
                <h3 className="skill-category-title">{category.title}</h3>
              </div>
              <div className="skills-grid">
                {(category.skills || []).map((skill, sIdx) => (
                  <span className="skill-tag" key={sIdx}>
                    {typeof skill === 'string' ? skill : skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
