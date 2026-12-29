import React, { useState } from 'react';
import Footer from '../components/Footer';
import { useDocTitle } from '../components/CustomHook';
import { ArrowIcon, SplitText } from '../components/ui';
import Contours from '../components/ui/Contours';
import { spotlightHandlers, useMagnetic } from '../hooks/motion';

const Field = ({ id, label, as = 'input', className = '', ...props }) => {
  const Tag = as;
  return (
    <div className={`field group relative ${className}`}>
      <Tag id={id} name={id} placeholder=" " className="field__input peer" {...props} />
      <label htmlFor={id} className="field__label">
        {label}
        {props.required && <span className="text-signal"> *</span>}
      </label>
      <span className="field__bar" aria-hidden="true" />
    </div>
  );
};

const Contact = () => {
  useDocTitle('Keelbit | Send us a message');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const btn = useMagnetic(0.2);

  // Opens the visitor's e-mail client with the message pre-filled.
  const sendEmail = e => {
    e.preventDefault();
    const subject = encodeURIComponent('New Message from Website');

    let bodyContent = '';
    if (firstName) bodyContent += `First Name: ${firstName}\n`;
    if (lastName) bodyContent += `Last Name: ${lastName}\n`;
    if (email) bodyContent += `Email: ${email}\n`;
    if (phone) bodyContent += `Phone: ${phone}\n`;
    bodyContent += `\nMessage:\n${message}`;
    const body = encodeURIComponent(bodyContent);

    window.location.href = `mailto:info@keelbit.com?subject=${subject}&body=${body}&reply-to=${email}`;
  };

  return (
    <>
      <main id="main">
        <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_20%_0%,#0e1a44_0%,#05070d_65%)]" />
            <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_30%_30%,#000,transparent)]" />
            <Contours rings={12} color="#86A2FF" animated className="absolute -left-48 top-10 h-[720px] w-[720px] opacity-25" />
          </div>

          <div className="shell grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow" data-reveal>Contact</p>
              <h1 id="contact-title" className="display mt-6 text-[clamp(2.8rem,6.5vw,5.75rem)] text-white">
                <SplitText text="Send us a *message.*" step={80} />
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted" data-reveal style={{ '--d': 300 }}>
                Let’s connect and build something exceptional together.
              </p>

              <dl className="mt-12 space-y-4">
                {[
                  {
                    k: 'Office address',
                    v: <>Keelbit Software s. r. o.<br />Jablonec 36, 900 86 Jablonec</>,
                    icon: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
                  },
                  {
                    k: 'Send an e-mail',
                    v: <a href="mailto:info@keelbit.com" className="underline decoration-white/20 underline-offset-4 hover:decoration-signal">info@keelbit.com</a>,
                    icon: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
                  },
                ].map((row, i) => (
                  <div key={row.k} className="spot flex items-start gap-4 !rounded-2xl p-5" data-reveal style={{ '--d': 400 + i * 100 }} {...spotlightHandlers()}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-signal">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                        {row.icon}
                      </svg>
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{row.k}</dt>
                      <dd className="mt-1 text-lg text-white">{row.v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7" data-reveal="scale" style={{ '--d': 200 }}>
              <form onSubmit={sendEmail} className="spot p-6 sm:p-10" {...spotlightHandlers()}>
                <div className="grid gap-x-8 gap-y-2 md:grid-cols-2">
                  <Field id="first_name" label="First name" autoComplete="given-name" value={firstName} onChange={e => setFirstName(e.target.value)} />
                  <Field id="last_name" label="Last name" autoComplete="family-name" value={lastName} onChange={e => setLastName(e.target.value)} />
                  <Field id="email" type="email" label="E-mail" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
                  <Field id="phone_number" type="tel" label="Phone" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} />
                  <Field id="message" as="textarea" rows={5} label="Message" required className="md:col-span-2" value={message} onChange={e => setMessage(e.target.value)} />
                </div>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-sm text-muted">Submitting opens your e-mail app with the message ready to send to info@keelbit.com.</p>
                  <button ref={btn} type="submit" id="submitBtn" className="btn btn-primary">
                    <span>Send message</span>
                    <ArrowIcon />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
