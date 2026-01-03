
import React from 'react';
import { Container, SectionHeader, Card } from './UI';
import { GraduationCap } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section className="py-20">
      <Container>
        <SectionHeader label="FOUNDATION" title="Education" />
        
        <div className="max-w-3xl">
          <Card className="flex flex-col md:flex-row md:items-center gap-8 border-l-4 border-l-primary">
            <div className="p-4 bg-primary/10 rounded-2xl text-primary-dark shrink-0">
              <GraduationCap size={40} />
            </div>
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-display font-semibold text-charcoal">B.E in Information Science and Engineering</h3>
                <span className="text-sm font-semibold text-gray-400">2021 — 2025</span>
              </div>
              <p className="text-lg text-primary-dark font-medium mb-2">BMS Institute of Technology and Management</p>
              <p className="text-gray-500 text-sm mb-4">CGPA: 9.2/10. Bengaluru, Karnataka.</p>
              <div className="flex flex-wrap gap-2">
                {['DSA', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks'].map(course => (
                  <span key={course} className="text-[10px] font-semibold bg-cream px-2 py-1 rounded-md text-gray-400 border border-gray-100">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
};
