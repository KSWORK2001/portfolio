"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroRun.module.css";

/**
 * The hero artwork: a ReviewLens review of a pull request, as it lands.
 *
 * A mock, with a made-up repo and made-up findings, but laid out the way
 * the plugin reports a review. It is interactive for the same reason the
 * plugin is built the way it is: nothing goes to GitHub until a person
 * decides. The review reads every file, says what it found, and waits.
 * Whatever you pick is what gets posted, and only because you picked it.
 *
 * This owns its entrance animation rather than borrowing the page's
 * shared feed observer, because replaying has to be able to restart it
 * and a class applied from outside would not survive the reset.
 */

const STEPS = [
  { action: "read", detail: "38 files · 6 commits · every line", state: "pass", label: "ok" },
  { action: "critical", detail: "Refund runs twice on a retry", state: "fail", label: "must fix" },
  { action: "important", detail: "No test for partial refunds", state: "gate", label: "should fix" },
  { action: "minor", detail: "formatCents repeats money.format", state: "run", label: "nice" },
  { action: "verdict", detail: "Ready to merge, with fixes", state: "gate", label: "your call" }
] as const;

type Decision = "pending" | "approved" | "changes";

export function ReviewLensRun() {
  const [decision, setDecision] = useState<Decision>("pending");
  const [live, setLive] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  /* Hold the review back until it is on screen, so it appears to land
     while you are watching rather than having finished without you. */
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduced) {
      setLive(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setLive(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);

    /* If the observer never reports, show the review anyway. */
    const failsafe = window.setTimeout(() => setLive(true), 2600);
    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  const replay = () => {
    setDecision("pending");
    setLive(false);
    /* Two frames: the class has to actually leave the DOM before it goes
       back on, or the animation never restarts. */
    requestAnimationFrame(() => requestAnimationFrame(() => setLive(true)));
  };

  const outcome =
    decision === "approved"
      ? { action: "posted", detail: "Approved as you · 2 line comments", state: "pass", label: "ok" }
      : { action: "posted", detail: "Changes requested · 1 one-click fix", state: "pass", label: "ok" };

  return (
    <div className={styles.stage}>
      <figure className={`win ${styles.run}`}>
        <div className="win__bar">
          <span
            className={`chip ${decision === "pending" ? "chip--run" : decision === "approved" ? "chip--pass" : "chip--gate"}`}
          >
            <span className="dot" />
            {decision === "pending" ? "reviewing" : decision === "approved" ? "approved" : "changes requested"}
          </span>
          <span className="win__title">reviewlens · acme/checkout #214</span>
          <span className="win__end">4 findings</span>
        </div>

        <ol ref={listRef} className={`${styles.steps} ${live ? styles.live : ""}`}>
          {STEPS.map((step) => (
            <li key={step.action} className={styles.step}>
              <span className={`${styles.action} ${styles[step.state]}`}>{step.action}</span>
              <span className={styles.detail}>{step.detail}</span>
              <span className={`${styles.state} ${styles[step.state]}`}>{step.label}</span>
            </li>
          ))}

          {decision !== "pending" && (
            <li className={`${styles.step} ${styles.outcome}`}>
              <span className={`${styles.action} ${styles[outcome.state]}`}>{outcome.action}</span>
              <span className={styles.detail}>{outcome.detail}</span>
              <span className={`${styles.state} ${styles[outcome.state]}`}>{outcome.label}</span>
            </li>
          )}
        </ol>

        <div className={styles.gateBar} aria-live="polite">
          {decision === "pending" ? (
            <>
              <span className={styles.gateAsk}>Post your review?</span>
              <span className={styles.gateBtns}>
                <button
                  type="button"
                  className={`${styles.gateBtn} ${styles.approve}`}
                  onClick={() => setDecision("approved")}
                >
                  Approve
                </button>
                <button type="button" className={styles.gateBtn} onClick={() => setDecision("changes")}>
                  Request changes
                </button>
              </span>
            </>
          ) : (
            <>
              <span className={styles.gateAsk}>
                Posted because you said so. It never posts on its own.
              </span>
              <button type="button" className={styles.replay} onClick={replay}>
                Review it again
              </button>
            </>
          )}
        </div>
      </figure>

      {/* The review is only worth trusting if nothing was skipped. */}
      <figure className={`win ${styles.evalCard}`}>
        <figcaption className={styles.evalCap}>Every file reviewed</figcaption>
        <p className={styles.evalNum}>
          38<span className={styles.evalOf}> / 38</span>
        </p>
        <p className={styles.evalSub}>files read, none skipped</p>
        <span className={styles.evalBar} aria-hidden="true">
          <i style={{ width: "100%" }} />
        </span>
      </figure>
    </div>
  );
}
