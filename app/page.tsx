import { Nav } from "@/components/Nav";
import { Room } from "@/components/Room";
import {
  certifications,
  experience,
  person,
  pipeline,
  skills,
} from "@/content/site";

import portrait from "@/assets/portrait.webp";
import heroS from "@/assets/rooms/studio-700.webp";
import heroL from "@/assets/rooms/studio-1400.webp";
import waystarS from "@/assets/rooms/waystar-700.webp";
import waystarL from "@/assets/rooms/waystar-1400.webp";
import raindropS from "@/assets/rooms/raindrop-700.webp";
import raindropL from "@/assets/rooms/raindrop-1400.webp";
import deashS from "@/assets/rooms/deash-700.webp";
import deashL from "@/assets/rooms/deash-1400.webp";
import quantedS from "@/assets/rooms/quanted-700.webp";
import quantedL from "@/assets/rooms/quanted-1400.webp";
import robotS from "@/assets/rooms/robot-500.webp";
import robotL from "@/assets/rooms/robot-1000.webp";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Built with">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />

      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-inner wrap">
            <div className="hero-copy">
              <h1 id="hero-title">
                Hi, I’m Swarnim.
              </h1>
              <p className="lede">
                I’m a frontend developer and integration engineer. I’ve built
                client websites, sign-in and payment flows, and API
                integrations, taking work from design to launch.
              </p>
              <div className="actions">
                <a href="#work" className="btn btn-solid">
                  See my work
                </a>
                <a href={`mailto:${person.email}`} className="btn btn-line">
                  Email me
                </a>
              </div>
            </div>
            <Room
              small={heroS}
              large={heroL}
              priority
              sizes="(min-width: 1800px) 800px, (min-width: 1000px) 640px, (min-width: 600px) 560px, 92vw"
              className="hero-room"
              alt="A small 3D studio with a desk, a monitor full of code, a bookshelf and a friendly robot."
            />
          </div>
        </section>

        <section id="work" className="section wrap" aria-labelledby="work-title">
          <h2 id="work-title">Work</h2>

          <div className="work">
            <article className="panel panel-wide panel-steps coral">
              <Room
                small={waystarS}
                large={waystarL}
                sizes="(min-width: 1800px) 780px, (min-width: 1000px) 620px, (min-width: 600px) 520px, 88vw"
                className="room"
                alt="Documents travel from a machine labelled Aztute into one labelled Mirth, and leave as boxes marked 837 and 270 for a machine labelled Waystar. A green pipe carries replies back."
              />
              <div className="panel-copy">
                <h3>Aztute × Waystar</h3>
                <p className="panel-lead">
                  Aztute is a healthcare platform. Waystar is a clearinghouse
                  that handles US healthcare claims. I built the layer that lets
                  the two talk to each other.
                </p>
                <Tags items={["Mirth Connect", "EDI / HL7", "REST APIs", "SFTP"]} />
                <p className="note">
                  This is confidential client work, so there is no public link.
                </p>
              </div>
              <ol className="steps">
                {pipeline.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ol>
            </article>

            <article className="panel blue">
              <Room
                small={raindropS}
                large={raindropL}
                sizes="(min-width: 1800px) 640px, (min-width: 600px) 520px, 88vw"
                className="room"
                alt="A large phone showing a Raindrop log in screen, beside a padlock, a key and a card reader that says Paid."
              />
              <div className="panel-copy">
                <h3>Raindrop</h3>
                <p>
                  I was a frontend developer on this client product. I built
                  login, signup and sessions with Auth0, added payments with
                  Stripe, and kept the interface responsive through several
                  rounds of client feedback.
                </p>
                <Tags items={["JavaScript", "HTML", "CSS", "Auth0", "Stripe"]} />
              </div>
            </article>

            <article className="panel mint">
              <Room
                small={deashS}
                large={deashL}
                sizes="(min-width: 1800px) 640px, (min-width: 600px) 520px, 88vw"
                className="room"
                alt="A clinic room with an examination bed, a reception counter and a Deash Medical web page on the wall."
              />
              <div className="panel-copy">
                <h3>Deash Medical</h3>
                <p>
                  My first complete client website, built from scratch in
                  WordPress. I handled the server setup, theme, page layouts,
                  content structure and plugins.
                </p>
                <Tags items={["WordPress", "HTML", "CSS"]} />
                <a
                  href="https://deashmedical.com"
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit deashmedical.com
                </a>
              </div>
            </article>

            <article className="panel panel-wide flip amber">
              <Room
                small={quantedS}
                large={quantedL}
                sizes="(min-width: 1800px) 780px, (min-width: 1000px) 620px, (min-width: 600px) 520px, 88vw"
                className="room"
                alt="A crane lowers the last block into a giant web page titled Quanted, with the same page shown on a laptop, tablet and phone."
              />
              <div className="panel-copy">
                <h3>Quanted</h3>
                <p className="panel-lead">
                  Frontend work on the Quanted website. I built interface
                  sections, structured the pages, and worked on how the layout
                  adapts from phones to desktops.
                </p>
                <Tags items={["JavaScript", "HTML", "CSS", "Responsive design"]} />
              </div>
            </article>

            <article className="panel panel-strip lilac">
              <div className="panel-copy">
                <h3>AI-assisted prototypes</h3>
                <p>
                  A handful of internal and exploratory web projects. I used
                  Claude, ChatGPT and Cursor to draft interfaces and scaffold
                  code, so ideas could be tried quickly.
                </p>
                <Tags items={["Claude", "ChatGPT", "Cursor", "JavaScript"]} />
              </div>
              <Room
                small={robotS}
                large={robotL}
                sizes="(min-width: 1000px) 420px, 360px"
                className="room"
                alt="A small white robot surrounded by miniature web pages."
              />
            </article>
          </div>
        </section>

        <section
          id="experience"
          className="section wrap"
          aria-labelledby="experience-title"
        >
          <h2 id="experience-title">Experience</h2>
          <div className="jobs">
            {experience.map((job) => (
              <article key={job.role} className="job">
                <p className="job-when">{job.period}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="job-where">{job.focus}</p>
                  <ul>
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section wrap" aria-label="About and skills">
          <div className="about">
            <div className="about-me">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portrait.src}
                width={portrait.width}
                height={portrait.height}
                alt="Portrait of Swarnim Kanwal"
                loading="lazy"
                decoding="async"
                className="portrait"
              />
              <h2>About me</h2>
              <p>
                I started out building client websites and grew into owning a
                full healthcare integration. I like both sides of the job: the
                page people use, and the data flow behind it.
              </p>
              <h3>Education</h3>
              <p>
                B.Tech, Computer Science Engineering
                <br />
                Maharshi Dayanand University, Rohtak
                <br />
                2021 – 2025
              </p>
              <h3>Certifications</h3>
              <ul className="plain">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="about-skills">
              <h2>Skills</h2>
              <dl>
                {skills.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Have a project or a role in mind?</h2>
          <a href={`mailto:${person.email}`} className="contact-email">
            {person.email}
          </a>
          <ul className="contact-links">
            <li>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={person.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
