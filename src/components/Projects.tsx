import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { normalizeImageUrl, preloadImages } from '../lib/imageUrl';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

function formatDescriptionPoints(raw?: string): string[] {
  const text = (raw || '').trim();
  if (!text) return [];
  const parts = text
    .split(/\r?\n+|(?=\s+\d+\.\s)/)
    .map(p => p.replace(/^\s*(?:\d+\.|[-•*])\s*/, '').trim())
    .filter(Boolean);
  return parts;
}

let cachedProjects: any[] = [];

export default function Projects() {
  const [projects, setProjects] = useState<any[]>(() => cachedProjects);

  useEffect(() => {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      cachedProjects = items;
      preloadImages(items.map((p: any) => p.image));
      setProjects(items);
    });
  }, []);

  const displayProjects = projects;

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-neon-blue rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {displayProjects.map((project) => (
            <motion.div
              layout
              key={project.id || project.title}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden group border border-white/5 hover:border-neon-blue/30 transition-all duration-500"
            >
              <div className="block h-full">
                <div className="relative w-full overflow-hidden bg-dark-bg/60">
                  <img 
                    src={normalizeImageUrl(project.image)} 
                    alt={project.title} 
                    loading="eager"
                    decoding="sync"
                    className="w-full h-auto block group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent pointer-events-none" />
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-display font-bold group-hover:text-neon-blue transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-4">
                      {project.github && project.github !== '#' && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-neon-blue transition-colors">
                          <Github size={20} />
                        </a>
                      )}
                      {project.live && project.live !== '#' && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-neon-blue transition-colors">
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  {(() => {
                    const points = formatDescriptionPoints(project.description);
                    if (points.length <= 1) {
                      return (
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                          {project.description}
                        </p>
                      );
                    }
                    return (
                      <ul className="space-y-2.5 mb-6 text-sm leading-relaxed text-white/60">
                        {points.map((point, i) => {
                          const colonIdx = point.indexOf(':');
                          const hasTitle = colonIdx > 0 && colonIdx < 60;
                          return (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-neon-blue mt-2 shrink-0" />
                              <span>
                                {hasTitle ? (
                                  <>
                                    <strong className="text-white/90 font-semibold">
                                      {point.slice(0, colonIdx + 1)}
                                    </strong>
                                    {point.slice(colonIdx + 1)}
                                  </>
                                ) : (
                                  point
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    );
                  })()}
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t: string) => (
                      <span key={t} className="text-[10px] uppercase tracking-wider font-bold text-neon-blue/70 px-2 py-1 bg-neon-blue/5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
