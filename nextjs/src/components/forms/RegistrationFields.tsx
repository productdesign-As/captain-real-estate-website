import { ConsentCheck } from "./ConsentCheck";
import { describe, Field } from "./Field";

/** Fields shared by the project page's registration form and the access pop-up. `prefix` keeps their ids apart. */
export function RegistrationFields({ prefix, errors }: { prefix: string; errors: Record<string, string> }) {
  const whoId = `${prefix}-who`;
  return (
    <>
      <div className="form-row">
        <Field
          id={`${prefix}-first`}
          name="first"
          label="First Name"
          autoComplete="given-name"
          required
          error={errors.first}
        />
        <Field
          id={`${prefix}-last`}
          name="last"
          label="Last Name"
          autoComplete="family-name"
          required
          error={errors.last}
        />
      </div>
      <div className="form-row">
        <Field
          id={`${prefix}-email`}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />
        <Field id={`${prefix}-phone`} name="phone" label="Phone" type="tel" autoComplete="tel" />
      </div>
      <fieldset className="field reg-who" data-invalid={errors.who ? "" : undefined}>
        <legend>Which Best Describes You? *</legend>
        <div className="opt">
          <input
            id={`${whoId}-broker`}
            name="who"
            type="radio"
            value="broker"
            required
            {...describe(whoId, errors.who)}
          />
          <label htmlFor={`${whoId}-broker`}>I am a broker seeking portal access</label>
        </div>
        <div className="opt">
          <input id={`${whoId}-buyer`} name="who" type="radio" value="buyer" />
          <label htmlFor={`${whoId}-buyer`}>I am a buyer looking for project information</label>
        </div>
        {errors.who && (
          <span className="msg" id={`${whoId}-msg`}>
            {errors.who}
          </span>
        )}
      </fieldset>
      <ConsentCheck id={`${prefix}-consent`} error={errors.consent} />
    </>
  );
}
