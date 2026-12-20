'use client';

import { format, intervalToDuration, parseISO } from 'date-fns';
import Image from 'next/image';
import React from 'react';

import { AnimatedIcon } from '../../components/AnimatedIcon';
import { ButtonPrimary } from '../../components/ButtonPrimary';
import Toast from '../../components/Toast';
import ToolsGrid from '../../components/ToolsGrid';
import items from '../../data/about';
import copyBioIcon from '../../public/static/icons/copy-bio.json';
import downloadIcon from '../../public/static/icons/download.json';

const SKILLS = [
  {
    label: 'Languages',
    value: 'C/C++, Golang (Gin), Python (Django/FastAPI), Java, Scala, React/TypeScript, CUDA, SQL'
  },
  {
    label: 'Systems & Backend',
    value: 'Distributed Systems, gRPC, WebRTC, MQTT, REST APIs, Kafka, RabbitMQ, Concurrency Control, Pprof'
  },
  {
    label: 'Tools & Platforms',
    value: 'AWS, Azure, M365 Graph, Datadog, Prometheus, Snowflake, Terraform, Ansible, Kubernetes, CI/CD, Git'
  },
  {
    label: 'Applied ML & AI Infra',
    value: 'PyTorch, Triton, Ray Serve, TensorFlow Lite, MCP Servers, RAG, ONNX, Claude, NLP, Generative AI'
  }
];

export default function AboutClient({ description }) {
  const [toastTitle, setToastTitle] = React.useState('');
  const [toastDescription, setToastDescription] = React.useState('');
  const [showToast, setShowToast] = React.useState(false);
  const copyBioRef = React.useRef();
  const downloadRef = React.useRef();

  const getDuration = (startDate, endDate) => {
    const durationObj = intervalToDuration({
      start: parseISO(startDate),
      end: endDate ? parseISO(endDate) : new Date()
    });

    let durationStr = '';
    if (durationObj.years > 1) {
      durationStr = `${durationObj.years} yrs `;
    } else if (durationObj.years === 1) {
      durationStr = `${durationObj.years} yr `;
    }
    const months = durationObj.months ?? 0;
    if (months > 0) {
      durationStr += `${months} mos`;
    }
    return durationStr.trim() || '2 mos';
  };

  const downloadHeadshot = () => {
    setToastTitle('Downloading...');
    setToastDescription('Headshot download started.');
    setShowToast(true);
  };

  const copyBio = (e) => {
    e.preventDefault();
    navigator.clipboard?.writeText(description);
    setToastTitle('Copied :D');
    setToastDescription('You can now paste it anywhere.');
    setShowToast(true);
  };

  return (
    <>
      <div className="flex flex-col justify-between md:flex-row">
        <div className="mt-0 w-auto md:w-84">
          <Image
            alt="Mrudhulraj Natarajan"
            src="/static/images/avatar.jpg"
            width={336}
            height={336}
            className="rounded-lg object-cover"
            priority
          />
        </div>
        <div className="mt-0 w-auto md:w-[48%]">
          <p className="mt-4 md:my-3.75 md:-mt-1.5">
            <strong>Hey, I&apos;m Mrudhulraj Natarajan.</strong> I&apos;m a{' '}
            <strong>Systems &amp; AI Engineer</strong> who enjoys building down to
            the metal—from storage engines and distributed orchestration to GPU
            kernels and low-latency LLM serving.
          </p>

          <p className="md:my-3.75">
            I&apos;m pursuing a <strong>Master of Computer Science</strong> at{' '}
            <strong>UC Irvine</strong> (Sep 2025 – Dec 2026). Previously, I was a{' '}
            <strong>Software Engineer 2 at Cohesity</strong>, an{' '}
            <strong>Open-Source Contributor at Apache Texera</strong>, and a{' '}
            <strong>Research Intern at Ericsson</strong>. I completed my B.Tech in CS
            at <strong>PES University</strong>.
          </p>

          <p className="md:my-3.75">
            Right now, I&apos;m actively building <strong>CPUInfer</strong> (local
            ARM C++20 LLM inference) and an <strong>AI Coding Agent</strong> with
            MCP and subagent orchestration.
          </p>
        </div>
      </div>

      <h2>Bio</h2>
      <p>
        This is made for recruiters, colleagues, and referrers to copy-and-paste.
      </p>
      <blockquote>
        <p>{description}</p>
      </blockquote>
      <div className="flex flex-wrap items-center">
        <ButtonPrimary
          as="button"
          className="inline-flex items-center justify-center"
          onClick={copyBio}
          onMouseEnter={() => copyBioRef.current?.play()}
          onMouseLeave={() => copyBioRef.current?.stop()}
        >
          <AnimatedIcon
            lottieRef={copyBioRef}
            animationData={copyBioIcon}
            loop={false}
            autoplay={false}
            className="mr-2"
          />
          Copy Bio
        </ButtonPrimary>
        <span className="mt-0 mr-5 mb-0 ml-2.5">•</span>
        <ButtonPrimary
          as="a"
          download="Mrudhulraj_Natarajan.jpg"
          role="button"
          href="/static/images/avatar.jpg"
          className="inline-flex items-center justify-center"
          onClick={downloadHeadshot}
          onMouseEnter={() => downloadRef.current?.play()}
          onMouseLeave={() => downloadRef.current?.stop()}
        >
          <AnimatedIcon
            lottieRef={downloadRef}
            animationData={downloadIcon}
            loop={false}
            autoplay={false}
            className="mr-2"
          />
          Download Headshot
        </ButtonPrimary>
      </div>

      <h2>Tools &amp; Tech Stack</h2>
      <p className="text-sm opacity-80">
        Core languages, infrastructure tooling, and ML frameworks I use across
        systems and AI engineering.
      </p>
      <ToolsGrid />

      <h2>Career</h2>
      {items.map((item) => (
        <div className="mb-10" key={`${item.companyUrl}-${item.startDate}`}>
          <h3>{item.jobTitle}</h3>
          <p className="m-0">
            <a href={item.companyUrl} target="_blank" rel="noopener noreferrer">
              {item.company}
            </a>
            <span> • {item.location}</span>
          </p>
          <p className="m-0">
            <span>{format(parseISO(item.startDate), 'LLL yyyy')}</span>
            <span> – </span>
            <span>
              {item.endDate
                ? format(parseISO(item.endDate), 'LLL yyyy')
                : 'Present'}
            </span>
            <span> • </span>
            <span>{getDuration(item.startDate, item.endDate)}</span>
          </p>
        </div>
      ))}

      <h2>Education</h2>
      <div className="mb-6">
        <h3>University of California, Irvine</h3>
        <p className="m-0">Master of Computer Science • Sep 2025 – Dec 2026</p>
        <p className="m-0 text-sm opacity-80">
          Coursework: Machine Learning, Transactional Processing, Principles of Data
          Management, AI, Algorithms
        </p>
      </div>
      <div className="mb-6">
        <h3>PES University</h3>
        <p className="m-0">B.Tech., Computer Science • Aug 2019 – May 2023</p>
        <p className="m-0 text-sm opacity-80">
          Coursework: Big Data, AI/ML, Compiler Design, Computer Networks,
          Blockchain, IoT, OS
        </p>
      </div>

      <Toast
        title={toastTitle}
        description={toastDescription}
        isSuccess={true}
        showToast={showToast}
        setShowToast={setShowToast}
      />
    </>
  );
}
