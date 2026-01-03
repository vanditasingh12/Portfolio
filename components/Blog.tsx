
import React from 'react';
import { Container, SectionHeader, Card } from './UI';
import { ArrowRight } from 'lucide-react';

export const Blog: React.FC = () => {
  const posts = [
    {
      title: 'Kubernetes at Scale: How We Reduced Deployment Time from Hours to Minutes',
      date: 'Nov 2025',
      readTime: '6 min read',
      href: 'https://medium.com/@vanditalko/kubernetes-at-scale-how-we-reduced-deployment-time-from-hours-to-minutes-6f7c18e956e1',
      excerpt: 'How I used config sync and manifest checks to build a self-healing agent architecture.'
    },
    {
      title: 'Beyond CRUD: How I Think About Scalable Systems as a Software Engineer',
      date: 'Dec 2025',
      readTime: '10 min read',
      href: 'https://medium.com/@vanditalko/beyond-crud-how-i-think-about-scalable-systems-as-a-software-engineer-8c0ea9034e70',
      excerpt: 'Exploring peer consistency under load and synchronization logic in distributed systems.'
    }
  ];

  return (
    <section id="blog" className="py-20 bg-white/50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader label="WRITING" title="Technical Articles" className="mb-0" />
          <a href="https://medium.com/@vanditalko" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary-dark flex items-center gap-2 group">
            View all posts <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            /* Updated onClick to wrap window.open in a block to ensure it returns void */
            <Card key={idx} className="group cursor-pointer" onClick={() => { window.open(post.href, '_blank'); }}>
              <div className="flex items-center gap-3 mb-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-2xl font-display font-semibold text-charcoal mb-4 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-500 mb-6">{post.excerpt}</p>
              <div className="flex items-center gap-2 text-primary-dark font-semibold text-sm">
                Read Story <ArrowRight size={16} />
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
