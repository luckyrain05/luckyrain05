import { motion } from "framer-motion";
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
      <div className="rows grid gap-3">
        {items.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
    </ScrollArea>
  );
}
function ExperienceCard({ item }: { item: Experience }) {
  return (
    <MorphingDialog
      transition={{ type: "spring", stiffness: 350, damping: 35 }}
    >
      <div className="transition-opacity duration-300">
        <MorphingDialogTrigger
          style={{ borderRadius: 0 }}
          className="flex w-full items-center gap-1 sm:gap-2 tracking-tighter text-lg md:text-xl text-left focus-visible:outline-offset-[-1px]"
        >
          <MorphingDialogTitle className="mr-3 opacity-80 hover:opacity-100">
            {item.company}
          </MorphingDialogTitle>
          <span className="grow h-px bg-current opacity-0 md:opacity-10" />
          <MorphingDialogSubtitle className="ml-3 text-right opacity-60">
            {item.position}
          </MorphingDialogSubtitle>
        </MorphingDialogTrigger>
      </div>
      <MorphingDialogContainer>
        <MorphingDialogContent
          style={{ borderRadius: 18 }}
          className="relative flex max-h-[85dvh] w-full max-w-lg flex-col bg-[var(--bg)] p-8 shadow-xl ring-1 ring-current/10"
        >
          <MorphingDialogClose className="cursor-pointer opacity-60 hover:opacity-100" />
          <MorphingDialogTitle className="pr-8 text-2xl tracking-tight">
            {item.company}
          </MorphingDialogTitle>
          <MorphingDialogSubtitle className="text-lg tracking-tight opacity-60">
            {item.position}
          </MorphingDialogSubtitle>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, delay: 0.1 }}
            className="overflow-y-auto overscroll-contain space-y-4 mt-5 leading-relaxed"
          >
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
              <a
                key={link.url}
                className="block underline underline-offset-4 opacity-80 hover:opacity-100"
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.label} ↗
              </a>
            ))}
          </motion.div>
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}
