import PortfolioMotion from "./PortfolioMotion";
import ThemeToggle from "./ThemeToggle";

const expertise = [
  "Digital Marketing",
  "Social Media Strategy",
  "Content Planning",
  "Graphic Design",
  "Branding",
  "Campaign Strategy",
  "Instagram Management",
  "Visual Storytelling",
  "Canva",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "CapCut",
  "Copywriting",
];

const projects = [
  {
    title: "D'Fleurise Florist",
    role: "Founder - Brand & Social Media",
    description:
      "A flower shop and florist brand focused on curated flower arrangements, elegant presentation, seasonal campaigns, customer experience, and social media storytelling.",
  },
  {
    title: "Freelance Graphic Design",
    role: "Visual Design - Branding - Social Content",
    description:
      "Created social media visuals, promotional materials, brand assets, and content designs for digital campaigns and small businesses.",
  },
  {
    title: "Social Media Specialist",
    role: "Content Planning - Campaign Strategy",
    description:
      "Planned and managed social media content to help brands build a stronger online presence through consistent visuals, messaging, and storytelling.",
  },
];

const experience = [
  {
    period: "January 2022 - Present",
    company: "Overt Software Solutions",
    location: "United Kingdom",
    role: "Content and Communication Supervisor",
    points: [
      "Collaborates with the team to produce digital content including blog posts, social media posts, PDF reports, newsletters, and customer stories.",
      "Arranges digital marketing campaigns and advertisement planning across brand communication channels.",
      "Monitors campaign and social media performance metrics to refine content direction and execution.",
      "Designs social media posts, website visuals, print and digital mockups, and short-form video materials.",
    ],
  },
  {
    period: "June 2022 - Present",
    company: "D'Fleurise Florist",
    location: "Tangerang, Indonesia",
    role: "Co-Founder and Florist",
    points: [
      "Oversees brand development, social media content, advertising, customer communication, and business growth.",
      "Creates new floral arrangements for weddings, engagements, product launches, seasonal moments, and graduation.",
      "Manages production status, timelines, delivery details, and customer experience from inquiry to fulfillment.",
    ],
  },
  {
    period: "September 2021 - December 2021",
    company: "Overt Software Solutions",
    location: "United Kingdom",
    role: "Marketing Assistant",
    points: [
      "Supported market and competitor research, blog and newsletter schedules, social media visuals, and customer testimonial collection.",
      "Designed featured images and marketing content for blog posts and social channels.",
    ],
  },
  {
    period: "October 2021 - December 2021",
    company: "Universitas Pelita Harapan",
    location: "Tangerang, Indonesia",
    role: "Administrative Consultant",
    points: [
      "Analyzed operational systems for campus organizations and contributed administrative workflow solutions.",
      "Helped improve screening and internal process efficiency for events and organization needs.",
    ],
  },
  {
    period: "June 2021 - July 2021",
    company: "PT SMART Tbk.",
    location: "Jakarta, Indonesia",
    role: "Quality Control Intern",
    points: [
      "Analyzed raw material and finished product samples while learning end-to-end manufacturing systems.",
      "Determined product acceptability using quality-based data and production standards.",
    ],
  },
];

const portfolioPieces = [
  {
    title: "Floral Product Styling",
    category: "D'Fleurise Florist",
    description:
      "Curated bouquet presentation, product framing, and visual styling for flower arrangements and gifting moments.",
    gradient:
      "from-[#411824] via-[#7C3A4B] to-[#F1E7DF]",
  },
  {
    title: "Instagram Campaign Visuals",
    category: "Social Content",
    description:
      "Seasonal social media concepts for product launches, celebration moments, and customer-facing campaigns.",
    gradient:
      "from-[#F8EFEA] via-[#B9975B] to-[#5B2333]",
  },
  {
    title: "Promotional Design",
    category: "Graphic Design",
    description:
      "Promotional materials, announcement layouts, and campaign assets created for digital marketing execution.",
    gradient:
      "from-[#FFFFFF] via-[#E7DFDD] to-[#411824]",
  },
  {
    title: "Brand Content Direction",
    category: "Marketing",
    description:
      "Content planning, visual consistency, copy direction, and storytelling for brand presence across social platforms.",
    gradient:
      "from-[#5B2333] via-[#411824] to-[#B9975B]",
  },
];

export default function Home() {
  return (
    <main className="theme-page min-h-screen overflow-hidden bg-[#FAF8F6] text-[#2D2A2B]">
      <nav className="theme-nav sticky top-0 z-50 border-b border-[#E7DFDD]/80 bg-[#FAF8F6]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a
            href="#top"
            className="theme-primary-text font-serif text-2xl font-semibold tracking-[0.04em] text-[#5B2333]"
          >
            MR
          </a>
          <div className="theme-muted hidden items-center gap-8 text-sm font-medium text-[#7A7074] md:flex">
            <a href="#about" className="transition hover:text-[#5B2333]">
              About
            </a>
            <a href="#work" className="transition hover:text-[#5B2333]">
              Work
            </a>
            <a href="#experience" className="transition hover:text-[#5B2333]">
              Experience
            </a>
            <a href="#contact" className="transition hover:text-[#5B2333]">
              Contact
            </a>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="https://www.linkedin.com/in/michelle-rustamin-476183228/"
              target="_blank"
              rel="noreferrer"
              className="theme-primary-text theme-border rounded-full border border-[#5B2333]/25 px-4 py-2 text-sm font-semibold text-[#5B2333] transition hover:border-[#5B2333] hover:bg-[#5B2333] hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </nav>

      <section
        id="top"
        className="relative mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-20"
      >
        <div className="absolute left-0 top-24 -z-10 h-72 w-72 rounded-full bg-[#B9975B]/10 blur-3xl" />
        <div className="reveal space-y-8" data-motion="slide-right">
          <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#B9975B]">
            Portfolio / Creative Marketing
          </p>
          <div className="space-y-5">
            <h1 className="theme-heading max-w-4xl font-serif text-6xl font-semibold leading-[0.9] text-[#411824] sm:text-7xl lg:text-8xl">
              Michelle Rustamin
            </h1>
            <p className="theme-primary-text max-w-2xl text-2xl font-medium leading-snug text-[#5B2333] sm:text-3xl">
              Creative Marketing, Social Media & Graphic Design
            </p>
          </div>
          <p className="theme-muted max-w-xl text-lg leading-8 text-[#7A7074]">
            Helping brands tell beautiful stories through thoughtful strategy,
            elegant visuals, and meaningful digital experiences.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="theme-primary-bg luxury-sheen rounded-full bg-[#5B2333] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_18px_45px_rgba(91,35,51,0.18)] transition hover:bg-[#411824]"
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className="theme-card theme-primary-text rounded-full border border-[#5B2333]/25 bg-white/60 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.16em] text-[#5B2333] transition hover:border-[#5B2333] hover:bg-white"
            >
              Contact Michelle
            </a>
          </div>
        </div>

        <div className="reveal relative mx-auto w-full max-w-lg" data-motion="slide-left">
          <div className="hero-card-float aspect-[4/5] rounded-[2rem] border border-[#E7DFDD] bg-[linear-gradient(145deg,#FFFFFF_0%,#F4EEE9_46%,#5B2333_47%,#411824_100%)] p-5 shadow-[0_30px_90px_rgba(65,24,36,0.16)]">
            <div className="theme-card flex h-full flex-col justify-between rounded-[1.45rem] border border-white/50 bg-white/78 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B9975B]">
                  Editorial
                </span>
                <span className="h-px w-24 bg-[#B9975B]" />
              </div>
              <div className="space-y-5">
                <div className="h-44 rounded-t-full rounded-b-[2rem] bg-[radial-gradient(circle_at_50%_20%,#FAF8F6_0%,#E7DFDD_38%,#5B2333_39%,#411824_100%)]" />
                <p className="theme-heading font-serif text-4xl leading-tight text-[#411824]">
                  Strategy shaped with visual intention.
                </p>
              </div>
              <div className="theme-muted grid grid-cols-3 gap-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#7A7074]">
                <span className="theme-card rounded-full border border-[#E7DFDD] bg-white py-3">
                  Social
                </span>
                <span className="theme-card rounded-full border border-[#E7DFDD] bg-white py-3">
                  Brand
                </span>
                <span className="theme-card rounded-full border border-[#E7DFDD] bg-white py-3">
                  Visual
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="theme-surface border-y border-[#E7DFDD] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div className="reveal" data-motion="slide-right">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9975B]">
              About
            </p>
            <h2 className="theme-heading mt-4 font-serif text-5xl font-semibold text-[#411824] sm:text-6xl">
              Premium visuals with practical marketing thinking.
            </h2>
          </div>
          <div className="theme-muted reveal space-y-6 text-lg leading-8 text-[#7A7074]" data-motion="slide-left">
            <p>
              Michelle is a creative marketer and visual designer helping brands
              grow through social media strategy, content planning, graphic
              design, branding, and visual storytelling.
            </p>
            <p>
              She also runs D&apos;Fleurise Florist, bringing hands-on
              experience in brand building, customer communication, content
              creation, campaign planning, and business ownership.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="reveal mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9975B]">
              Expertise
            </p>
            <h2 className="theme-heading mt-4 font-serif text-5xl font-semibold text-[#411824]">
              Capabilities
            </h2>
          </div>
          <p className="theme-muted max-w-xl text-base leading-7 text-[#7A7074]">
            A focused mix of strategy, design, and digital execution for brands
            that need presence, polish, and consistency.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => (
            <div
              key={item}
              className="theme-card theme-primary-text reveal rounded-2xl border border-[#E7DFDD] bg-white px-5 py-4 text-sm font-semibold text-[#5B2333] shadow-[0_18px_50px_rgba(65,24,36,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B9975B]/60 hover:shadow-[0_22px_60px_rgba(65,24,36,0.09)]"
              data-motion="pop"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="theme-band bg-[#411824] text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="reveal mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9975B]">
              Selected Work
            </p>
            <h2 className="mt-4 font-serif text-5xl font-semibold sm:text-6xl">
              Featured Projects
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="theme-band-card reveal rounded-[1.5rem] border border-white/12 bg-white/[0.06] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-2 hover:border-[#B9975B]/45 hover:bg-white/[0.09]"
                data-motion="pop"
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-serif text-5xl text-[#B9975B]">
                    0{index + 1}
                  </span>
                  <span className="h-px w-20 bg-[#B9975B]/70" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B9975B]">
                  {project.role}
                </p>
                <h3 className="mt-4 font-serif text-3xl font-semibold">
                  {project.title}
                </h3>
                <p className="mt-5 leading-7 text-white/72">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="reveal mb-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9975B]">
              Portfolio Preview
            </p>
            <h2 className="theme-heading mt-4 font-serif text-4xl font-semibold leading-[1.03] text-[#411824] sm:text-5xl lg:text-6xl">
              Products, Content & Visual Direction.
            </h2>
          </div>
          <p className="theme-muted max-w-2xl text-base leading-8 text-[#7A7074] lg:pt-16">
            A curated preview of the kind of visual work Michelle brings
            together: product styling, campaign visuals, promotional design,
            and brand content systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioPieces.map((piece, index) => (
            <article
              key={piece.title}
              className="theme-card reveal group overflow-hidden rounded-[1.75rem] border border-[#E7DFDD] bg-white shadow-[0_24px_70px_rgba(65,24,36,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_80px_rgba(65,24,36,0.13)]"
              data-motion="pop"
            >
              <div
                className={`relative min-h-72 bg-gradient-to-br ${piece.gradient} p-6`}
              >
                <div className="absolute inset-5 rounded-[1.25rem] border border-white/35" />
                <div className="absolute right-7 top-7 rounded-full border border-white/45 bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                  0{index + 1}
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-24 rounded-t-full rounded-b-2xl bg-white/82 shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition duration-500 group-hover:-translate-y-2" />
                    <div className="h-24 rounded-2xl bg-white/55 shadow-[0_12px_35px_rgba(0,0,0,0.1)] transition duration-500 group-hover:-translate-y-4" />
                    <div className="h-24 rounded-t-full rounded-b-2xl bg-white/72 shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition duration-500 group-hover:-translate-y-1" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B9975B]">
                  {piece.category}
                </p>
                <h3 className="theme-heading mt-3 font-serif text-3xl font-semibold text-[#411824]">
                  {piece.title}
                </h3>
                <p className="theme-muted mt-4 leading-7 text-[#7A7074]">
                  {piece.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div className="reveal min-h-[420px] rounded-[2rem] border border-[#E7DFDD] bg-[linear-gradient(135deg,#FFFFFF_0%,#F3EDEA_52%,#5B2333_53%,#411824_100%)] p-6 shadow-[0_30px_80px_rgba(65,24,36,0.12)]" data-motion="slide-right">
          <div className="theme-card-soft flex h-full flex-col justify-between rounded-[1.5rem] border border-white/60 bg-[#FAF8F6]/80 p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B9975B]">
                D&apos;Fleurise Florist
              </p>
              <h2 className="theme-heading mt-5 font-serif text-5xl font-semibold leading-none text-[#411824]">
                Floral storytelling as brand practice.
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Seasonal Campaigns", "Customer Experience", "Visual Content", "Brand Ownership"].map(
                (item) => (
                  <span
                    key={item}
                    className="theme-card theme-primary-text rounded-2xl border border-[#E7DFDD] bg-white px-4 py-3 text-sm font-semibold text-[#5B2333]"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
        <div className="reveal flex flex-col justify-center space-y-6" data-motion="slide-left">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9975B]">
            Brand Owner
          </p>
          <h2 className="theme-heading font-serif text-5xl font-semibold text-[#411824] sm:text-6xl">
            Building a real brand from concept to customer touchpoint.
          </h2>
          <p className="theme-muted text-lg leading-8 text-[#7A7074]">
            D&apos;Fleurise Florist is a flower shop and florist brand that
            reflects Michelle&apos;s ability to translate taste, timing,
            communication, and presentation into a cohesive customer experience.
            The brand demonstrates practical ownership across social content,
            campaign planning, product presentation, and customer care.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="https://dfleurise-web.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="theme-primary-bg luxury-sheen w-fit rounded-full bg-[#5B2333] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_18px_45px_rgba(91,35,51,0.16)] transition hover:bg-[#411824]"
            >
              Visit Website
            </a>
            <a
              href="https://www.instagram.com/dfleurise.id"
              target="_blank"
              rel="noreferrer"
              className="theme-border theme-primary-text w-fit rounded-full border border-[#5B2333]/25 px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[#5B2333] transition hover:border-[#5B2333] hover:bg-[#5B2333] hover:text-white"
            >
              Visit Instagram
            </a>
          </div>
        </div>
      </section>

      <section id="experience" className="theme-surface border-y border-[#E7DFDD] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="reveal mb-12 max-w-3xl" data-motion="slide-right">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9975B]">
              Experience
            </p>
            <h2 className="theme-heading mt-4 font-serif text-5xl font-semibold leading-none text-[#411824] sm:text-6xl">
              Strategy, content, design, and brand ownership.
            </h2>
          </div>

          <div className="space-y-5">
            {experience.map((item) => (
              <article
                key={`${item.company}-${item.role}`}
                className="theme-card-soft reveal grid gap-6 rounded-[1.5rem] border border-[#E7DFDD] bg-[#FAF8F6] p-6 shadow-[0_18px_50px_rgba(65,24,36,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B9975B]/60 md:grid-cols-[0.34fr_0.66fr]"
                data-motion="slide-left"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B9975B]">
                    {item.period}
                  </p>
                  <h3 className="theme-heading mt-4 font-serif text-3xl font-semibold leading-tight text-[#411824]">
                    {item.role}
                  </h3>
                  <p className="theme-primary-text mt-3 text-sm font-semibold text-[#5B2333]">
                    {item.company}
                  </p>
                  <p className="theme-muted mt-1 text-sm text-[#7A7074]">
                    {item.location}
                  </p>
                </div>
                <ul className="theme-muted space-y-3 text-sm leading-7 text-[#7A7074] sm:text-base">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-3 size-1.5 shrink-0 rounded-full bg-[#B9975B]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="theme-primary-bg reveal rounded-[2rem] bg-[#5B2333] px-6 py-12 text-center text-white shadow-[0_30px_90px_rgba(91,35,51,0.2)] sm:px-10 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9975B]">
            Contact
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-5xl font-semibold leading-tight sm:text-6xl">
            Ready to create thoughtful digital stories.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/75">
            For marketing, social media, graphic design, and brand collaboration
            opportunities, connect with Michelle through LinkedIn.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="https://www.linkedin.com/in/michelle-rustamin-476183228/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-[#5B2333] transition hover:bg-[#FAF8F6]"
            >
              Contact Michelle
            </a>
            <a
              href="https://dfleurise-web.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white/10"
            >
              Florist Website
            </a>
            <a
              href="https://www.instagram.com/dfleurise.id"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white/10"
            >
              D&apos;Fleurise Florist
            </a>
          </div>
        </div>
      </section>
      <PortfolioMotion />
    </main>
  );
}
