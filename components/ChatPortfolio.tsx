"use client";

import { useEffect, useState } from "react";
import {
  ChatCategory,
  aboutParagraphs,
  education,
  languages,
  chatCategories,
  profile,
} from "@/lib/data";
import ChatBlock from "./ChatBlocks";

function Avatar({ emoji, size = "lg" }: { emoji: string; size?: "lg" | "sm" }) {
  const dimensions =
    size === "lg" ? "h-56 w-56 text-7xl" : "h-full w-full text-6xl";

  return (
    <div
      className={`flex ${dimensions} flex-shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-blue-50`}
    >
      {profile.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profile.photo}
          alt={profile.name}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{emoji}</span>
      )}
    </div>
  );
}

function getSectionFromUrl(): ChatCategory | null {
  const id = new URLSearchParams(window.location.search).get("section");
  return chatCategories.find((category) => category.id === id) ?? null;
}

function HomeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
    >
      <path d="M3 11l9-7 9 7" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M5 10v9a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1v-9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ChatPortfolio() {
  const [active, setActive] = useState<ChatCategory | null>(null);

  // Keep the open section in the URL (?section=projects), so links can point
  // straight to a section and the browser Back button works.
  useEffect(() => {
    setActive(getSectionFromUrl());

    function onPopState() {
      setActive(getSectionFromUrl());
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function openSection(category: ChatCategory | null) {
    if (category?.id === active?.id) return;

    const url = category ? `?section=${category.id}` : window.location.pathname;
    window.history.pushState(null, "", url);
    setActive(category);
  }

  function goHome() {
    openSection(null);
  }

  return (
    <main className="mx-auto flex h-dvh max-w-3xl flex-col overflow-hidden px-5 py-8">
      {active && (
        <div className="flex shrink-0 items-center justify-between">
          <button
            onClick={goHome}
            className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-[13px] text-gray-600 transition-colors hover:border-gray-900 hover:text-gray-900"
          >
            <HomeIcon />
            Home
          </button>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-lg">
            {active.emoji}
          </div>

          <span className="w-[72px]" />
        </div>
      )}

      {!active ? (
        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto text-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gray-900 font-display text-sm font-bold text-white">
            {profile.initials}
          </div>

          <div className="mt-6 text-[15px] text-gray-600">
            Hey, I&apos;m {profile.name.split(" ")[0]} 👋
          </div>

          <h1 className="mt-1 font-display text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
            {profile.role}
          </h1>

          <div className="mt-8">
            <Avatar emoji="🧑‍💻" size="lg" />
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {chatCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => openSection(category)}
                className="flex w-28 flex-col items-center gap-1.5 rounded-xl border border-gray-200 py-4 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
              >
                <span className="text-xl">{category.emoji}</span>

                <span className="text-[12.5px] text-gray-700">
                  {category.buttonLabel}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          key={active.id ?? "home"}
          className="mt-6 min-h-0 flex-1 overflow-y-auto pr-2 animate-fade-in
                        [&::-webkit-scrollbar]:w-1
                        [&::-webkit-scrollbar-track]:bg-slate-100
                        [&::-webkit-scrollbar-thumb]:bg-slate-300
                        [&::-webkit-scrollbar-thumb]:rounded-full"
        >
          {active.type === "about" ? (
            <>
              <div className="grid gap-8 sm:grid-cols-[220px_1fr]">
                <span className="hidden md:block ">
                  <Avatar emoji={active.emoji} size="sm" />
                </span>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {profile.name}
                  </h2>

                  <div className="mt-0.5 text-[14px] text-gray-500">
                    {profile.title} · {profile.location}
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-gray-700">
                    Hey 👋 <br />
                    {active.intro}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {active.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-gray-200 px-3 py-1 text-[12.5px] text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-gray-100 pt-8">
                <div className="space-y-4 text-[15px] leading-relaxed text-gray-700">
                  {aboutParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 border-t border-gray-100 pt-8">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎓</span>

                    <h3 className="text-[17px] font-semibold text-gray-900">
                      Education
                    </h3>
                  </div>

                  <div className="mt-4 ">
                    <div className="text-[15px] font-semibold text-gray-900">
                      {education.degree}
                    </div>

                    <div className="mt-1.5 text-[13.5px] leading-relaxed text-gray-600">
                      {education.school}
                    </div>

                    <div className="mt-1.5 text-xs text-gray-400">
                      {education.years}
                    </div>

                    <div className="mt-4 text-[15px] font-semibold text-gray-900">
                      {education.highSchool.degree}
                    </div>

                    <div className="mt-1.5 text-[13.5px] leading-relaxed text-gray-600">
                      {education.highSchool.school}
                    </div>

                    <div className="mt-1.5 text-xs text-gray-400">
                      {education.highSchool.years}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center gap-2">
                      <span>📚</span>

                      <h4 className="text-[14px] font-semibold text-gray-800">
                        Certificates
                      </h4>
                    </div>

                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[13.5px] text-gray-600 marker:text-gray-300">
                      {education.certificates.map((c) => (
                        <li key={c.name}>
                          {c.name}
                          {c.link && (
                            <>
                              {" - "}
                              <a
                                href={c.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-blue-600 transition-colors hover:text-blue-800"
                              >
                                Certificate of completion
                              </a>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center gap-2">
                      <span>🌍</span>

                      <h4 className="text-[14px] font-semibold text-gray-800">
                        Languages
                      </h4>
                    </div>

                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[13.5px] text-gray-600 marker:text-gray-300">
                      {languages.map((language) => (
                        <li key={language.name}>
                          <span className="font-medium text-gray-800">
                            {language.name}
                          </span>
                          {" - "}
                          {language.level}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                {active.sectionTitle}
              </h2>

              <ChatBlock type={active.type} />
            </>
          )}
        </div>
      )}

      {active && (
        <div className="mt-4 shrink-0 border-t border-gray-100 pt-4">
          <div className="flex flex-wrap justify-center gap-2">
            {chatCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => openSection(category)}
                className={`flex items-center gap-1.5 rounded-full border px-4 py-2 font-medium text-sm transition-all duration-200 hover:shadow-md  ${
                  active.id === category.id
                    ? "scale-105 border-gray-300 bg-white text-gray-900 shadow-sm"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                <span>{category.emoji}</span>

                {category.buttonLabel}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
