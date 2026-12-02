import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";

const skillGroups = [
  { title: "Development", skills: ["Flutter", "Dart", "TypeScript", "JavaScript", "PHP"] },
  { title: "Platforms & data", skills: ["Firebase", "MySQL", "FlutterFlow", "Next.js"] },
  { title: "Workflow", skills: ["VS Code", "Git", "Figma", "Responsive UI", "Prototyping"] }
];

export default function Home() {
  const featured = projects.filter((project) => project.featured);
  const other = projects.filter((project) => !project.featured);

  return (
    <>
      <Header />
      <main>
        <section id="home" className="relative isolate overflow-hidden">
          <div className="soft-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />
          <Container className="flex min-h-[680px] flex-col justify-center py-28 sm:min-h-[760px]">
            <p className="eyebrow mb-8">Developer · Student · Problem solver</p>
            <h1 className="max-w-5xl text-5xl font-medium leading-[1.05] tracking-[-0.065em] sm:text-7xl lg:text-[5.8rem]">
              Building useful digital experiences <span className="text-muted">with clarity and purpose.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-muted sm:text-lg">
              I’m Rhenzel Bautista, an aspiring software developer interested in thoughtful interfaces,
              practical applications, and technology that solves everyday problems.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-[#101510] transition hover:opacity-85">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm transition hover:border-accent/60">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="mt-24 flex items-center gap-3 text-xs text-muted">
              <span className="h-px w-10 bg-accent" /> Based in the Philippines
            </div>
          </Container>
        </section>

        <section id="about" className="section-space border-t border-line">
          <Container>
            <SectionHeading eyebrow="01 / About" title="Curious by nature. Practical by design." />
            <div className="grid gap-12 md:grid-cols-[1.1fr_.9fr]">
              <div className="space-y-5 text-base leading-8 text-muted">
                <p>
                  I’m an aspiring developer focused on turning ideas into clear, usable digital products.
                  My work so far has included mobile app concepts, academic information systems, and
                  interface design.
                </p>
                <p>
                  I enjoy learning across the development process—from understanding a problem and
                  planning the experience to shaping the interface and connecting the underlying data.
                  I value steady improvement, thoughtful details, and building things that are genuinely useful.
                </p>
              </div>
              <div className="grid gap-4">
                {[
                  ["01", "User-focused thinking", "Start with the people and problem behind the product."],
                  ["02", "Continuous learning", "Explore tools and improve through hands-on projects."],
                  ["03", "Purposeful execution", "Prefer clear, maintainable solutions over needless complexity."]
                ].map(([number, title, copy]) => (
                  <div key={number} className="flex gap-5 border-b border-line pb-5">
                    <span className="pt-1 text-xs text-accent">{number}</span>
                    <div><h3 className="font-medium">{title}</h3><p className="mt-1 text-sm leading-6 text-muted">{copy}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="projects" className="section-space border-t border-line">
          <Container>
            <SectionHeading eyebrow="02 / Selected work" title="Projects built around real needs." description="A selection of academic and independent concepts. Details and links can be updated as each project reaches a public release." />
            <div className="grid gap-5 md:grid-cols-2">
              {featured.map((project) => <ProjectCard key={project.title} project={project} />)}
            </div>
            {other.length > 0 && (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {other.map((project) => <ProjectCard key={project.title} project={project} />)}
              </div>
            )}
            {projects.length === 0 && <p className="rounded-2xl border border-line p-8 text-sm text-muted">Projects will be added here soon.</p>}
          </Container>
        </section>

        <section id="skills" className="section-space border-t border-line">
          <Container>
            <SectionHeading eyebrow="03 / Capabilities" title="Tools I work with." description="A growing toolkit shaped by coursework, experimentation, and project work." />
            <div className="grid gap-10 md:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.title} className="border-t border-line pt-5">
                  <h3 className="mb-5 text-sm font-medium">{group.title}</h3>
                  <ul className="space-y-3">
                    {group.skills.map((skill) => <li key={skill} className="text-sm text-muted">{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section id="contact" className="section-space border-t border-line">
          <Container>
            <div className="max-w-3xl">
              <p className="eyebrow mb-5">04 / Contact</p>
              <h2 className="text-4xl font-medium tracking-[-0.055em] sm:text-6xl">Have an idea worth building?</h2>
              <p className="mt-6 max-w-xl leading-8 text-muted">
                I’m open to learning opportunities, collaborations, and conversations about technology
                and product development. Reach out by email.
              </p>
              <a href="mailto:rigorbautista@gmail.com" className="mt-9 inline-flex items-center gap-3 border-b border-accent pb-2 text-base transition hover:text-accent">
                <Mail size={17} /> rigorbautista@gmail.com <ArrowUpRight size={16} />
              </a>
              <p className="mt-5 text-xs text-muted"></p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
