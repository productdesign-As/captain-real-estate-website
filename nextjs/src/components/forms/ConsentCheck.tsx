import Link from "next/link";
import { describe } from "./Field";

/**
 * Required consent, in Captain's wording. It joins consent to a reply with consent to future news. CASL generally
 * expects marketing consent to be a separate, optional choice: have this reviewed before launch (docs/forms.md).
 */
export function ConsentCheck({ id, error }: { id: string; error?: string }) {
  return (
    <div className="check" data-invalid={error ? "" : undefined}>
      <input id={id} name="consent" type="checkbox" required {...describe(id, error)} />
      <label htmlFor={id}>
        I agree to the <Link href="/privacy">Privacy Policy</Link> and consent to being contacted about my
        inquiry as well as future Captain Real Estate news and projects knowing I may unsubscribe at any time.
        *
      </label>
      {error && (
        <span className="msg" id={`${id}-msg`}>
          {error}
        </span>
      )}
    </div>
  );
}
