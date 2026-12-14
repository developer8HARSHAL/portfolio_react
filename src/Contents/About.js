import Container from '../Components/ui/Container';
import SectionHeading from '../Components/ui/SectionHeading';
import {
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiSpring,
  SiFastapi,
  SiPython,
  SiOpenjdk,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiSupabase,
  SiDocker,
  SiGit,
  SiGithubactions,
} from 'react-icons/si';

import { FaCss3Alt } from 'react-icons/fa';

const ICON_COMPONENTS = {
  react: SiReact,
  nextdotjs: SiNextdotjs,
  redux: SiRedux,
  tailwindcss: SiTailwindcss,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3:  FaCss3Alt,
  typescript: SiTypescript,
  nodedotjs: SiNodedotjs,
  express: SiExpress,
  spring: SiSpring,
  fastapi: SiFastapi,
  python: SiPython,
  openjdk: SiOpenjdk,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  supabase: SiSupabase,
  docker: SiDocker,
  git: SiGit,
  githubactions: SiGithubactions,
};

const BRAND_COLORS = {
  react: 'text-sky-400',
  nextdotjs: 'text-neutral-900',
  redux: 'text-violet-600',
  tailwindcss: 'text-cyan-500',
  javascript: 'text-yellow-500',
  html5: 'text-orange-600',
  css3: 'text-blue-600',
  typescript: 'text-blue-600',
  nodedotjs: 'text-green-600',
  express: 'text-neutral-800',
  spring: 'text-green-600',
  fastapi: 'text-teal-500',
  python: 'text-blue-500',
  openjdk: 'text-orange-600',
  mongodb: 'text-green-600',
  postgresql: 'text-blue-700',
  mysql: 'text-sky-700',
  supabase: 'text-emerald-500',
  docker: 'text-blue-500',
  git: 'text-orange-600',
  githubactions: 'text-blue-600',
};

function BrandIcon({ id, className }) {
  const Icon = ICON_COMPONENTS[id];
  if (!Icon) return null;
  return <Icon aria-hidden="true" className={`${className} ${BRAND_COLORS[id] || 'text-foreground'}`} />;
}

const skillRows = [
  {
    label: 'Frontend',
    skills: [
      { id: 'react',       name: 'React'       },
      { id: 'javascript',  name: 'JavaScript'  },
      { id: 'html5',       name: 'HTML'        },
      { id: 'css3',        name: 'CSS'         },
      { id: 'nextdotjs',   name: 'Next.js'     },
      { id: 'tailwindcss', name: 'Tailwind CSS' },
      { id: 'redux',       name: 'Redux'       },
      { id: 'typescript',  name: 'TypeScript'  },
    ],
  },
  {
    label: 'Backend & APIs',
    skills: [
      { id: 'nodedotjs', name: 'Node.js'     },
      { id: 'express',   name: 'Express.js'  },
      { id: 'python',    name: 'Python'      },
      { id: 'fastapi',   name: 'FastAPI'     },
      { id: 'openjdk',   name: 'Java'        },
      { id: 'spring',    name: 'Spring Boot' },
    ],
  },
  {
    label: 'Data & Platforms',
    skills: [
      { id: 'mongodb',    name: 'MongoDB'    },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'mysql',      name: 'MySQL'      },
      { id: 'supabase',   name: 'Supabase'   },
    ],
  },
  {
    label: 'Tooling',
    skills: [
      { id: 'git',           name: 'Git'           },
      { id: 'docker',        name: 'Docker'        },
      { id: 'githubactions', name: 'GitHub Actions' },
    ],
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-label="About, skills, education and experience"
      className="bg-canvas py-section-y"
    >
      <Container>
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-16">
          {/* First row: introduction and skills */}
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <SectionHeading className='pb-6'
            title="About Me"
          />

            <div className="mb-6 inline-flex items-center rounded-full bg-ink px-3 py-1 font-mono text-micro font-semibold uppercase tracking-wide text-paper">
              Open to work
            </div>

            <h2 className="mb-6 max-w-[22ch] font-display text-display font-bold tracking-tight text-foreground">
              I build React interfaces that make complex product workflows feel simple.
            </h2>

            <p className="max-w-[58ch] font-sans text-body-lg leading-relaxed text-muted-strong">
              I focus on frontend engineering: building React and Next.js interfaces,
              integrating APIs, and understanding the services behind them — from
              Node.js to MongoDB and PostgreSQL.
            </p>

            <p className="mt-4 max-w-[52ch] font-sans text-body leading-relaxed text-muted">
              I pay attention to component structure, dependable data flows, and the
              details that make an interface clear and consistent.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-micro uppercase tracking-wide text-muted">
              <span>Pune</span>
              <span aria-hidden="true" className="text-line">/</span>
              <span>Immediate joiner</span>
              <span aria-hidden="true" className="text-line">/</span>
              <span>230+ LeetCode problems solved</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:pt-1">
            <SectionHeading title="Skills" as="h3" size="title" className="mb-7" />

            <div className="space-y-6">
              {skillRows.map(({ label, skills }) => (
                <div key={label}>
                  <p className="mb-3 font-mono text-micro uppercase tracking-wider text-muted">
                    {label}
                  </p>
                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label={`${label} skills`}
                  >
                    {skills.map(({ id, name }) => (
                      <li key={id} className="shrink-0">
                        <span
                          className="flex items-center gap-2 rounded-tile border border-line bg-surface py-2 pl-2.5 pr-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 motion-reduce:transform-none"
                        >
                          <BrandIcon id={id} className="h-[18px] w-[18px] shrink-0" />
                          <span className="font-mono text-small text-muted-strong">{name}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Second row: supporting background, aligned on the same baseline */}
          <div className="min-w-0 border-t border-line pt-7 lg:col-start-2 lg:row-start-2">
            <SectionHeading title="Experience" as="h3" size="title" className="mb-4" />
            <p className="font-sans text-body-lg font-semibold text-foreground">
              Frontend Developer Intern
            </p>
            <p className="mt-2 font-sans text-body text-muted-strong">
              Fulcrum Resources Infinity Pvt. Ltd., Pune
            </p>
            <p className="mt-4 max-w-[58ch] font-sans text-body leading-relaxed text-muted">
            Contributed to an internal HR management product, developing interfaces for employee management, organisational workflows and department administration using React, Next.js and Tailwind CSS.
              <strong className="font-semibold text-foreground">React, Next.js, and Tailwind CSS</strong>.
            </p>
          </div>

          <div className="min-w-0 border-t border-line pt-7 lg:col-start-1 lg:row-start-2">
            <SectionHeading title="Education" as="h3" size="title" className="mb-4" />
            <p className="font-sans text-body-lg font-semibold text-foreground">
              B.E. in Computer Engineering
            </p>
            <p className="mt-2 font-sans text-body text-muted-strong">
              Zeal College of Engineering and Research, Pune
            </p>
            <p className="mt-2 font-mono text-small text-muted">
              2025 · Minor in Data Science
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}