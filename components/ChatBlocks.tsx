"use client";
import { useState } from "react";
import { Briefcase, Check, Copy, ExternalLink, File, Linkedin, Mail } from "lucide-react";
import {
  ChatBlockType,
  contactClosing,
  contactIntro,
  experience,
  funFacts,
  funSummary,
  profile,
  projects,
  skillGroups,
  workIntro,
} from "@/lib/data";
import { GithubIcon } from "@/icons/Github";

const skillGroupEmoji: Record<string, string> = {
  "Front-end": "🖥️",
  "State Management": "🔄",
  "Back-end": "⚙️",
  "APIs & Data": "🔗",
  Databases: "🗄️",
  "Data Fetching & Validation": "📡",
  Testing: "🧪",
  "Tools & Platforms": "🛠️",
  "AI-Assisted Development": "🤖",
  "SEO & Performance": "📈",
};

function SkillsBlock() {
  return (
    <div className="space-y-6">
      {skillGroups.map((group) => (
        <div key={group.title}>
          <div className="mb-2.5 flex items-center gap-2 text-[13.5px] font-semibold text-gray-800">
            <span>{skillGroupEmoji[group.title] ?? "•"}</span>
            {group.title}
          </div>

          <div className="flex flex-wrap gap-2">
            {group.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-900 px-4 py-1.5 text-[13px] font-medium text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ExperienceBlock() {
  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <span className="text-lg">💼</span>

        <h3 className="text-[16px] font-semibold text-gray-900">
          Professional Experience
        </h3>
      </div>

      <div className="space-y-7">
        {experience.map((job) => (
          <div
            key={`${job.org}-${job.date}`}
            className="border-l-2 border-gray-100 pl-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[15px] font-semibold text-gray-900">
                {job.role}
              </span>

              <span className="text-xs text-gray-400">{job.date}</span>
            </div>

            <div className="mt-0.5 text-[13.5px] text-gray-500">{job.org}</div>

            <ul className="mt-3 list-disc space-y-2 pl-4 text-[13.5px] leading-relaxed text-gray-600 marker:text-gray-300">
              {job.bullets.map((bullet, index) => (
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsBlock() {
  return (
    <div className="mt-10 border-t border-gray-100 pt-8">
      <div className="mb-5 flex items-center gap-2">
        <span className="text-lg">🚀</span>

        <h3 className="text-[16px] font-semibold text-gray-900">
          Selected Work
        </h3>
      </div>

      <p className="mb-6 text-[15px] leading-relaxed text-gray-700">
        {workIntro}
      </p>

      <div className="space-y-5">
        {projects.map((project) => (
          <article
            key={project.title}
            className="border-b border-gray-100 pb-5 last:border-b-0 last:pb-0"
          >
            <div className="text-[10.5px] font-medium uppercase tracking-wider text-gray-400">
              {project.tag}
            </div>

            <h4 className="mt-1 text-[15px] font-semibold text-gray-900">
              {project.title}
            </h4>

            <p className="mt-1.5 text-[13.5px] leading-relaxed text-gray-600">
              {project.description}
            </p>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-blue-600 transition-colors hover:text-blue-800"
              >
                {project.linkLabel ?? "View live project"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function WorkBlock() {
  return (
    <div>
      <ExperienceBlock />

      <ProjectsBlock />
    </div>
  );
}

function FunBlock() {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {funFacts.map((fact, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 p-4 text-[13.5px] leading-relaxed text-gray-700"
          >
            <span className="mr-1.5">{fact.emoji}</span>

            {fact.text}
          </div>
        ))}

        <div className="rounded-xl border border-gray-200 p-4 text-[13.5px] leading-relaxed text-gray-700">
          <span className="mr-1.5">💡</span>

          {funSummary}
        </div>
      </div>
    </div>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-[12.5px] text-gray-600 transition-colors hover:border-gray-900 hover:text-gray-900"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-green-600" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {copied ? "Email copied" : "Copy email address"}
    </button>
  );
}

function ContactBlock() {
  return (
    <div>
      <p className="mb-6 text-[15px] leading-relaxed text-gray-700">
        {contactIntro}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-gray-900"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
            <Mail className="h-5 w-5" />
          </span>

          <div className="min-w-0">
            <div className="text-[13.5px] font-semibold text-gray-900">
              Email
            </div>

            <div className="truncate text-[12.5px] text-gray-500">
              {profile.email}
            </div>
          </div>
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-gray-900"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-50">
            <GithubIcon className="h-5 w-5" />
          </span>

          <div>
            <div className="text-[13.5px] font-semibold text-gray-900">
              GitHub
            </div>

            <div className="text-[12.5px] text-gray-500">View my profile</div>
          </div>
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-gray-900"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <Linkedin className="h-5 w-5" />
          </span>

          <div>
            <div className="text-[13.5px] font-semibold text-gray-900">
              LinkedIn
            </div>

            <div className="text-[12.5px] text-gray-500">View my profile</div>
          </div>
        </a>

        <a
          href={profile.cv}
          download
          className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-gray-900"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500">
            <File className="h-5 w-5" />
          </span>

          <div>
            <div className="text-[13.5px] font-semibold text-gray-900">
              Resume
            </div>

            <div className="text-[12.5px] text-gray-500">{profile.resume}</div>
          </div>
        </a>

        <a
          href={profile.studio}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-gray-900 sm:col-span-2"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <Briefcase className="h-5 w-5" />
          </span>

          <div>
            <div className="text-[13.5px] font-semibold text-gray-900">
              Freelance projects
            </div>

            <div className="text-[12.5px] text-gray-500">
              Need a website or web app? Reach me through Web Majstori
            </div>
          </div>
        </a>
      </div>

      <CopyEmailButton />

      <p className="mt-6 text-[14.5px] leading-relaxed text-gray-700">
        {contactClosing}
      </p>
    </div>
  );
}

export default function ChatBlock({ type }: { type: ChatBlockType }) {
  switch (type) {
    case "skills":
      return <SkillsBlock />;

    case "projects":
      return <WorkBlock />;

    case "fun":
      return <FunBlock />;

    case "contact":
      return <ContactBlock />;

    default:
      return null;
  }
}
