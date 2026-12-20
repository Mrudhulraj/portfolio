'use client';

import React from 'react';

import { Box } from '../../components/Box';
import Toast from '../../components/Toast';
import Base from '../../layouts/Base';

export default function Contact() {
  const [toastState, setToastState] = React.useState({
    title: '',
    description: '',
    isSuccess: true
  });
  const [showToast, setShowToast] = React.useState(false);

  const onSendEmail = async (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();

    try {
      const res = await fetch('/api/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      if (!res.ok) {
        throw new Error('Email API not configured');
      }

      setToastState({
        title: 'Email sent :D',
        description: 'Thanks for reaching out — I will reply soon.',
        isSuccess: true
      });
      setShowToast(true);
      e.target.reset();
    } catch {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}

— ${name} (${email})`);
      window.location.href = `mailto:mrudhuln@uci.edu?subject=${subject}&body=${body}`;
      setToastState({
        title: 'Opening email client',
        description: 'Pre-filled a message to mrudhuln@uci.edu.',
        isSuccess: true
      });
      setShowToast(true);
    }
  };

  return (
    <Base
      title="Contact // Mrudhulraj Natarajan"
      tagline="Emails. Emails. Emails."
      primaryColor="cyan"
      secondaryColor="green"
    >
      <Box>
        <p>
          <strong>Always happy to connect</strong> about Systems Engineering, AI
          Infrastructure, research collaborations, or open-source work. Reach me
          directly at <a href="mailto:mrudhuln@uci.edu">mrudhuln@uci.edu</a> or
          send a note below.
        </p>
        <h2>Send me an email</h2>
        <form onSubmit={onSendEmail} className="flex max-w-100 flex-col">
          <div className="mb-2.5 flex flex-col">
            <label
              htmlFor="name"
              className="text-secondary text-xs font-medium uppercase"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your name"
              required
              className="border-secondary text-primary focus:border-cyan rounded-lg border bg-transparent p-2.5 focus:outline-none"
            />
          </div>
          <div className="mb-2.5 flex flex-col">
            <label
              htmlFor="email"
              className="text-secondary text-xs font-medium uppercase"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              className="border-secondary text-primary focus:border-cyan rounded-lg border bg-transparent p-2.5 focus:outline-none"
            />
          </div>
          <div className="mb-2.5 flex flex-col">
            <label
              htmlFor="message"
              className="text-secondary text-xs font-medium uppercase"
            >
              Message
            </label>
            <textarea
              id="message"
              placeholder="How can we collaborate?"
              rows="4"
              required
              className="border-secondary text-primary focus:border-cyan rounded-lg border bg-transparent p-2.5 focus:outline-none"
            />
          </div>
          <div className="mb-2.5 flex flex-col">
            <button
              type="submit"
              className="text-background hover:border-cyan hover:text-cyan focus:border-cyan focus:text-cyan mt-1.25 cursor-pointer rounded-lg border border-white bg-white p-2.5 transition-all duration-200 ease-in-out hover:bg-transparent focus:bg-transparent focus:outline-none"
            >
              Send
            </button>
          </div>
        </form>
        <Toast
          title={toastState.title}
          description={toastState.description}
          isSuccess={toastState.isSuccess}
          showToast={showToast}
          setShowToast={setShowToast}
        />
      </Box>
    </Base>
  );
}
