import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { Experience } from "./profile";
import { ScrollArea } from "./ui/scroll-area";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogClose,
} from "./ui/morphing-dialog";

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ScrollArea className="h-[11.75rem]">
      <div className="grid gap-3">
        {items.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
    </ScrollArea>
  );
}
function ExperienceCard({ item }: { item: Experience }) {
  return (
    <ProfileCard title={item.company} subtitle={item.position}>
    {item.dates && <p>{item.dates}</p>}
    {item.team && <strong>{item.team}</strong>}
    {item.teamDescription && <p>{item.teamDescription}</p>}
    {Object.entries({
      Responsibilities: item.responsibilities,
      Contributions: item.contributions,
    }).map(([label, lines]) =>
      lines?.length ? (
        <div key={label}>
          <strong>{label}</strong>
          <ul className="list-disc pl-5">
            {lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null,
    )}
    {!!item.technologies?.length && (
      <p>{item.technologies.join(" · ")}</p>
    )}
    {item.links?.map((link) => (
      <ProfileCardLink key={link.url} {...link} />
    ))}
    </ProfileCard>
  );
}

export function ProfileCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <MorphingDialog
      transition={{ type: "spring", stiffness: 350, damping: 35 }}
    >
      <div>
        <MorphingDialogTrigger
          style={{ borderRadius: 0 }}
          className="flex w-full items-center justify-between gap-1 sm:gap-2 tracking-tighter text-lg md:text-xl text-left focus-visible:outline-offset-[-1px]"
        >
          <MorphingDialogTitle className="mr-3">
            <span className="opacity-80">{title}</span>
          </MorphingDialogTitle>
          <MorphingDialogSubtitle className="ml-3 text-right">
            <span className="opacity-60">{subtitle}</span>
          </MorphingDialogSubtitle>
        </MorphingDialogTrigger>
      </div>
      <MorphingDialogContainer>
        <MorphingDialogContent
          style={{ borderRadius: 18 }}
          initial={{ "--card-edge": 0 }}
          animate={{
            "--card-edge": [0, 1],
            transition: { delay: 0.06, duration: 0.12, ease: "easeOut" },
          }}
          exit={{
            "--card-edge": 0,
            transition: { duration: 0.1, ease: "easeIn" },
          }}
          className="relative flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden bg-[var(--bg)] p-8 opacity-100! shadow-xl shadow-[color:rgb(0_0_0/calc(var(--card-edge)*0.1))]"
        >
          {/* Fade the outline and shadow together without dimming the text. */}
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full fill-none stroke-current/10 opacity-(--card-edge)"
          >
            <rect width="100%" height="100%" rx="18" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <MorphingDialogClose
            className="cursor-pointer hover:opacity-100!"
            variants={{
              initial: { opacity: 0 },
              animate: { opacity: 0.6, transition: { delay: 0.1, duration: 0.12 } },
              exit: { opacity: 0, transition: { duration: 0.08 } },
            }}
          />
          <MorphingDialogTitle className="mr-8 w-fit opacity-100! text-2xl tracking-tight">
            <span className="opacity-80">{title}</span>
          </MorphingDialogTitle>
          <MorphingDialogSubtitle className="w-fit opacity-100! text-lg tracking-tight">
            <span className="opacity-60">{subtitle}</span>
          </MorphingDialogSubtitle>
          {/* Counteract the shell scale while the body fades. */}
          <motion.div
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
            transition={{ duration: 0.18, delay: 0.2, ease: "easeOut" }}
            className="overflow-y-auto overscroll-contain space-y-4 mt-5 leading-relaxed"
          >
            {children}
          </motion.div>
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}

export function ProfileCardLink({ label, url }: { label: string; url: string }) {
  return (
    <a
      className="block underline underline-offset-4 opacity-80 hover:opacity-100"
      href={url}
      target="_blank"
      rel="noreferrer"
    >
      {label} ↗
    </a>
  );
}
