import { useEffect, useState } from 'react';
import { USER_DATA } from '@/constants/user';
import { PROJECTS } from '@/constants/projects';
import { EXPERIENCES } from '@/constants/experience';
import { EDUCATION } from '@/constants/education';
import { SKILLS } from '@/constants/skills';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const BLOCK_COLORS = ['#c9cfc4', '#d8c9b8', '#b9c4ce', '#d3d0c2', '#c4b8c9', '#bcc9bd'];
const SHORT_TITLES = ['TOBI', 'Acessibilidade PcD', 'Atria Management', 'Risco de Crédito', 'GL Semijoias'];

function projectLink(p: (typeof PROJECTS)[number]) {
  return p.links.demo || p.links.github || p.links.appStore || null;
}

export default function App() {
  useReveal();
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-[#e9e9e4] text-[#1c1d20] overflow-x-clip">
      {/* Nav mínima */}
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-[#e9e9e4]">
        <nav className="flex items-center justify-between px-6 md:px-12 py-6 text-sm md:text-base font-medium">
          <a href="#topo" className="link-line">© Samuel Rodrigues</a>
          <div className="hidden md:flex gap-10">
            <a className="link-line" href="#projetos">Projetos</a>
            <a className="link-line" href="#sobre">Sobre</a>
            <a className="link-line" href="#experiencia">Experiência</a>
            <a className="link-line" href="#contato">Contato</a>
          </div>
          <a className="link-line md:hidden" href="#contato">Contato</a>
        </nav>
      </header>

      {/* Hero tipográfico */}
      <section id="topo" className="relative min-h-screen flex flex-col justify-end px-6 md:px-12 pb-10 pt-32">
        <div className="flex-1 grid md:grid-cols-12 gap-8 items-center">
          <p className="md:col-span-4 text-xl md:text-2xl leading-snug font-medium max-w-sm">
            Coordenador de TI na Atria Junior e estudante de Sistemas de Informação na UNICAMP.
          </p>
          <div className="md:col-span-4 md:col-start-9 text-base md:text-lg space-y-1 md:text-right">
            <p>Brasil</p>
            <p className="text-[#1c1d20]/60">Full stack & backend</p>
            <a href="/cv.pdf" className="link-line inline-block mt-4 font-medium">Currículo (PDF) ↓</a>
          </div>
        </div>
        <h1 className="font-display font-semibold uppercase leading-[0.85] tracking-tight text-[12.8vw] md:text-[13.5vw] whitespace-nowrap">
          <span className="block overflow-hidden"><span className="rise">Samuel</span></span>
          <span className="block overflow-hidden"><span className="rise rise-2">Rodrigues<span className="text-[#8a8d84]">.</span></span></span>
        </h1>
        <div className="mt-8 flex justify-between text-sm uppercase tracking-widest text-[#1c1d20]/60">
          <span>Portfólio — 2026</span>
          <span className="hidden md:inline">Role para ver os projetos ↓</span>
        </div>
      </section>

      {/* Faixa marquee */}
      <div className="bg-[#1c1d20] text-[#e9e9e4] py-4 overflow-hidden -rotate-1 scale-[1.02]">
        <div className="marquee-track flex whitespace-nowrap font-display text-2xl md:text-4xl font-medium uppercase">
          {[0, 1].map((n) => (
            <span key={n} className="pr-8">
              TypeScript · Java · Python · React · Next.js · Flutter · PostgreSQL · Docker ·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Projetos */}
      <section id="projetos" className="px-6 md:px-12 pt-28 md:pt-40">
        <div className="reveal flex items-end justify-between border-b border-[#1c1d20]/20 pb-6">
          <h2 className="font-display text-5xl md:text-7xl font-semibold uppercase tracking-tight">Projetos</h2>
          <span className="text-sm uppercase tracking-widest text-[#1c1d20]/60">({PROJECTS.length})</span>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-20 md:gap-y-32 mt-16">
          {PROJECTS.map((p, i) => {
            const href = projectLink(p);
            const Wrapper = (href ? 'a' : 'div') as 'a';
            return (
            <Wrapper
              key={p.title}
              {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
              className={`project-block reveal group block ${i % 2 === 1 ? 'md:mt-32' : ''}`}
            >
              <div className="overflow-hidden aspect-[16/10] flex items-center justify-center" style={{ background: BLOCK_COLORS[i % BLOCK_COLORS.length] }}>
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`Screenshot do site ${SHORT_TITLES[i] || p.title}`}
                    loading="lazy"
                    className="project-art w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="project-art text-center px-8">
                    <span className="font-display font-semibold uppercase leading-none tracking-tight text-5xl md:text-7xl block">
                      {SHORT_TITLES[i] || p.title}
                    </span>
                    <span className="mt-4 block text-sm uppercase tracking-widest text-[#1c1d20]/60">{p.category}</span>
                  </div>
                )}
              </div>
              <div className="mt-6 flex items-start justify-between gap-6 border-t border-[#1c1d20]/20 pt-5">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-base md:text-lg leading-relaxed text-[#1c1d20]/75 max-w-xl">{p.description}</p>
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm uppercase tracking-wider text-[#1c1d20]/55">
                    {p.tags.slice(0, 5).map((t) => <span key={t}>{t}</span>)}
                  </p>
                  {p.metrics && <p className="mt-3 text-sm font-medium">{p.metrics}</p>}
                </div>
                {href && <span className="project-arrow shrink-0 grid place-items-center w-12 h-12 rounded-full border border-[#1c1d20]/40 text-xl">↗</span>}
              </div>
            </Wrapper>
            );
          })}
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="px-6 md:px-12 pt-32 md:pt-48">
        <p className="reveal text-sm uppercase tracking-widest text-[#1c1d20]/60">Sobre</p>
        <p className="reveal mt-8 font-display text-3xl md:text-6xl font-medium leading-[1.12] tracking-tight max-w-6xl">
          {USER_DATA.about} Hoje coordeno <span className="text-[#8a8d84]">12 pessoas em 4 projetos</span> na Atria Junior.
        </p>
        <div className="reveal mt-16 grid md:grid-cols-3 gap-10 border-t border-[#1c1d20]/20 pt-10 text-lg">
          <div><p className="text-sm uppercase tracking-widest text-[#1c1d20]/60">Formação</p><p className="mt-3">Sistemas de Informação — UNICAMP<br />Previsão: Jul/2028</p></div>
          <div><p className="text-sm uppercase tracking-widest text-[#1c1d20]/60">Também</p><p className="mt-3">Técnico em Eletroeletrônica — ETEC<br />Concluído em Dez/2022</p></div>
          <div><p className="text-sm uppercase tracking-widest text-[#1c1d20]/60">Idiomas</p><p className="mt-3">Português nativo<br />Inglês intermediário</p></div>
        </div>
      </section>

      {/* Experiência — lista editorial */}
      <section id="experiencia" className="px-6 md:px-12 pt-32 md:pt-48">
        <h2 className="reveal font-display text-5xl md:text-7xl font-semibold uppercase tracking-tight">Experiência</h2>
        <div className="mt-14">
          {EXPERIENCES.map((e) => (
            <article key={e.role + e.period} className="reveal grid md:grid-cols-12 gap-4 md:gap-8 border-t border-[#1c1d20]/20 py-10">
              <p className="md:col-span-3 text-sm uppercase tracking-widest text-[#1c1d20]/60 pt-2">{e.period}</p>
              <div className="md:col-span-9">
                <h3 className="font-display text-3xl md:text-5xl font-semibold tracking-tight">{e.role}</h3>
                <p className="mt-2 text-lg text-[#1c1d20]/70">{e.company}</p>
                <ul className="mt-6 space-y-3 text-base md:text-lg leading-relaxed text-[#1c1d20]/80 max-w-3xl">
                  {e.description.slice(0, 3).map((d) => <li key={d.slice(0, 24)}>{d}</li>)}
                </ul>
                {e.metrics && (
                  <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm uppercase tracking-wider">
                    {e.metrics.map((m) => <span key={m.label}><span className="text-[#1c1d20]/55">{m.label}: </span><strong className="font-semibold">{m.value}</strong></span>)}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <h2 className="reveal font-display text-5xl md:text-7xl font-semibold uppercase tracking-tight mt-28">Formação</h2>
        <div className="mt-14">
          {EDUCATION.map((ed) => (
            <article key={ed.degree} className="reveal grid md:grid-cols-12 gap-4 md:gap-8 border-t border-[#1c1d20]/20 py-10">
              <p className="md:col-span-3 text-sm uppercase tracking-widest text-[#1c1d20]/60 pt-2">{ed.period} · {ed.status}</p>
              <div className="md:col-span-9">
                <h3 className="font-display text-3xl md:text-5xl font-semibold tracking-tight">{ed.degree}</h3>
                <p className="mt-2 text-lg text-[#1c1d20]/70">{ed.institution}</p>
                <p className="mt-4 text-base md:text-lg text-[#1c1d20]/80 max-w-3xl">{ed.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 md:px-12 pt-32 md:pt-44 pb-32 md:pb-44">
        <h2 className="reveal font-display text-5xl md:text-7xl font-semibold uppercase tracking-tight">Stack</h2>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {SKILLS.map((cat) => (
            <div key={cat.category} className="reveal border-t border-[#1c1d20]/20 pt-6">
              <h3 className="text-sm uppercase tracking-widest text-[#1c1d20]/60">{cat.category}</h3>
              <ul className="mt-5 space-y-2 font-display text-2xl font-medium tracking-tight">
                {cat.groups.flatMap((g) => g.items).slice(0, 6).map((item) => (
                  <li key={item.name} className="hover:translate-x-2 transition-transform duration-300">{item.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Footer escuro */}
      <footer id="contato" className="bg-[#1c1d20] text-[#e9e9e4] px-6 md:px-12 pt-28 md:pt-40 pb-10 rounded-t-[2.5rem]">
        <p className="reveal text-sm uppercase tracking-widest text-[#e9e9e4]/60">Tem um projeto ou uma vaga?</p>
        <a href={`mailto:${USER_DATA.email}`} className="reveal mt-8 inline-flex items-center gap-4 rounded-full border border-[#e9e9e4]/40 px-8 py-4 font-display text-2xl md:text-4xl font-medium hover:bg-[#e9e9e4] hover:text-[#1c1d20] transition-colors duration-300">
          {USER_DATA.email} <span>↗</span>
        </a>

        <div className="mt-24 grid md:grid-cols-4 gap-10 border-t border-[#e9e9e4]/20 pt-10 text-base">
          <div>
            <p className="text-sm uppercase tracking-widest text-[#e9e9e4]/50">Social</p>
            <ul className="mt-4 space-y-2">
              <li><a className="link-line" href={USER_DATA.social.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
              <li><a className="link-line" href={USER_DATA.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
              <li><a className="link-line" href={USER_DATA.social.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-[#e9e9e4]/50">Menu</p>
            <ul className="mt-4 space-y-2">
              <li><a className="link-line" href="#projetos">Projetos</a></li>
              <li><a className="link-line" href="#sobre">Sobre</a></li>
              <li><a className="link-line" href="#experiencia">Experiência</a></li>
              <li><a className="link-line" href="/cv.pdf">Currículo (PDF)</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-[#e9e9e4]/50">Local</p>
            <p className="mt-4">Brasil<br /><span className="text-[#e9e9e4]/60">{time} (GMT-3)</span></p>
          </div>
          <div className="md:text-right">
            <a href="#topo" className="link-line">Voltar ao topo ↑</a>
          </div>
        </div>

        <p className="mt-20 font-display font-semibold uppercase leading-[0.85] tracking-tight text-[10.6vw] whitespace-nowrap overflow-hidden">
          Samuel Rodrigues
        </p>
        <div className="mt-8 flex flex-wrap justify-between gap-4 text-sm text-[#e9e9e4]/50">
          <span>© 2026 Samuel Rodrigues da Silva</span>
          <span>Coordenador de TI — Atria Junior · UNICAMP</span>
        </div>
      </footer>
    </div>
  );
}
