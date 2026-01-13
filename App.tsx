
import React, { useState, useEffect } from 'react';
import { Language, Project } from './types';
import { CONTENT, NAV_ITEMS } from './constants';
import Sidebar from './components/Sidebar';
import GeminiAssistant from './components/GeminiAssistant';

const ImageSlider: React.FC<{ images: string[] }> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (!images || images.length === 0) return null;

  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-lg border border-slate-100 aspect-video">
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Slide ${idx + 1}`}
            className="w-full h-full object-cover flex-shrink-0"
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-slate-900 opacity-0 transition-opacity hover:bg-white group-hover:opacity-100 focus:opacity-100"
            aria-label="Previous slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-slate-900 opacity-0 transition-opacity hover:bg-white group-hover:opacity-100 focus:opacity-100"
            aria-label="Next slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${currentIndex === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ProjectDetail: React.FC<{ project: Project; lang: Language; onBack: () => void }> = ({ project, lang, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Combine main image with gallery for the slider
  const allImages = [project.image, ...(project.gallery || [])];

  return (
    <div className="pt-24 lg:py-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={onBack}
        className="group mb-8 flex items-center text-sm font-bold uppercase tracking-widest text-slate-900 hover:text-teal-600 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        {lang === 'en' ? 'Back to home' : 'Quay lại trang chủ'}
      </button>

      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl mb-4">{project.title}</h1>
        <ul className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-medium text-teal-700">
              {t}
            </li>
          ))}
        </ul>
        {/* Replaced static image with ImageSlider */}
        <ImageSlider images={allImages} />
      </header >

      <div className="space-y-16 text-slate-600 leading-relaxed">
        {project.details && (
          <>
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4">
                {lang === 'en' ? 'Overview' : 'Tổng quan dự án'}
              </h2>
              <p className="text-lg text-slate-700">{project.details.overview[lang]}</p>
            </section>

            <section className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4">
                  {lang === 'en' ? 'Key Features' : 'Tính năng tiêu biểu'}
                </h2>
                <ul className="space-y-3 text-sm">
                  {project.details.features[lang].map((f, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="text-teal-500 font-bold mt-0.5">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4">
                  {lang === 'en' ? 'Technical Focus' : 'Giải pháp kỹ thuật'}
                </h2>
                <ul className="space-y-3 text-sm">
                  {project.details.technicalSolutions[lang].map((s, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="text-teal-500 font-bold mt-0.5">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4">
                {lang === 'en' ? 'Results' : 'Kết quả đạt được'}
              </h2>
              <ul className="space-y-3 text-sm">
                {project.details.results[lang].map((r, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 rounded-lg border border-teal-50 bg-teal-50/30">
                    <span className="text-teal-500 font-bold mt-0.5">→</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {project.demoUrl && (
          <div className="pt-8 border-t border-slate-100">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg bg-slate-900 px-8 py-4 text-sm font-bold text-white hover:bg-teal-600 transition-all shadow-lg hover:-translate-y-0.5"
            >
              {lang === 'en' ? 'Launch Project Website' : 'Ghé thăm Website dự án'}
              <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div >
        )}

        {
          !project.details && (!project.gallery || project.gallery.length === 0) && (
            <div className="py-24 text-center border-t border-slate-100">
              <p className="text-slate-400 font-medium">
                {lang === 'en' ? 'Full project study coming soon...' : 'Thông tin chi tiết dự án đang được hoàn thiện...'}
              </p>
            </div>
          )
        }
      </div >
    </div >
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState('about');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = ['about', 'experience', 'projects'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selectedProject]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    window.scrollTo(0, 0);
  };

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-4">

        <Sidebar
          content={CONTENT}
          lang={lang}
          navItems={NAV_ITEMS}
          activeSection={activeSection}
          onLangChange={setLang}
          isDetailView={!!selectedProject}
          onBack={() => setSelectedProject(null)}
        />

        <main className="lg:w-1/2">
          {selectedProject ? (
            <ProjectDetail
              project={selectedProject}
              lang={lang}
              onBack={() => setSelectedProject(null)}
            />
          ) : (
            <div className="pt-24 lg:py-24">
              {/* About Section */}
              <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
                <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-white/90 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                  <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 lg:sr-only">
                    {CONTENT.about.title}
                  </h2>
                </div>
                <div className="text-slate-500 leading-relaxed">
                  {CONTENT.about.content.map((p, i) => (
                    <p key={i} className="mb-4">
                      {p}
                    </p>
                  ))}
                  <div className="mt-8">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4">Core Stack</h3>
                    <ul className="flex flex-wrap gap-2">
                      {CONTENT.about.techStack.map((tech) => (
                        <li key={tech} className="flex items-center rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-medium leading-5 text-teal-700">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <hr className="my-16 border-slate-100 md:my-24 lg:my-36" />

              {/* Experience Section */}
              <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
                <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-white/90 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                  <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 lg:sr-only">
                    {CONTENT.experience.title}
                  </h2>
                </div>
                <ol className="group/list">
                  {CONTENT.experience.items.map((item, idx) => (
                    <li key={idx} className="mb-12">
                      <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-50 lg:group-hover:shadow-sm"></div>
                        <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400 sm:col-span-2">
                          {item.period}
                        </header>
                        <div className="z-10 sm:col-span-6">
                          <h3 className="font-medium leading-snug text-slate-900">
                            <div>
                              <a className="inline-flex items-baseline font-medium leading-tight text-slate-900 hover:text-teal-600 focus-visible:text-teal-600 group/link text-base" href={item.link || "#"} target="_blank" rel="noreferrer">
                                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                <span>{item.role[lang]} · <span className="inline-block">{item.company} <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" aria-hidden="true"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path></svg></span></span>
                              </a>
                            </div>
                          </h3>
                          <ul className="mt-2 text-sm leading-normal text-slate-500">
                            {item.description[lang].map((desc, i) => (
                              <li key={i} className="mb-1">• {desc}</li>
                            ))}
                          </ul>
                          <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                            {item.tech.map((t) => (
                              <li key={t} className="mr-1.5 mt-2">
                                <div className="flex items-center rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-medium leading-5 text-teal-700">
                                  {t}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <hr className="my-16 border-slate-100 md:my-24 lg:my-36" />

              {/* Projects Section */}
              <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
                <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-white/90 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                  <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 lg:sr-only">
                    {CONTENT.projects.title}
                  </h2>
                </div>
                <ul className="group/list">
                  {CONTENT.projects.items.map((project, idx) => (
                    <li key={idx} className="mb-12 cursor-pointer" onClick={() => handleProjectClick(project)}>
                      <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-50 lg:group-hover:shadow-sm"></div>
                        <div className="z-10 sm:order-2 sm:col-span-6">
                          <div className="flex items-center gap-2">
                            <h3>
                              <span className="inline-flex items-baseline font-medium leading-tight text-slate-900 hover:text-teal-600 group/link text-base">
                                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                <span>{project.title}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" aria-hidden="true"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path></svg>
                              </span>
                            </h3>
                            {project.isComingSoon && (
                              <span className="inline-flex items-center rounded-full bg-orange-50 border border-orange-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-600">
                                {lang === 'en' ? 'Coming Soon' : 'Sắp ra mắt'}
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-sm leading-normal text-slate-500">
                            {project.description[lang]}
                          </p>
                          <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                            {project.tech.map((t) => (
                              <li key={t} className="mr-1.5 mt-2">
                                <div className="flex items-center rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-medium leading-5 text-teal-700">
                                  {t}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <img alt={project.title} loading="lazy" width="200" height="48" decoding="async" className="rounded border-2 border-slate-100 transition group-hover:border-slate-200 sm:order-1 sm:col-span-2 sm:translate-y-1 shadow-sm" src={project.image} />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <footer className="max-w-md pb-16 text-sm text-slate-400 sm:pb-0">
                <p>
                  Built with <span className="text-slate-600">React</span>, <span className="text-slate-600">Tailwind CSS</span>, and <span className="text-slate-600">Gemini AI</span>. Designed with a clean, light, and minimalist aesthetic.
                </p>
              </footer>
            </div >
          )}
        </main >
      </div >

      <GeminiAssistant content={CONTENT} />
    </div >
  );
};

export default App;
