"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LogInForm } from "@/components/forms/LogInForm";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLink } from "@/components/ui/SectionLink";
import { logInBroker, useBroker } from "@/lib/broker";

const included = [
  "Pricing and availability",
  "Floorplans and feature sheets",
  "Brochures and marketing materials",
  "Renderings and photography",
  "Broker incentives and promotions",
  "Project updates and announcements",
];

/** Broker log-in page. A broker who is already logged in goes straight to the dashboard. */
export function PortalLogIn() {
  const router = useRouter();
  const loggedIn = useBroker() !== null;

  useEffect(() => {
    if (loggedIn) router.replace("/broker-portal/dashboard");
  }, [loggedIn, router]);

  return (
    <section className="wrap auth" aria-labelledby="auth-h">
      <Reveal className="auth-copy">
        <span className="label">Broker Portal</span>
        <h1 className="serif" id="auth-h">
          One Sign-In for Every Project.
        </h1>
        <p className="lead">
          Captain&apos;s central portal for registered brokers. Sign in once to reach the resources for every
          project Captain represents.
        </p>
        <ul className="inc" aria-label="Included in the portal">
          {included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
      <Reveal>
        <LogInForm
          idPrefix="portal"
          className="form auth-card"
          remember
          heading={<h2 className="serif">Log In</h2>}
          onLogIn={logInBroker}
        >
          <div className="auth-foot">
            <span>
              New to the portal? <SectionLink section="contact">Request broker access</SectionLink>.
            </span>
          </div>
        </LogInForm>
      </Reveal>
    </section>
  );
}
