import React, { useEffect, useRef, useState } from 'react';
import { Code, Database, Brain, Cloud, Wrench, Users } from 'lucide-react';

const Skills = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const skillCategories = [
    {
      title: 'Programming & Databases',
      icon: <Code className="w-6 h-6" />,
      skills: [
        { name: 'Python', level: 90 },
        { name: 'R', level: 75 },
        { name: 'SQL (MySQL / PostgreSQL)', level: 88 },
        { name: 'NoSQL (MongoDB)', level: 70 }
      ],
      gradient: 'from-teal-400 to-cyan-500'
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain className="w-6 h-6" />,
      skills: [
        { name: 'Scikit-learn', level: 85 },
        { name: 'TensorFlow', level: 78 },
        { name: 'Keras', level: 72 },
        { name: 'LLMs & NLP (Hugging Face)', level: 80 }
      ],
      gradient: 'from-cyan-400 to-emerald-500'
    },
    {
      title: 'Data Visualization',
      icon: <Wrench className="w-6 h-6" />,
      skills: [
        { name: 'Power BI', level: 87 },
        { name: 'Tableau', level: 75 },
        { name: 'Matplotlib & Seaborn', level: 90 },
        { name: 'Excel Dashboards', level: 82 }
      ],
      gradient: 'from-sky-400 to-teal-500'
    },
    {
      title: 'Data Wrangling & Processing',
      icon: <Database className="w-6 h-6" />,
      skills: [
        { name: 'Pandas', level: 95 },
        { name: 'NumPy', level: 93 },
        { name: 'ETL Pipelines', level: 80 },
        { name: 'Time-Series Analysis', level: 85 }
      ],
      gradient: 'from-emerald-400 to-teal-600'
    },
    {
      title: 'Cloud & Tools',
      icon: <Cloud className="w-6 h-6" />,
      skills: [
        { name: 'Git & GitHub', level: 92 },
        { name: 'Google Cloud (BigQuery)', level: 70 },
        { name: 'Hugging Face API', level: 82 },
        { name: 'Gradio / Streamlit', level: 85 }
      ],
      gradient: 'from-cyan-500 to-sky-600'
    },
    {
      title: 'Soft Skills',
      icon: <Users className="w-6 h-6" />,
      skills: [
        { name: 'Communication', level: 95 },
        { name: 'Teamwork', level: 92 },
        { name: 'Problem Solving', level: 90 },
        { name: 'Storytelling with Data', level: 88 }
      ],
      gradient: 'from-teal-300 to-cyan-400'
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
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
                Skills & Technologies
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-cyan-500 mx-auto mb-8"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise across AI, ML, and Data Analytics 🌊✨
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                data-index={index}
                className={`bg-slate-900/60 p-6 rounded-xl border border-slate-700/50 hover:border-teal-400/70 transition-all duration-500 transform hover:scale-105 ${
                  visibleItems.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${category.gradient} mr-4 shadow-md`}>
                    <div className="text-white">{category.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-teal-300 text-sm font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full bg-gradient-to-r ${category.gradient} transition-all duration-1000 ease-out shadow-sm`}
                          style={{
                            width: visibleItems.includes(index) ? `${skill.level}%` : '0%',
                            transitionDelay: `${(skillIndex + 1) * 200}ms`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
