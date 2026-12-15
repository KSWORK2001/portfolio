import type { ReactNode } from "react";
import { NightField } from "@/components/site/NightField";
import { ReviewLensRun } from "@/components/work/ReviewLensRun";
import { EvalMatrix } from "@/components/work/EvalMatrix";
import { GateCollapse } from "@/components/work/GateCollapse";
import {
  AlpacaArt,
  AvenueArt,
  CellarArt,
  EchoArt,
  EchoHQArt,
  OptimizeArt,
  ReviewLensArt,
  TangoArt,
  TokenLessArt
} from "@/components/work/ProjectArt";
import { PullRequest } from "@/components/work/PullRequest";
import { QuotaPanel } from "@/components/work/QuotaPanel";
import { WorkflowMap } from "@/components/work/WorkflowMap";
import { profile } from "@/data/profile-data";
import styles from "./page.module.css";

/** The stack copy leads with the tool, so `**like this**` gets emphasis. */
function emphasize(text: string): ReactNode[] {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : <span key={i}>{part}</span>));
}

const DownloadIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="btn__i">
    <path
      d="M8 1v9m0 0L4.5 6.5M8 10l3.5-3.5M2 13h12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ART = {
  reviewlens: ReviewLensArt,
  echo: EchoArt,
  tokenless: TokenLessArt,
  alpaca: AlpacaArt,
  tango: TangoArt,
  cellar: CellarArt,
  avenue: AvenueArt,
  council: EchoHQArt,
  optimize: OptimizeArt
};

/** Artwork that belongs to a role rather than a project. */
const ROLE_ART = {
  quota: QuotaPanel,
  pr: PullRequest,
  gate: GateCollapse
};

/* What ReviewLens added between 2.0 and 2.7, in the order a reviewer cares. */
const RELEASE = [
  {
    key: "Finds what was left behind",
    text: "Docs, tests, config and callers that still describe what the change removed, plus checks against the linked issue and the repo's own rules."
  },
  {
    key: "Questions you can answer",
    text: "On your own change, answer the questions for the author right on the page, and they go straight to Claude in the chat."
  },
  {
    key: "A band above the chat box",
    text: "A checklist for the branch you are on: run it, review it, see what CI says, or compare it with another branch side by side."
  },
  {
    key: "A demo of what shipped",
    text: "Talking points and a demo path for what a repository shipped lately, written from its merged pull requests and releases."
  }
];

const LOOP = [
  {
    n: "1",
    title: "Retrieve",
    text: "Ground the step in documents it is allowed to see, rather than in whatever it remembers."
  },
  {
    n: "2",
    title: "Reason",
    text: "One decision at a time, with the reason attached, so a bad run can be read afterwards."
  },
  {
    n: "3",
    title: "Validate",
    text: "Every tool call is checked against a schema before it runs. Failing loudly beats passing something malformed downstream."
  },
  {
    n: "4",
    title: "Repair",
    text: "A rejected call goes back to the agent with the reason attached: three times, then a person."
  }
];

export default function HomePage() {
  return (
    <main id="main">
      <span id="top" />
      <NightField />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <h1 className={styles.h1} data-reveal>
              I build AI agents for production.
            </h1>
            <p className={styles.sub} data-reveal>
              Multi-agent systems for The Home Depot, Capital One and AT&amp;T,
              and the evaluation and validation code around them.
            </p>

            <div className={styles.actions} data-reveal>
              <a className="btn btn--solid" href="#contact">
                Email me
              </a>
              <a className="btn btn--ghost" href={profile.resume} download>
                Résumé
                <DownloadIcon />
              </a>
            </div>

            <ul className={styles.meta} data-reveal>
              <li>Atlanta, GA</li>
              <li>{profile.role} at The Home Depot</li>
              <li>MS CS at Georgia Tech</li>
              <li>
                <a className={styles.metaNew} href="#reviewlens">
                  New: ReviewLens 2.7
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.heroArt} data-reveal data-tilt="6">
            <ReviewLensRun />
          </div>
        </div>
      </section>

      {/* ── Now ───────────────────────────────────────────────── */}
      <section className={`wrap ${styles.now}`}>
        <div className={styles.nowRow}>
          {profile.now.map((item) => (
            <article className={styles.nowCell} key={item.key} data-reveal>
              <h3>{item.key}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Latest release ───────────────────────────────────── */}
      <section className="sec" id="reviewlens">
        <div className={`wrap ${styles.release}`}>
          <p className={styles.releaseTag} data-reveal>
            New release · ReviewLens 2.7 · December 2026
          </p>
          <h2 className="sec__h sec__h--wide" data-reveal>
            A code reviewer that reads every file, then waits for you.
          </h2>
          <p className="sec__p" data-reveal>
            ReviewLens is a Claude Code plugin for the pull requests I review,
            and now for the ones I write. It writes a page that explains the
            change, ranks what is wrong with a fix for each, and does nothing
            on GitHub until I confirm.
          </p>

          <div className={`${styles.nowRow} ${styles.releaseRow}`}>
            {RELEASE.map((item) => (
              <article className={styles.nowCell} key={item.key} data-reveal>
                <h3>{item.key}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className={`${styles.actions} ${styles.releaseActions}`} data-reveal>
            <a className="btn btn--solid" href={profile.reviewlensSite} target="_blank" rel="noreferrer">
              See the website
            </a>
            <a className="btn btn--ghost" href="#projects">
              How it is built
            </a>
          </div>
        </div>
      </section>

      {/* ── Work ──────────────────────────────────────────────── */}
      <section className="sec" id="work">
        <div className="wrap">
          <h2 className="sec__h sec__h--wide" data-reveal>
            Every role here ended with something in production.
          </h2>

          <div className={styles.roles}>
            {profile.experiences.map((job) => {
              const RoleArt = ROLE_ART[job.art as keyof typeof ROLE_ART];
              return (
              <article className={styles.role} key={job.company + job.period}>
                <div className={styles.roleMeta} data-reveal>
                  <p className={styles.rolePeriod}>{job.period}</p>
                  <p className={styles.roleCompany}>{job.company}</p>
                  <p className={styles.rolePlace}>
                    {job.place}
                    {job.note ? `, ${job.note}` : ""}
                  </p>
                </div>
                <div className={styles.roleBody} data-reveal>
                  <h3 className={styles.roleTitle}>{job.role}</h3>
                  <p className={styles.roleDetail}>{job.detail}</p>
                  <ul className={styles.roleList}>
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {RoleArt && (
                    <div className={styles.roleArt} data-tilt="5">
                      <RoleArt />
                    </div>
                  )}
                </div>
              </article>
              );
            })}
          </div>

          <div className={styles.earlier} data-reveal>
            <p className={styles.earlierLabel}>Before that</p>
            {profile.earlier.map((job) => (
              <div className={styles.earlierRow} key={job.company + job.period}>
                <span className={styles.earlierPeriod}>{job.period}</span>
                <span className={styles.earlierRole}>
                  <b>{job.role}</b>, {job.company}
                </span>
                <span className={styles.earlierText}>{job.text}</span>
              </div>
            ))}
          </div>

          <div className={styles.edu} data-reveal>
            {profile.education.map((e) => (
              <div className={styles.eduRow} key={e.school}>
                <span className={styles.eduPeriod}>{e.period}</span>
                <span className={styles.eduDegree}>{e.degree}</span>
                <span className={styles.eduSchool}>
                  {e.school}, <i>{e.note}</i>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The loop: the page hands over to the machine ──────── */}
      <section className={styles.dark} id="loop">
        <div className="wrap">
          <div className={styles.darkHead}>
            <h2 className="sec__h sec__h--on-dark" data-reveal>
              How the agents are built.
            </h2>
            <p className="sec__p sec__p--on-dark" data-reveal>
              Everything around the model is deterministic: what it may
              retrieve, what shape its output has to take, how many times it
              can try again, and the point past which it has to stop and ask.
              Most of the work is in that scaffolding, not in the prompt.
            </p>
          </div>

          <ol className={styles.loop}>
            {LOOP.map((s) => (
              <li className={styles.loopStep} key={s.title} data-reveal>
                <span className={styles.loopN}>{s.n}</span>
                <b>{s.title}</b>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>

          <div className={styles.mapGrid}>
            <div data-reveal>
              <h3 className={styles.mapTitle}>
                Chain the failures, not just the happy path.
              </h3>
              <p className={styles.mapCopy}>
                Most agent demos only draw the arrow that works. Production is
                all the other arrows: what happens on a schema failure, on a
                timeout, on the third retry, and who finds out about it.
              </p>
              <WorkflowMap />
            </div>

            <div className={styles.notes}>
              <article className={styles.note} data-reveal>
                <h4>It refuses to guess</h4>
                <p>
                  Tool arguments are typed models, not free text. A call that
                  will not validate never reaches the API, and the agent is told
                  exactly which field was wrong so its next attempt is informed
                  rather than random.
                </p>
              </article>
              <article className={styles.note} data-reveal>
                <h4>It asks before it acts</h4>
                <p>
                  Irreversible actions sit behind a human gate. Tightening what
                  genuinely needed a person took interventions from the mid-400s
                  to under 20. The gate became worth trusting by being asked
                  less often.
                </p>
              </article>
              <article className={`${styles.note} ${styles.noteGate}`} data-reveal>
                <h4>It is graded, not vibe-checked</h4>
                <p>
                  Golden workflow datasets run under pytest with a model as
                  judge on every change, so a prompt edit cannot quietly regress
                  a flow that used to work.
                </p>
              </article>
            </div>
          </div>

          <div className={styles.evalBlock} data-reveal>
            <div className={styles.evalCopy}>
              <h3 className={styles.mapTitle}>Every workflow, every night.</h3>
              <p className={styles.mapCopy}>
                A pass rate on its own is not evidence. It hides the failures
                that matter. These three are the kind a percentage would have
                buried: right steps and the wrong policy, right answer and a
                skipped gate.
              </p>
            </div>
            <EvalMatrix />
          </div>
        </div>
      </section>

      {/* ── Projects ──────────────────────────────────────────── */}
      <section className="sec" id="projects">
        <div className="wrap">
          <h2 className="sec__h sec__h--wide" data-reveal>
            Things I built end to end, and shipped to people who are not me.
          </h2>

          {profile.projects.map((p, i) => {
            const Art = ART[p.art as keyof typeof ART];
            return (
              <article
                className={`${styles.project} ${i % 2 ? styles.projectFlip : ""}`}
                key={p.title}
              >
                <div className={styles.projectCopy} data-reveal>
                  <div className={styles.projectHead}>
                    <h3 className={styles.projectTitle}>{p.title}</h3>
                    <span className={styles.projectYear}>{p.year}</span>
                  </div>
                  <p className={styles.projectStack}>{p.stack}</p>
                  <p className={styles.projectSummary}>{p.summary}</p>
                  <ul className={styles.projectMetrics}>
                    {p.metrics.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  <a
                    className={styles.projectLink}
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.hrefLabel}
                  </a>
                </div>

                <div className={styles.projectArt} data-reveal data-tilt="5">
                  <Art />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Stack ─────────────────────────────────────────────── */}
      <section className="sec sec--alt" id="stack">
        <div className="wrap">
          <h2 className="sec__h sec__h--wide" data-reveal>
            The tools, and what I actually use them for.
          </h2>

          <div className="spec">
            {profile.stack.map((row) => (
              <div className="spec__r" key={row.key} data-reveal>
                <span className="spec__k">{row.key}</span>
                <span className="spec__v">{emphasize(row.text)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section className="sec">
        <div className={`wrap ${styles.faqGrid}`}>
          <div>
            <h2 className="sec__h" data-reveal>
              Asked often enough to answer here.
            </h2>
          </div>

          <div className={styles.faqList} data-reveal>
            {profile.faq.map((item) => (
              <details className={styles.faq} key={item.q}>
                <summary>
                  {item.q}
                  <span className={styles.faqSign} aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────────── */}
      <section className={styles.contact} id="contact">
        <div className={`wrap ${styles.contactInner}`}>
          <div className={styles.portraitWrap} data-reveal data-tilt="7">
            <img
              className={styles.portrait}
              src={profile.headshot}
              alt="Karan Shrivastava"
              width="1080"
              height="1350"
              loading="lazy"
            />
          </div>
          <div className={styles.contactBody}>
            <h2 className={styles.contactH} data-reveal>
              Happily employed.
              <br />
              Still reading email.
            </h2>
            <p className={styles.contactP} data-reveal>
              If you are building something where an agent has to be right
              rather than impressive, I would like to hear about it.
            </p>
            <a
              className="btn btn--solid btn--lg"
              href={`mailto:${profile.email}`}
              data-reveal
            >
              {profile.email}
            </a>
            <ul className={styles.contactMeta} data-reveal>
              <li>{profile.phone}</li>
              <li>Atlanta, GA, open to relocation</li>
              <li>Usually back within a day</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
