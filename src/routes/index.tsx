import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  FileText,
  MapPin,
  PawPrint,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: PortfolioHome,
});

const navigation = [
  ["HOME", "home"],
  ["ABOUT", "about"],
  ["ACADEMICS", "academics"],
  ["ACTIVITIES", "activities"],
  ["EXPERIENCES", "experiences"],
  ["RESEARCH", "research"],
  ["IMPACT PROJECTS", "impact-projects"],
  ["BLOGS", "blogs"],
  ["CONTACT", "contact"],
] as const;

const subjects = [
  ["English A: Language and Literature", "SL"],
  ["Spanish Ab Initio", "SL"],
  ["Psychology", "HL"],
  ["Economics", "HL"],
  ["Physics", "SL"],
  ["Mathematics: Applications and Interpretation", "HL"],
  ["Extended Essay / Theory of Knowledge", "In progress"],
] as const;

function PhotoPlaceholder({
  title,
  caption = "A genuine photograph can be added here",
  className = "",
}: {
  title: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      className={`photo-placeholder ${className}`}
      role="img"
      aria-label={`${title} photograph placeholder`}
    >
      <Camera size={24} strokeWidth={1.4} aria-hidden="true" />
      <span className="photo-placeholder__title">{title}</span>
      <span className="photo-placeholder__caption">{caption}</span>
    </div>
  );
}

function SectionHeading({
  id,
  kicker,
  title,
  description,
}: {
  id?: string;
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow section-kicker">{kicker}</span>
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function DocumentPlaceholder({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="document-placeholder">
      <FileText size={19} strokeWidth={1.5} aria-hidden="true" />
      <div>
        <strong>{title}</strong>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function FieldPlaceholder({
  label,
  value = "Details coming soon",
}: {
  label: string;
  value?: string;
}) {
  return (
    <div className="field-placeholder">
      <strong>{label}</strong>
      <span>{value}</span>
    </div>
  );
}

function PortfolioHome() {
  return (
    <div className="portfolio-page" id="home">
      <header className="portfolio-nav">
        <div className="portfolio-container portfolio-nav__inner">
          <a className="portfolio-wordmark" href="#home" aria-label="Lakshya Adimisetty, home">
            L<span>.</span>A
          </a>
          <nav className="portfolio-nav__links" aria-label="Main navigation">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="portfolio-container portfolio-hero" aria-labelledby="hero-title">
          <div className="portfolio-hero__grid">
            <div className="reveal">
              <span className="eyebrow">A student of ideas, people & possibility</span>
              <h1 className="hero-title" id="hero-title">
                Hello, I’m Lakshya.
              </h1>
              <p className="hero-subtitle">
                Exploring Business, Analytics and the Ideas That Shape Our World.
              </p>
              <div className="hero-copy">
                <p>
                  I am a high school student interested in understanding how businesses operate, how
                  data influences decisions and how people interact with the world around them.
                </p>
                <p>
                  My academic interests lie at the intersection of Business Analytics, Management
                  and Economics. Beyond academics, I enjoy contributing to community initiatives,
                  challenging myself through high-altitude trekking and developing my musical
                  abilities.
                </p>
                <p>
                  I believe that meaningful learning happens both inside and outside the classroom,
                  through curiosity, discipline and real-world experiences.
                </p>
              </div>
              <div className="hero-actions">
                <button className="portfolio-button portfolio-button--muted" type="button" disabled>
                  MY RESUME · COMING SOON
                </button>
                <button
                  className="portfolio-button portfolio-button--outline portfolio-button--muted"
                  type="button"
                  disabled
                >
                  LINKEDIN · COMING SOON
                </button>
                <a className="portfolio-button portfolio-button--outline" href="#about">
                  EXPLORE MY JOURNEY <ArrowDownRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="portrait-wrap reveal">
              <PhotoPlaceholder
                title="Lakshya"
                caption="Portrait photograph placeholder"
                className="portrait-placeholder"
              />
              <p className="portrait-caption">Visakhapatnam, India · Curious by nature</p>
            </div>
          </div>
        </section>

        <nav className="portfolio-container quick-links" aria-label="Explore portfolio sections">
          {[
            ["Academic Journey", "academics"],
            ["Experiences", "experiences"],
            ["Beyond Academics", "activities"],
            ["Projects & Research", "impact-projects"],
          ].map(([label, id]) => (
            <a className="quick-link" href={`#${id}`} key={id}>
              {label} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <section className="portfolio-section" id="about" aria-labelledby="about-title">
          <div className="portfolio-container about-grid">
            <PhotoPlaceholder
              title="A little more about me"
              caption="Personal photograph placeholder"
            />
            <div className="about-copy reveal">
              <SectionHeading
                id="about-title"
                kicker="The person behind the questions"
                title="A Little More About Me"
                description="A growing interest in how people, information and ideas come together to shape better decisions."
              />
              <p>
                I am curious about business analytics and management, especially how data can
                support thoughtful business decisions. Economics and psychology help me explore the
                systems around us and the people within them.
              </p>
              <p>
                Away from class, PawpUp has given me a way to contribute to community animal
                welfare. Himalayan trekking has challenged my endurance, while learning keyboard
                continues to teach me patience and consistency.
              </p>
              <blockquote className="philosophy">
                “Growth comes from stepping outside familiar boundaries, embracing challenges and
                remaining consistent even when the journey becomes difficult.”
              </blockquote>
            </div>
          </div>
        </section>

        <section
          className="portfolio-section portfolio-section--tint"
          id="academics"
          aria-labelledby="academics-title"
        >
          <div className="portfolio-container">
            <SectionHeading
              id="academics-title"
              kicker="Learning with intention"
              title="My Academic Foundation"
              description="An academic path shaped by international curricula and an interest in business, people and analytical thinking."
            />
            <div className="timeline">
              <article className="timeline-card">
                <span className="timeline-card__grade">Grades 9–10</span>
                <h3>Oakridge International School</h3>
                <p>IGCSE curriculum</p>
              </article>
              <article className="timeline-card">
                <span className="timeline-card__grade">Grades 11–12</span>
                <h3>10X International School</h3>
                <p>International Baccalaureate (IB)</p>
              </article>
            </div>
            <h3 className="section-subtitle">Current subjects & areas of study</h3>
            <div className="subject-grid">
              {subjects.map(([name, level]) => (
                <div className="subject-pill" key={name}>
                  {name}
                  <span>{level}</span>
                </div>
              ))}
            </div>
            <p className="academic-note">
              Interested in Business Analytics, Business Administration and Business Management,
              with further interests in economics, psychology, mathematics, data analysis and
              entrepreneurship. Academic results are left blank until verified records are
              available.
            </p>
            <div className="performance-grid" aria-label="Academic performance placeholders">
              {[
                "Grade 9 results",
                "Grade 10 results",
                "Grade 11 performance",
                "Grade 12 performance",
                "Predicted grades",
              ].map((label) => (
                <div className="performance-card" key={label}>
                  <strong>{label}</strong>
                  <span>To be added from verified academic records</span>
                </div>
              ))}
            </div>
            <h3 className="section-subtitle">Academic documents</h3>
            <div className="document-grid">
              <DocumentPlaceholder title="Report cards" detail="Academic document placeholder" />
              <DocumentPlaceholder title="Certificates" detail="Academic certificate placeholder" />
              <DocumentPlaceholder
                title="Extended Essay / TOK"
                detail="Progress details to be added"
              />
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="activities" aria-labelledby="activities-title">
          <div className="portfolio-container">
            <SectionHeading
              id="activities-title"
              kicker="Community, endurance & creativity"
              title="What I Learn Beyond the Classroom"
              description="Experiences that have helped me practise responsibility, resilience and steady effort."
            />

            <article className="activity-grid reveal">
              <div className="activity-visual">
                <PhotoPlaceholder
                  title="PawpUp in action"
                  caption="Community activity photograph placeholder"
                />
                <div className="mini-gallery" aria-label="PawpUp photo placeholders">
                  <PhotoPlaceholder title="Feeding activity" caption="Gallery image" />
                  <PhotoPlaceholder title="Community" caption="Gallery image" />
                  <PhotoPlaceholder title="PawpUp" caption="Gallery image" />
                </div>
              </div>
              <div className="activity-detail">
                <span className="activity-meta">
                  Community service · Co-Coordinator / Volunteer · Grades 11–12
                </span>
                <h3>Making a Difference, One Bowl at a Time</h3>
                <p>
                  PawpUp is a small student-led initiative started by a group of friends in
                  Bangalore to support stray dogs through regular feeding activities. Its purpose is
                  simple: bringing students together to help street animals, one bowl at a time.
                </p>
                <h4>My contribution</h4>
                <ul>
                  <li>
                    Helped arrange food for stray dogs and checked its suitability and safety.
                  </li>
                  <li>Participated in regular feeding activities.</li>
                  <li>Coordinated with friends to organise feeding runs.</li>
                </ul>
                <div className="reflection">
                  <strong>Learning & reflection</strong>
                  <p>
                    Being part of PawpUp taught me how to organise a small group, manage limited
                    resources and maintain consistency in community service. It helped me move
                    beyond feeling concerned about street animals to taking practical responsibility
                    for their welfare.
                  </p>
                </div>
                <span className="placeholder-note">
                  <PawPrint size={15} aria-hidden="true" /> Organisation link and activity
                  documentation to be added.
                </span>
              </div>
            </article>

            <div
              className="portfolio-section--navy adventure-panel"
              style={{ marginTop: "3.5rem" }}
            >
              <div className="section-heading">
                <span className="eyebrow section-kicker">Beyond my comfort zone</span>
                <h2 id="adventure-title">Finding Perspective at Altitude</h2>
                <p>
                  Independent high-altitude trekking experiences in Nepal and Himachal Pradesh,
                  built on preparation, pacing and determination.
                </p>
              </div>
              <PhotoPlaceholder
                title="The Himalayas"
                caption="Landscape photograph placeholder · Add genuine expedition photographs"
              />
              <div className="mini-gallery">
                <PhotoPlaceholder title="Annapurna Base Camp" caption="Nepal gallery placeholder" />
                <PhotoPlaceholder
                  title="Buran Ghati"
                  caption="Himachal Pradesh gallery placeholder"
                />
                <PhotoPlaceholder title="Trekking route" caption="Route / map placeholder" />
              </div>
              <div className="trek-grid">
                <article className="trek-card">
                  <h3>Annapurna Base Camp Trek</h3>
                  <p>Nepal · Independent high-altitude trek</p>
                  <span className="trek-stat">9 days</span>
                  <span className="trek-stat">4,130 metres</span>
                </article>
                <article className="trek-card">
                  <h3>Buran Ghati Pass Trek</h3>
                  <p>Himachal Pradesh · Independent high-altitude trek</p>
                  <span className="trek-stat">7 days</span>
                  <span className="trek-stat">4,572 metres</span>
                </article>
              </div>
              <p className="adventure-copy">
                <strong>Preparation:</strong> regular cardio, running including 10 km runs, and
                strength training before undertaking these multi-day expeditions. Completing both
                expeditions transformed how I approach difficult situations. Experiencing exhaustion
                at high altitudes taught me the importance of mental endurance, pacing,
                self-reliance and managing my energy. I learned that perseverance matters as much as
                physical fitness when facing unfamiliar challenges.
              </p>
            </div>

            <article className="music-grid reveal" style={{ marginTop: "3.5rem" }}>
              <PhotoPlaceholder
                title="Finding my rhythm"
                caption="Keyboard performance photograph placeholder"
              />
              <div className="music-detail">
                <span className="eyebrow">Creative practice</span>
                <h3>Learning Through Music</h3>
                <p>Trinity College London · Electronic Keyboard · Yamaha keyboard</p>
                <ul>
                  <li>Successfully completed Trinity Grade 2.</li>
                  <li>Preparing for Grade 6; Grade 6 is not yet completed.</li>
                  <li>Practised advanced pieces, chords and difficult musical sections.</li>
                </ul>
                <div className="reflection">
                  <strong>Learning & reflection</strong>
                  <p>
                    Progressing from Grade 2 towards Grade 6 taught me patience and consistency.
                    Working through challenging musical sections showed me that improvement requires
                    regular practice and a willingness to learn from repeated mistakes.
                  </p>
                </div>
                <div className="music-assets">
                  <DocumentPlaceholder
                    title="Trinity Grade 2 certificate"
                    detail="Certificate placeholder"
                  />
                  <DocumentPlaceholder title="Performance video" detail="Video placeholder" />
                  <DocumentPlaceholder
                    title="Grade 6 preparation"
                    detail="Progress update placeholder"
                  />
                  <DocumentPlaceholder title="Keyboard performance" detail="Photo placeholder" />
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          className="portfolio-section portfolio-section--tint"
          id="experiences"
          aria-labelledby="experiences-title"
        >
          <div className="portfolio-container">
            <SectionHeading
              id="experiences-title"
              kicker="An upcoming chapter"
              title="Professional Learning & Experience"
              description="A space reserved for an internship experience once the details are finalised. No organisation or role is assumed."
            />
            <article className="experience-card">
              <div className="experience-card__top">
                <div>
                  <span className="eyebrow">Internship experience</span>
                  <h3>Experience Details Coming Soon</h3>
                  <p>
                    Internship details have not been finalised. Confirmed information can be added
                    here later.
                  </p>
                </div>
                <span className="experience-card__stamp">
                  Future
                  <br />
                  experience
                </span>
              </div>
              <div className="internship-layout">
                <div className="field-grid">
                  <FieldPlaceholder label="Internship title & organisation" />
                  <FieldPlaceholder label="Position & duration" />
                  <FieldPlaceholder label="Responsibilities & skills" />
                  <FieldPlaceholder label="Key learnings & reflection" />
                </div>
                <PhotoPlaceholder
                  title="Certificate preview"
                  caption="Internship certificate placeholder"
                  className="certificate-box"
                />
              </div>
              <div className="document-grid" style={{ marginTop: "1rem" }}>
                <DocumentPlaceholder title="Supporting photographs" detail="Image placeholders" />
                <DocumentPlaceholder title="Certificate" detail="Upload placeholder" />
                <DocumentPlaceholder title="Organisation overview" detail="Details to be added" />
              </div>
            </article>
          </div>
        </section>

        <section className="portfolio-section" id="research" aria-labelledby="research-title">
          <div className="portfolio-container">
            <SectionHeading
              id="research-title"
              kicker="Questions worth exploring"
              title="Research, Ideas & Exploration"
              description="Research is not finalised yet. This section will hold the paper and its supporting details when ready."
            />
            <div className="research-grid">
              <article className="research-paper">
                <div>
                  <BookOpen
                    size={23}
                    strokeWidth={1.4}
                    color="var(--portfolio-gold)"
                    aria-hidden="true"
                  />
                  <h3>Research paper details coming soon</h3>
                  <p className="hero-copy">
                    A considered space for a future research question, abstract, methodology,
                    findings and reflection.
                  </p>
                </div>
                <button className="portfolio-button portfolio-button--muted" type="button" disabled>
                  READ RESEARCH PAPER · COMING SOON
                </button>
              </article>
              <div className="field-grid">
                <FieldPlaceholder label="Research topic & question" />
                <FieldPlaceholder label="Abstract & methodology" />
                <FieldPlaceholder label="Key findings & reflection" />
                <FieldPlaceholder label="Paper PDF & publication details" />
              </div>
            </div>
          </div>
        </section>

        <section
          className="portfolio-section portfolio-section--tint"
          id="impact-projects"
          aria-labelledby="impact-title"
        >
          <div className="portfolio-container">
            <SectionHeading
              id="impact-title"
              kicker="Work in progress"
              title="Building Meaningful Change"
              description="Two separate spaces for future projects. Their details and outcomes will be added only when confirmed."
            />
            <div className="project-grid">
              <article className="project-card">
                <PhotoPlaceholder
                  title="Major Impact Project"
                  caption="Project photograph placeholder"
                />
                <span className="eyebrow" style={{ marginTop: "1rem" }}>
                  Future project
                </span>
                <h3>Major Impact Project</h3>
                <p>
                  A dedicated space for the project overview, problem, objectives, beneficiaries,
                  process, outcomes and personal learning once the project is finalised.
                </p>
                <div className="project-card__fields">
                  <span>Title & problem statement</span>
                  <span>Role & implementation</span>
                  <span>Evidence & measurable outcomes</span>
                  <span>Reflection & project report</span>
                </div>
                <button className="portfolio-button portfolio-button--muted" type="button" disabled>
                  PROJECT DETAILS COMING SOON
                </button>
              </article>
              <article className="project-card">
                <PhotoPlaceholder
                  title="Social Impact Project"
                  caption="Project photograph placeholder"
                />
                <span className="eyebrow" style={{ marginTop: "1rem" }}>
                  Future project
                </span>
                <h3>Creating Impact Through Action</h3>
                <p>
                  A separate space for the social issue, community, activities, contribution,
                  outcomes and learning once details are confirmed.
                </p>
                <div className="project-card__fields">
                  <span>Issue & community served</span>
                  <span>Objectives & activities</span>
                  <span>Contribution & impact</span>
                  <span>Documentation & reflection</span>
                </div>
                <button className="portfolio-button portfolio-button--muted" type="button" disabled>
                  PROJECT DETAILS COMING SOON
                </button>
              </article>
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="blogs" aria-labelledby="blogs-title">
          <div className="portfolio-container">
            <SectionHeading
              id="blogs-title"
              kicker="Notes from an evolving perspective"
              title="Thoughts, Ideas & Perspectives"
              description="A place for future writing—no articles are presented as published until they exist."
            />
            <div className="blog-categories" aria-label="Possible writing topics">
              {[
                "Business & Management",
                "Business Analytics",
                "Economics",
                "Psychology & Human Behaviour",
                "Personal Experiences",
                "Travel & Adventure",
              ].map((category) => (
                <span className="blog-category" key={category}>
                  {category}
                </span>
              ))}
            </div>
            <div className="blog-empty">
              <span>Writing will appear here when the first article is ready.</span>
            </div>
          </div>
        </section>

        <section
          className="portfolio-section portfolio-section--tint"
          id="gallery"
          aria-labelledby="gallery-title"
        >
          <div className="portfolio-container">
            <SectionHeading
              id="gallery-title"
              kicker="Moments along the way"
              title="My Journey in Pictures"
              description="A growing visual record, using genuine photographs and documents when they are available."
            />
            <div className="gallery-grid">
              {[
                "Community service",
                "Himalayan expeditions",
                "Music",
                "Academic achievements",
                "Internship",
                "Research",
                "Major Impact Project",
                "Social Impact Project",
              ].map((item) => (
                <article className="gallery-tile" key={item}>
                  <PhotoPlaceholder title={item} caption="Photo placeholder" />
                  <h3>{item}</h3>
                </article>
              ))}
            </div>
            <p className="academic-note">
              Certificates, reports and photographs will be added when verified materials are
              available.
            </p>
          </div>
        </section>

        <section
          className="portfolio-section portfolio-section--navy"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="portfolio-container">
            <SectionHeading
              id="contact-title"
              kicker="A conversation starts with curiosity"
              title="Let’s Connect"
              description="For academic and professional conversations, public contact details can be added when ready."
            />
            <div className="contact-panel">
              <div>
                <h3 id="contact-name">Lakshya Venkata Adimisetty</h3>
                <p>
                  <MapPin
                    size={14}
                    style={{ display: "inline", verticalAlign: "-2px" }}
                    aria-hidden="true"
                  />{" "}
                  Visakhapatnam, India
                </p>
              </div>
              <div className="contact-actions">
                <button
                  className="portfolio-button portfolio-button--outline"
                  type="button"
                  disabled
                >
                  LINKEDIN · COMING SOON
                </button>
                <button
                  className="portfolio-button portfolio-button--outline"
                  type="button"
                  disabled
                >
                  EMAIL · PLACEHOLDER
                </button>
                <button
                  className="portfolio-button portfolio-button--outline"
                  type="button"
                  disabled
                >
                  RESUME · COMING SOON
                </button>
              </div>
            </div>
            <footer className="portfolio-footer">
              <span>© {new Date().getFullYear()} Lakshya Venkata Adimisetty</span>
              <a href="#home" style={{ color: "inherit", textDecoration: "none" }}>
                Back to top{" "}
                <ArrowRight
                  size={13}
                  style={{ display: "inline", verticalAlign: "-2px" }}
                  aria-hidden="true"
                />
              </a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
