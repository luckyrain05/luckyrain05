"use client";
import { ExperienceList, ProfileCard, ProfileCardLink } from "./experience";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { profile, user, work, projects, education } from "./profile";

function Intro() {
  const [step, set] = useState(0);
  useEffect(() => {
    const timers = [300, 600, 900, 1200, 1700, 2300].map((ms, i) =>
      setTimeout(() => set(i + 1), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    step < 6 && (
      <motion.div
        aria-hidden
        className="intro fixed inset-0 z-50 grid place-items-center bg-[var(--bg)] text-2xl md:text-3xl tracking-tight"
        animate={{ opacity: step === 5 ? 0 : 1 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {["नमस्ते",  "hola", "నమస్కారం", "你好", "hello"][Math.min(step, 4)]}
      </motion.div>
    )
  );
}
function Themes() {
  const [theme, set] = useState("dark");
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      set(document.documentElement.dataset.theme!),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <aside className="fixed bottom-6 right-6 z-50 flex gap-[10px]">
      {["dark", "light"].map((t, i) => (
        <button
          key={t}
          aria-label={t + " theme"}
          aria-pressed={theme === t}
          onClick={() => {
            set(t);
            document.documentElement.dataset.theme = t;
            try {
              localStorage.theme = t;
            } catch {}
          }}
          className="size-[9px] rounded-full cursor-pointer border-[1.5px] opacity-40 aria-pressed:opacity-100 aria-pressed:shadow-[0_0_0_2px_currentColor] transition-all"
          style={{
            background: i ? "#faf7f0" : "#131110",
            color: i ? "#1e1919" : "#e8e2d9",
          }}
        />
      ))}
    </aside>
  );
}
function Heading({ left, right }: { left: string; right: string }) {
  return (
    <h2 className="flex justify-between tracking-tight opacity-50">
      <span>{left}</span>
      <span>{right}</span>
    </h2>
  );
}
const row =
  "flex items-center gap-1 sm:gap-2 tracking-tighter text-lg md:text-xl transition-opacity duration-300";
const line = <span className="grow h-px bg-current opacity-0 md:opacity-10" />;
function Activity() {
  const [days, setDays] = useState<{ date: string; count: number }[]>([]);
  const [commit, setCommit] = useState<{
    url: string;
    repo: string;
    message: string;
    age: string;
  } | null>(null);
  useEffect(() => {
    fetch("/api/contributions")
      .then((r) => r.json())
      .then(setDays)
      .catch(() => {});
    fetch("/api/latest-commit")
      .then((r) => r.json())
      .then((c) => {
        if (!c) return;
        const m = Math.floor((Date.now() - Date.parse(c.createdAt)) / 60000);
        setCommit({
          ...c,
          age:
            m < 1
              ? "just now"
              : m < 60
                ? m + "m ago"
                : m < 1440
                  ? Math.floor(m / 60) + "h ago"
                  : Math.floor(m / 1440) + "d ago",
        });
      })
      .catch(() => {});
  }, []);
  const weeks = Math.ceil(days.length / 7);
  return (
    <>
      <Heading left="RECENT WORK" right="COMMIT" />
      <a
        className={row}
        href={commit?.url ?? profile.github}
        target="_blank"
        rel="noreferrer"
      >
        <span className="relative size-[7px] shrink-0 bg-[var(--accent)] rounded-full">
          <span className="absolute inset-0 rounded-full animate-ping bg-inherit opacity-50" />
        </span>
        {commit ? (
          <>
            <span className="max-w-[65%] truncate mr-3 opacity-80">
              {commit.repo}
              <span className="opacity-50"> · {commit.age}</span>
            </span>
            {line}
            <span className="truncate ml-3 opacity-60">{commit.message}</span>
          </>
        ) : (
          <span className="opacity-20">—</span>
        )}
      </a>
      {!!weeks && (
        <div
          className="grid grid-flow-col grid-rows-7 gap-[3.5px] mt-3 mb-1"
          style={{
            gridTemplateColumns: "repeat(" + weeks + ",1fr)",
            aspectRatio: weeks + "/7",
          }}
        >
          {days.map(({ date, count }) => (
            <div
              key={date}
              title={date + ": " + count + " contributions"}
              className="bg-current rounded-[22%]"
              style={{
                opacity: !count
                  ? 0.07
                  : count <= 2
                    ? 0.25
                    : count <= 5
                      ? 0.45
                      : count <= 9
                        ? 0.65
                        : 0.85,
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
export default function Home() {
  function reveal(i: number, id?: string) {
    return {
      id,
      initial: { opacity: 0.05 },
      animate: { opacity: 1 },
      transition: {
        delay: 2 + i * 0.2,
        duration: i === 3 ? 0.9 : 0.8,
        ease: "easeInOut" as const,
      },
      className: "flex flex-col gap-3",
    };
  }
  const divider = <hr className="my-10 opacity-10" />;
  return (
    <>
      <Intro />
      <main
        className="mx-auto h-dvh overflow-y-auto overscroll-none w-[90%] md:w-[60%] lg:w-[52%] lg:max-w-[83.2vh] pt-[10%] md:pt-[6%]"
      >
        <header className="grid gap-2 tracking-tight">
          <h1 className="text-4xl">
            <a
              className="hover:opacity-60 transition-opacity"
              href={profile.linkedin}
            >
              {profile.name}
            </a>
          </h1>
          <div className="text-xl opacity-80">
            aka{" "}
            <a
              className="underline underline-offset-[3px] hover:opacity-60"
              href={profile.github}
            >
              @{user}
            </a>
          </div>
        </header>
        <hr className="my-5 invisible" />
        <motion.section {...reveal(0)}>
          <Activity />
        </motion.section>
        {divider}
        <motion.section {...reveal(1, "work")}>
          <Heading left="EXPERIENCE" right="ROLE" />
          <ExperienceList items={work} />
        </motion.section>
        {divider}
        <motion.section {...reveal(2, "projects")}>
          <Heading left="PROJECTS" right="TYPE" />
          <div className="grid gap-3">
            {projects.map(({ name, category, description, technologies, link }) => (
              <ProfileCard key={name} title={name} subtitle={category}>
                <p>{description}</p>
                <p>{technologies.join(" · ")}</p>
                <ProfileCardLink {...link} />
              </ProfileCard>
            ))}
          </div>
        </motion.section>
        {divider}
        <motion.section {...reveal(3, "education")}>
          <Heading left="EDUCATION" right="DEGREE" />
          <div className="grid gap-3">
            {education.map(({ school, degree, url, description, coursework }) => (
              <ProfileCard key={school} title={school} subtitle={degree}>
                <p>{description}</p>
                <div className="grid gap-3 text-sm sm:grid-cols-2 sm:gap-x-5">
                  {Object.entries(coursework).map(([subject, courses]) => (
                    <div key={subject}>
                      <h3 className="mb-1 font-semibold">{subject}</h3>
                      <ul className="list-disc pl-3 opacity-80 marker:text-[0.6em]">
                        {courses.map((course) => (
                          <li key={course}>{course}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <ProfileCardLink label="University website" url={url} />
              </ProfileCard>
            ))}
          </div>
        </motion.section>
        <footer className="mt-5 pb-6 flex justify-center gap-8">
          {(
            [
              ["Email", "mailto:" + profile.email, FiMail],
              ["LinkedIn", profile.linkedin, FaLinkedinIn],
              ["GitHub", profile.github, FaGithub],
            ] as const
          ).map(([label, url, Icon]) => (
            <a
            key={label}
              aria-label={label}
              href={url}
              className="opacity-35 hover:opacity-100 transition-opacity"
            >
              <Icon size={16} />
            </a>
          ))}
        </footer>
      </main>
      <Themes />
    </>
  );
}
