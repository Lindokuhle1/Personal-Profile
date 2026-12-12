import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { profile } from "../../data/profile";
import { socials } from "../../data/socials";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a subject."),
  message: z.string().trim().min(20, "Message must be at least 20 characters.").max(2000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [formNotice, setFormNotice] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = handleSubmit(() => {
    setFormNotice(
      "Your details passed validation, but this form is not connected to email yet. Your message was not sent.",
    );
    reset();
  });

  return (
    <section className="content-section section-wrap contact-section" id="contact">
      <Reveal>
        <SectionHeading
          number="08"
          label="Contact"
          title="Let’s start a conversation."
          description="For opportunities, collaboration or a thoughtful discussion about data and technology."
        />
      </Reveal>
      <div className="contact-layout">
        <Reveal className="contact-aside">
          <p className="contact-prompt">
            Have a problem to solve or a role that fits? I’d be glad to hear from you.
          </p>
          <div className="contact-methods">
            <div className="contact-method">
              <span className="contact-method-icon"><MapPin size={18} /></span>
              <span><small>Location</small><strong>{profile.location}</strong></span>
            </div>
            <div className="contact-method">
              <span className="contact-method-icon"><Mail size={18} /></span>
              <span>
                <small>Email</small>
                {profile.email ? (
                  <a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={14} /></a>
                ) : (
                  <strong className="muted-note">Email address to be added</strong>
                )}
              </span>
            </div>
            {socials.filter((social) => social.url).map((social) => (
              <a className="contact-method" key={social.label} href={social.url} target="_blank" rel="noreferrer">
                <span className="contact-method-icon"><ArrowUpRight size={18} /></span>
                <span><small>Professional profile</small><strong>{social.label}</strong></span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal className="contact-form-wrap" delay={0.1}>
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="form-row">
              <label>
                Name
                <input autoComplete="name" {...register("name")} aria-invalid={Boolean(errors.name)} />
                {errors.name && <span className="field-error">{errors.name.message}</span>}
              </label>
              <label>
                Email
                <input type="email" autoComplete="email" {...register("email")} aria-invalid={Boolean(errors.email)} />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </label>
            </div>
            <label>
              Subject
              <input {...register("subject")} aria-invalid={Boolean(errors.subject)} />
              {errors.subject && <span className="field-error">{errors.subject.message}</span>}
            </label>
            <label>
              Message
              <textarea rows={5} {...register("message")} aria-invalid={Boolean(errors.message)} />
              {errors.message && <span className="field-error">{errors.message.message}</span>}
            </label>
            <div className="form-actions">
              <button className="button button-primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Checking…" : "Validate message"} <Send size={16} />
              </button>
              <p>This form is not connected yet. It will not send or store your message.</p>
            </div>
            {formNotice && <p className="form-notice" role="status">{formNotice}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
