import React from 'react';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';

export const Blog = () => {
  const posts = [
    {
      id: 'post-1',
      title: 'ANSI/BHMA Lock Grade Standards Explained',
      excerpt: 'Understand differences between Grade 1, Grade 2, and Grade 3 security specifications, and why commercial properties require Grade 1 deadbolts.',
      category: 'Security Standards',
      date: 'June 18, 2026',
      author: 'A. Malik (Metallurgy Chief)',
      readTime: '6 min read',
      content: 'Choosing a security deadbolt requires analyzing building certifications. The American National Standards Institute (ANSI) alongside BHMA sets stress metrics. Grade 1 certifies locks capable of surviving 800,000 operations and 10 heavy strikes.'
    },
    {
      id: 'post-2',
      title: 'Choosing Finishes: Gold Lacquered vs Matte Black',
      excerpt: 'A styling blueprint on matching hardware finish treatments with residential entry architecture and interior cabinet layouts.',
      category: 'Design Blueprint',
      date: 'May 12, 2026',
      author: 'S. Malik (Design Director)',
      readTime: '5 min read',
      content: 'Finishes act as the final signature on custom joinery. Satin brass or gold finishes introduce luxury accents to dark walnut panels, while matte black levers establish clean minimalist lines on modern white doors.'
    },
    {
      id: 'post-3',
      title: 'The Biometric Frontier: Smart Keyless Biometrics',
      excerpt: 'An audit of modern fingerprint lock security, battery backups, and local offline encryption protocols against network breaches.',
      category: 'Smart Hardware',
      date: 'April 05, 2026',
      author: 'Tech Engineering Team',
      readTime: '8 min read',
      content: 'Keyless biometric entry uses capacitive fingerprint scanners. When buying smart locks, prioritize systems storing biometric credentials locally on secure elements rather than in the cloud to prevent network snooping.'
    }
  ];

  return (
    <main className="bg-surface-light min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <span className="font-heading text-xs font-semibold text-brand-gold uppercase tracking-widest block mb-2">
            The Locksmith Digest
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wider text-brand-black mb-4">
            Security & Design Insights
          </h1>
          <div className="w-16 h-1 bg-brand-gold mx-auto" />
          <p className="font-body text-xs sm:text-sm text-gray-500 max-w-md mx-auto mt-4">
            Professional guidelines from our senior locksmiths, metallurgists, and interior decorators.
          </p>
        </div>

        {/* Blog Post List */}
        <div className="space-y-10">
          {posts.map((post) => (
            <article key={post.id} className="bg-white border border-gray-200 p-6 sm:p-10 shadow-sm flex flex-col md:flex-row gap-8 items-start hover:border-brand-gold transition-colors duration-300">
              
              {/* Left Column: Post Metadata */}
              <div className="md:w-1/4 space-y-3 shrink-0">
                <span className="inline-block text-[10px] font-heading font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 px-2.5 py-1 border border-brand-gold/20">
                  {post.category}
                </span>
                
                <div className="flex flex-col space-y-1.5 text-xs text-gray-500 font-body">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Title and Content */}
              <div className="flex-1 space-y-4">
                <h2 className="font-heading font-bold text-lg sm:text-xl text-brand-black uppercase tracking-wide hover:text-brand-red transition-colors cursor-pointer">
                  {post.title}
                </h2>
                <p className="font-body text-sm text-gray-600 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="text-xs text-gray-400 font-body leading-relaxed bg-surface-light p-4 border-l-2 border-brand-red border-dashed">
                  {post.content}
                </div>
                <button
                  onClick={() => alert(`Reading full details of: ${post.title}`)}
                  className="group flex items-center space-x-2 text-xs font-heading font-semibold text-brand-red uppercase tracking-wider hover:text-brand-red-dark transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>
    </main>
  );
};
