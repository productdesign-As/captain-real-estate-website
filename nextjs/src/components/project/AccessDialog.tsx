"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent } from "react";
import { FormSummary } from "@/components/forms/FormMessages";
import { LogInForm } from "@/components/forms/LogInForm";
import { RegistrationFields } from "@/components/forms/RegistrationFields";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { useFormCheck } from "@/hooks/useFormCheck";
import { logInBroker } from "@/lib/broker";
import { registerForProject, toProjectRegistration } from "@/lib/services";
import { registrationRules } from "@/lib/validation";
import type { Project } from "@/types";

export type AccessTab = "register" | "log-in";

interface AccessDialogProps {
  project: Project;
  initialTab: AccessTab;
  onUnlock: () => void;
  onClose: () => void;
}

/**
 * Pop-up that opens the project documents: register for the project, or log in to the Broker Portal.
 * Past projects only offer Log In, because their registration is closed.
 */
export function AccessDialog({ project, initialTab, onUnlock, onClose }: AccessDialogProps) {
  const past = project.status === "past";
  const [tab, setTab] = useState<AccessTab>(past ? "log-in" : initialTab);
  const dialog = useRef<HTMLDialogElement>(null);
  const say = useToast();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement;
    if (!element.open) element.showModal();
    focusFirstField(element);
    return () => {
      // Return to the button that opened the pop-up; once the documents are open it is gone, so go to the first file.
      requestAnimationFrame(() => {
        const target = opener?.isConnected ? opener : document.querySelector("#docs .doc");
        if (target instanceof HTMLElement) target.focus();
      });
    };
  }, []);

  function changeTab(next: AccessTab, focus: "tab" | "field" | "none" = "none") {
    setTab(next);
    requestAnimationFrame(() => {
      if (focus === "tab") document.getElementById(`access-tab-${next}`)?.focus();
      if (focus === "field" && dialog.current) focusFirstField(dialog.current);
    });
  }

  function onTabKey(event: KeyboardEvent) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key) || past) return;
    event.preventDefault();
    changeTab(tab === "register" ? "log-in" : "register", "tab");
  }

  function onBackdrop(event: MouseEvent) {
    if (event.target === dialog.current) dialog.current?.close();
  }

  function registered() {
    onUnlock();
    dialog.current?.close();
    say(
      `Thank you. The documents for ${project.name} are open. This prototype is not connected, so your registration was not sent.`,
      4200,
    );
  }

  function loggedIn(email?: string) {
    logInBroker(email);
    dialog.current?.close();
    say("Logged in to the Broker Portal (sample). The documents are open on every project page.", 4200);
  }

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-labelledby="access-title"
      aria-describedby="access-intro"
      onClose={onClose}
      onClick={onBackdrop}
    >
      <div className="modal-head">
        <h2 className="serif" id="access-title">
          Access Project Documents
        </h2>
        <button className="modal-x" type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
      </div>
      <p className="modal-sub" id="access-intro">
        {past
          ? `Log in to the Broker Portal to download the files for ${project.name}.`
          : `Register for ${project.name} or log in to the Broker Portal to download the files.`}
      </p>
      <div className="tabs" role="tablist" aria-label="Register or log in" onKeyDown={onTabKey}>
        {!past && <Tab id="register" label="Register" current={tab} onSelect={changeTab} />}
        <Tab id="log-in" label="Log In" current={tab} onSelect={changeTab} />
      </div>
      {!past && (
        <div
          role="tabpanel"
          id="access-panel-register"
          aria-labelledby="access-tab-register"
          hidden={tab !== "register"}
        >
          <RegisterPanel project={project} onDone={registered} />
        </div>
      )}
      <div
        role="tabpanel"
        id="access-panel-log-in"
        aria-labelledby="access-tab-log-in"
        hidden={tab !== "log-in"}
      >
        <LogInForm idPrefix="access" className="modal-form" onLogIn={loggedIn}>
          {!past && (
            <div className="auth-foot">
              <span>
                New to the portal?{" "}
                <button className="link-btn" type="button" onClick={() => changeTab("register", "field")}>
                  Register for this project
                </button>{" "}
                and choose the broker option.
              </span>
            </div>
          )}
        </LogInForm>
      </div>
    </dialog>
  );
}

function focusFirstField(dialog: HTMLElement) {
  dialog.querySelector<HTMLElement>('[role="tabpanel"]:not([hidden]) input')?.focus();
}

interface TabProps {
  id: AccessTab;
  label: string;
  current: AccessTab;
  onSelect: (tab: AccessTab) => void;
}

function Tab({ id, label, current, onSelect }: TabProps) {
  return (
    <button
      className="tab"
      type="button"
      role="tab"
      id={`access-tab-${id}`}
      aria-controls={`access-panel-${id}`}
      aria-selected={current === id}
      tabIndex={current === id ? 0 : -1}
      onClick={() => onSelect(id)}
    >
      {label}
    </button>
  );
}

function RegisterPanel({ project, onDone }: { project: Project; onDone: () => void }) {
  const { errors, summary, setSummary, check, clearFixed } = useFormCheck(registrationRules);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = check(event.currentTarget);
    if (!data) return;
    const result = await registerForProject(toProjectRegistration(project.slug, data), project.name);
    if (result.ok) onDone();
    else setSummary(result.message);
  }

  return (
    <form className="modal-form" noValidate onSubmit={submit} onInput={clearFixed}>
      <FormSummary>{summary}</FormSummary>
      <RegistrationFields prefix="access" errors={errors} />
      <button className="btn btn--primary" type="submit">
        Register and Open Documents
      </button>
    </form>
  );
}
