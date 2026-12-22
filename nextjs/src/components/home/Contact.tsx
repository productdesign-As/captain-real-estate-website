import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { OfficeAddress, PhoneAndEmail } from "@/components/ui/ContactItems";

export function Contact() {
  return (
    <section className="sec" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact">
        <div className="contact-copy">
          <Reveal as="span" className="label">
            Contact Captain
          </Reveal>
          <Reveal as="h2" className="serif" id="contact-h">
            Have a Project in Mind? Let&apos;s Talk.
          </Reveal>
          <Reveal as="p">
            Whether you&apos;re planning a new residential development, exploring a land opportunity or
            looking for an experienced pre-construction sales and marketing partner, we&apos;d welcome the
            opportunity to connect.
          </Reveal>
          <Reveal as="p">
            Tell us about your project and discover how Captain Real Estate Group can help.
          </Reveal>
          <Reveal as="ul" className="contact-list">
            <PhoneAndEmail />
            <li className="ci">
              <OfficeAddress />
            </li>
          </Reveal>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
