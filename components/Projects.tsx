
import React from 'react';
import { Container, SectionHeader, Card, Button } from './UI';
import { ExternalLink, Github } from 'lucide-react';

export const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Vigil',
      desc: 'A lightweight self-healing agent that monitors system load and triggers automated recovery steps using a Go agent and FastAPI collector.',
      github: 'http://github.com/vanditasingh12/Vigil',
      tags: ['Go', 'FastAPI', 'SQLite', 'GitOps', 'Docker']
    },
    {
      title: 'TorrentEdge',
      desc: 'A simple P2P file-sharing setup using Kafka streams for peer updates and coordination, containerized with Docker and routed via Nginx.',
      github: 'https://github.com/vanditasingh12/torrentedge',
      tags: ['Node.js', 'Kafka', 'Nginx', 'Docker']
    },
    {
      title: 'MyMeal',
      desc: 'Final-year distributed systems solution aimed at revolutionizing the homemade food ecosystem through scalable cloud-native architecture.',
      github: 'https://github.com/vanditasingh12/MyMeal',
      tags: ['Cloud Native', 'Distributed Systems', 'Architecture']
    }
  ];

  return (
    <section id="projects" className="py-20">
      <Container>
        <SectionHeader label="PORTFOLIO" title="Featured Projects" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <Card key={idx} className="flex flex-col group h-full">
              <div className="flex-1 flex flex-col">
                <div className="flex gap-2 mb-4">
                  {proj.tags.map(t => (
                    <span key={t} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t}</span>
                  ))}
                </div>
                <h3 className="text-xl font-display font-semibold text-charcoal mb-3">{proj.title}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-1">{proj.desc}</p>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                  <a href={proj.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-1 text-xs">
                    <Github size={18} /> Source
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button variant="outline" onClick={() => window.open('https://github.com/vanditasingh12?tab=repositories', '_blank')}>
            Browse GitHub Repositories
          </Button>
        </div>
      </Container>
    </section>
  );
};
