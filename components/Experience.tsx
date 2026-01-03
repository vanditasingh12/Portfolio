
import React from 'react';
import { Container, SectionHeader, Card } from './UI';
import { Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  const roles = [
    {
      company: 'Reliance - Fynd',
      role: 'Associate Product Engineer',
      period: 'Sept 2025 — Present',
      points: [
        'Built and maintained backend automation services (MERN and Python) that programmatically detected and resolved production issues reducing manual intervention.',
        'Designed script-driven workflows and service integrations to automate repetitive platform operations, improving throughput and enforcing consistent behavior across customer-facing systems.'
      ],
      stack: ['Python', 'MERN', 'Automation', 'Service Integration']
    },
    {
      company: 'NeoXam',
      role: 'Associate Product Engineer',
      period: 'May 2025 — Aug 2025',
      points: [
        'Developed and automated data reconciliation pipelines that ingested, validated, and transformed large financial datasets for downstream systems, improving correctness and repeatability in production workflows.',
        'Implemented rule-based processing and validation logic while collaborating with distributed teams to diagnose system mismatches and ship fixes that stabilized reconciliation outcomes post go-live.'
      ],
      stack: ['Data Pipelines', 'Reconciliation', 'Automation', 'FinTech']
    },
    {
      company: 'Marine Edge',
      role: 'SDE Intern',
      period: 'Oct 2024 — Jan 2025',
      points: [
        'Tested and documented APIs using Postman and Swagger for reliable integrations.',
        'Integrated REST APIs with frontend systems and supported Razorpay payment flows for stable transactions.',
        'Improved deployment reliability through better error handling and configuration validation.'
      ],
      stack: ['Go', 'Postman', 'Swagger', 'REST', 'Razorpay']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white/50">
      <Container>
        <SectionHeader label="JOURNEY" title="Work Experience" />
        
        <div className="space-y-8 max-w-4xl">
          {roles.map((item, idx) => (
            <Card key={idx} className="relative overflow-hidden group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-display font-semibold text-charcoal">{item.role}</h3>
                  <div className="flex items-center gap-2 text-primary-dark font-medium">
                    <Briefcase size={16} />
                    <span>{item.company}</span>
                  </div>
                </div>
                <span className="px-4 py-1.5 bg-cream border border-gray-100 rounded-full text-xs font-semibold text-gray-400">
                  {item.period}
                </span>
              </div>
              
              <ul className="text-gray-600 mb-6 space-y-4 list-none">
                {item.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex gap-4">
                    <div className="mt-2.5 w-2 h-2 rounded-full bg-primary shrink-0"></div>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {item.stack.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-primary/5 text-primary-dark text-[10px] font-bold uppercase tracking-wider rounded-lg border border-primary/10">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
