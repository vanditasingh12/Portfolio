
import React from 'react';
import { Container, SectionHeader } from './UI';

export const Skills: React.FC = () => {
  const skillGroups = [
    {
      category: 'Programming',
      skills: ['Go', 'Python', 'C++', 'JavaScript', 'Java', 'PHP']
    },
    {
      category: 'Cloud & Infra',
      skills: ['AWS', 'Docker', 'Linux', 'GitOps', 'CI/CD']
    },
    {
      category: 'Reliability',
      skills: ['Grafana', 'REST Observability', 'Swagger', 'Postman']
    },
    {
      category: 'Databases & APIs',
      skills: ['PostgreSQL', 'MongoDB', 'SQLite', 'Flask', 'Go Services', 'Kafka']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white/50">
      <Container>
        <SectionHeader label="TOOLBOX" title="Technical Skills" />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h4 className="font-display font-semibold text-charcoal mb-6 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                {group.category}
              </h4>
              <div className="flex flex-col gap-3">
                {group.skills.map(skill => (
                  <div key={skill} className="group">
                    <div className="flex items-center justify-between text-sm font-medium text-gray-500 mb-1 group-hover:text-primary transition-colors">
                      <span>{skill}</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-1000 group-hover:bg-primary-dark" 
                        style={{ width: `${Math.floor(Math.random() * (95 - 80 + 1) + 80)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};