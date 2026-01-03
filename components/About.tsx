
import React from 'react';
import { Container, SectionHeader, Card } from './UI';
import { Code2, Cpu, Globe, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeader label="INTRODUCTION" title="About Me" />
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-gray-600">
            <p className="text-lg">
              I am a Software Engineer with hands-on experience in backend systems and platform-level automation. I have a strong background in Linux and cloud primitives.
            </p>
            <p>
              My expertise lies in building and maintaining internal services, automating deployment workflows, and improving system reliability through monitoring, incident analysis, and operational standards.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <Card className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary-dark">
                <Cpu size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-charcoal mb-1">Infrastructure Focus</h4>
                <p className="text-sm text-gray-500">Experienced with Linux, Docker, GitOps, and CI/CD pipelines.</p>
              </div>
            </Card>

            <Card className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary-dark">
                <Award size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-charcoal mb-1">Problem Solver</h4>
                <p className="text-sm text-gray-500">Max rating of 1658 on LeetCode with strong DSA proficiency.</p>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
};
