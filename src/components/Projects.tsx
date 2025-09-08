import React, { useEffect, useRef, useState } from 'react';
import { Github, Brain, TrendingUp, Rocket, DollarSign } from 'lucide-react';

const Projects = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const projects = [
    {
      title: 'Gemma 3n for Tamil Oral Heritage Analysis',
      description:
        'Prototype leveraging the Gemma 3n model for Tamil dialect translation & analysis, fine-tuned using Unsloth.',
      icon: <Brain className="w-8 h-8" />,
      tech: ['Gradio', 'Gemma 3n', 'Librosa', 'Unsloth'],
      gradient: 'from-teal-400 to-cyan-500'
    },
    {
      title: 'Lone Wanderer',
      description:
        'AI emotional RPG-style companion built with Lovable AI in under 4 hours for the AI Lovable Hackathon.',
      icon: <TrendingUp className="w-8 h-8" />,
      tech: ['Lovable AI', 'Hugging Face API'],
      gradient: 'from-fuchsia-500 to-purple-500'
    },
    {
      title: 'Tanglish Tweets Sentiment Analysis',
      description:
        'Multilingual sentiment analysis using XLMRoberta with ~70% accuracy on Tanglish datasets.',
      icon: <Rocket className="w-8 h-8" />,
      tech: ['Python', 'XLM Roberta'],
      gradient: 'from-emerald-400 to-green-500'
    },
    {
      title: 'English Premier League Data Analysis',
      description:
        'EDA in Python with interactive Power BI dashboards visualizing EPL team performances (2023-24).',
      icon: <DollarSign className="w-8 h-8" />,
      tech: ['Python', 'EDA', 'Power BI'],
      gradient: 'from-amber-400 to-orange-500'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleItems((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.3 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-teal-400 to-fuchsia-500 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-fuchsia-500 mx-auto mb-8"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A peek into my AI, ML, and data adventures — where creativity meets code 🚀✨
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                data-index={index}
                className={`relative bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl
                  ${visibleItems.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                `}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                {/* Icon */}
                <div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${project.gradient} text-white mb-4`}
                >
                  {project.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>

                {/* Description */}
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-800 text-teal-300 text-xs rounded-lg border border-slate-600 hover:border-fuchsia-400 transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* View More */}
          <div className="text-center mt-16">
            <a
              href="https://github.com/Janet-Priya"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-fuchsia-500 text-white font-semibold hover:from-teal-600 hover:to-fuchsia-600 transition-all duration-300 transform hover:scale-105"
            >
              <Github size={20} />
              <span>View All Projects</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
