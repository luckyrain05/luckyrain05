"use client";
import { ExperienceList } from "./experience";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { profile, user, work, education } from "./profile";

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
        {["hello", "こんにちは", "สวัสดี", "hola", "你好"][Math.min(step, 4)]}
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
function Rows({ items }: { items: string[][] }) {
  return (
    <div className="rows grid gap-3">
      {items.map(([name, title, url]) => (
        <div className={row} key={name}>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="mr-3 opacity-80 hover:opacity-100"
          >
            {name}
          </a>
          {line}
          <span className="ml-3 text-right opacity-60">{title}</span>
        </div>
      ))}
    </div>
  );
}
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
  const [active, set] = useState("");
  useEffect(() => {
    function focusSection() {
      const sections = Array.from(document.querySelectorAll("section[id]"));
      const distance = (s: Element) => {
        const r = s.getBoundingClientRect();
        return Math.abs(r.top + r.height / 2 - innerHeight / 2);
      };
      set(
        sections
          .filter(
            (s) =>
              s.getBoundingClientRect().bottom > 0 &&
              s.getBoundingClientRect().top < innerHeight,
          )
          .sort((a, b) => distance(a) - distance(b))[0]?.id || "none",
      );
    }
    const timer = setTimeout(() => {
      focusSection();
      window.addEventListener("scroll", focusSection);
    }, 3000);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", focusSection);
    };
  }, []);
  function reveal(i: number, id?: string) {
    return {
      id,
      initial: { opacity: 0.05 },
      animate: {
        opacity: id && active && active !== "none" && active !== id ? 0.6 : 1,
      },
      transition: active
        ? { duration: 0.3 }
        : {
            delay: 2 + i * 0.2,
            duration: i === 2 ? 0.9 : 0.8,
            ease: "easeInOut" as const,
          },
      className: id ? "flex flex-col gap-3" : "flex flex-col gap-5",
    };
  }
  const divider = <hr className="my-12 opacity-10" />;
  return (
    <>
      <Intro />
      <main className="portfolio mx-auto w-[90%] md:w-[60%] lg:w-[52%] lg:max-w-[83.2vh] pt-[10%] md:pt-[6%] pb-[200px]">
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
        {divider}
        <motion.section {...reveal(0)}>
          <Activity />
        </motion.section>
        {divider}
        <motion.section {...reveal(1, "work")}>
          <Heading left="EXPERIENCE" right="ROLE" />
          <ExperienceList items={work} />
        </motion.section>
        <div className="h-20" />
        <motion.section {...reveal(2, "education")}>
          <Heading left="EDUCATION" right="DEGREE" />
          <Rows items={education} />
        </motion.section>
        <footer className="mt-28 py-16 flex justify-center gap-8">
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
