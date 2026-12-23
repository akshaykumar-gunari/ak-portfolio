import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import { BridgeDiagram, PointCloud } from "@/components/Diagrams";
import GitHubActivity from "@/components/GitHubActivity";
import Header from "@/components/Header";
import Switch from "@/components/Switch";
import {
  ABD_PDF,
  PROGRESSIVE_URL,
  awards,
  education,
  fields,
  jobs,
  papers,
  skills,
  timeline,
  writing,
} from "@/data/content";
import { BASE, EMAIL, FIELD_NAMES, LINKS, type Field } from "@/data/site";

const RESUME = `${BASE}/resume.pdf`;

function Tag({ field, children }: { field: Field; children?: React.ReactNode }) {
  return (
    <span className="tag">
      <i style={{ background: `var(--${field})` }} />
      {children ?? FIELD_NAMES[field]}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="wrap intro">
            <div className="lead">
              <h1>Akshaykumar Gunari</h1>
              <p className="pitch">
                I write Linux kernel drivers for data center switches at HPE Juniper Networks.
              </p>
              <p className="actions">
                <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
                <a className="btn ghost" href={RESUME}>Resume (PDF)</a>
              </p>
              <p className="social">
                <a href={LINKS.github}>GitHub</a>
                <a href={LINKS.linkedin}>LinkedIn</a>
                <a href={LINKS.scholar}>Google Scholar</a>
                <a href={LINKS.x}>X</a>
              </p>
            </div>
            <Image
              className="portrait"
              src={`${BASE}/images/akshaykumar.webp`}
              alt="Akshaykumar Gunari, smiling, in a navy blazer outside an office building"
              width={800}
              height={960}
              priority
            />
          </div>
          <div className="wrap rack">
            <Switch />
          </div>
        </section>

        <section className="fields wrap" aria-label="What I work on">
          {fields.map((f) => (
            <div key={f.field}>
              <h2>
                <i style={{ background: `var(--${f.field})` }} />
                {FIELD_NAMES[f.field]}
              </h2>
              <p>{f.text}</p>
            </div>
          ))}
        </section>

        <section id="work" className="band">
          <div className="wrap">
            <h2>Work</h2>
            {jobs.map((job) => (
              <article className="job" key={job.company}>
                <header>
                  <h3>{job.company}</h3>
                  <p>{job.place}</p>
                  <p>{job.span}</p>
                </header>
                <div>
                  {job.roles.map((role) => (
                    <div className="role" key={role.title}>
                      <h4>{role.title}</h4>
                      <p className="dim">{role.dates}</p>
                      <ul>
                        {role.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
            <div className="awards">
              {awards.map((a) => (
                <div key={a.date}>
                  <h3>{a.title}</h3>
                  <p className="dim">{a.date}</p>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="band night">
          <div className="wrap">
            <h2>Projects</h2>
            <article className="feature">
              <div>
                <Tag field="kernel" />
                <h3>NTB and DMA drivers</h3>
                <p>
                  A Non-Transparent Bridge lets two servers reach into each other&apos;s memory over
                  PCIe. I developed Linux drivers for the bridge and for the DMA engines that move
                  data across it, so the CPU doesn&apos;t have to.
                </p>
                <p>
                  I also built kernel modules that measure NTB transfers over DMA across multi-node
                  systems.
                </p>
                <p className="dim">AMD, January 2023 to March 2024</p>
              </div>
              <BridgeDiagram />
            </article>
            <div className="pair">
              <article>
                <div className="figure"><PointCloud /></div>
                <Tag field="vision" />
                <h3>ABD-Net</h3>
                <p>
                  A deep learning model that uses attention to break a 3D point cloud into basic
                  geometric shapes. Published at an ICCV 2021 workshop, with a related patent
                  filing.
                </p>
                <p className="dim">CEVI, March to June 2021</p>
                <p><a href={ABD_PDF}>Read the paper</a></p>
              </article>
              <article>
                <div className="figure paper">
                  <Image
                    src={`${BASE}/images/progressive-clustering.webp`}
                    alt="Pipeline from the paper: incremental data, latent space representation, then progressive clustering and a classifier"
                    width={1400}
                    height={634}
                  />
                </div>
                <Tag field="vision" />
                <h3>Progressive Clustering</h3>
                <p>
                  An unsupervised framework for datasets that keep growing. It clusters new data as
                  it arrives, even when the mix of classes changes.
                </p>
                <p className="dim">CEVI, January to July 2021</p>
                <p><a href={PROGRESSIVE_URL}>See the project page</a></p>
              </article>
              <article>
                <Tag field="firmware" />
                <h3>Zephyr RTOS on Cortex-M4</h3>
                <p>
                  Ported and enabled Zephyr on an ARM Cortex-M4 co-processor, including its device
                  tree and memory configuration.
                </p>
                <p className="dim">AMD, March to December 2022</p>
              </article>
              <article>
                <Tag field="firmware" />
                <h3>Presence detection sensors</h3>
                <p>
                  Enabled human presence sensors on Cortex-M4 platforms, with firmware that
                  integrates each sensor over I2C and passes its data to the operating system.
                </p>
                <p className="dim">AMD, July 2021 to December 2022</p>
              </article>
            </div>
          </div>
        </section>

        <section id="research" className="band">
          <div className="wrap">
            <h2>Research</h2>
            <p className="under">
              Work with Dr. Uma Mudenagudi&apos;s group at the Centre of Excellence in Visual
              Intelligence, KLE Tech. All of it is on{" "}
              <a href={LINKS.scholar}>Google Scholar</a>.
            </p>
            <ul className="papers">
              {papers.map((p) => (
                <li key={p.doi}>
                  <b className="year">{p.year}</b>
                  <div>
                    <h3>{p.title}</h3>
                    <p>
                      {p.authors.map((a, i) => (
                        <span key={a}>
                          {i > 0 && ", "}
                          {a === "Akshaykumar Gunari" ? <strong>{a}</strong> : a}
                        </span>
                      ))}
                    </p>
                    <p className="dim">{p.venue}</p>
                  </div>
                  <p className="links">
                    <a href={`https://doi.org/${p.doi}`}>Publisher</a>
                    {p.extra && <a href={p.extra.href}>{p.extra.label}</a>}
                  </p>
                </li>
              ))}
              <li>
                <b className="year">2022</b>
                <div>
                  <h3>System for Attention-Based Decomposition of 3D Point Clouds</h3>
                  <p>
                    Siddharth Katageri, <strong>Akshaykumar Gunari</strong>, Shashidhar V. Kudari and
                    others
                  </p>
                  <p className="dim">Patent filing</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section id="skills" className="band tint">
          <div className="wrap split">
            <div>
              <h2>Skills</h2>
              <dl>
                {skills.map(([group, list]) => (
                  <div key={group}>
                    <dt>{group}</dt>
                    <dd>{list.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2>Education</h2>
              {education.map((e) => (
                <div className="school" key={e.school}>
                  <h3>{e.degree}</h3>
                  <p>{e.school}</p>
                  <p className="dim">{e.dates}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="writing" className="band">
          <div className="wrap">
            <h2>Writing and side projects</h2>
            <div className="write">
              <a className="post" href="https://akshaykumar-gunari.github.io/explore-with-ak/linux/kernel/dma/">
                <span>From my blog, Explore with AK</span>
                <strong>Direct Memory Access, explained</strong>
                <span>
                  What a DMA controller is made of, how a transfer works step by step, and where it
                  gets difficult.
                </span>
              </a>
              <ul>
                {writing.map((w) => (
                  <li key={w.title}>
                    <h3><a href={w.href}>{w.title}</a></h3>
                    <p>{w.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <h3 className="gh">On GitHub over the past year</h3>
            <GitHubActivity />
          </div>
        </section>

        <section id="timeline" className="band tint">
          <div className="wrap">
            <h2>Timeline</h2>
            <p className="key">
              {(Object.keys(FIELD_NAMES) as Field[]).map((f) => (
                <Tag key={f} field={f} />
              ))}
            </p>
            <div className="years">
              {timeline.map((y) => (
                <section key={y.year}>
                  <h3>{y.year}</h3>
                  <ul>
                    {y.items.map((m) => (
                      <li key={m.what}>
                        <i style={{ background: m.field ? `var(--${m.field})` : "var(--dim)" }} />
                        <span className="dim">{m.when}</span>
                        <span>{m.what}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Working on kernels, switches or vision? Say hello.</h2>
            <p className="mail"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <p className="actions">
              <CopyEmail />
              <a className="btn ghost" href="tel:+917411680079">+91 74116 80079</a>
            </p>
            <footer>
              <span>Akshaykumar Gunari, Bangalore, India</span>
              <span className="social">
                <a href={LINKS.github}>GitHub</a>
                <a href={LINKS.linkedin}>LinkedIn</a>
                <a href={LINKS.x}>X</a>
                <a href={RESUME}>Resume</a>
              </span>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
