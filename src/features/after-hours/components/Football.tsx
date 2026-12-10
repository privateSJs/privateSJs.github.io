import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

import { footballPhoto } from "../../../content/photos.ts";

export function Football() {
  const { t } = useTranslation();
  const teams = t("afterHours.football.teams", { returnObjects: true });

  return (
    <div className="grid items-center gap-10 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2">
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="relative h-80 lg:h-full lg:min-h-[480px]"
      >
        <img
          src={footballPhoto}
          alt={t("afterHours.football.title")}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-surface" />
      </motion.div>

      <div className="p-8 lg:py-12 lg:pr-12 lg:pl-0">
        <h3 className="text-3xl font-semibold">{t("afterHours.football.title")}</h3>
        <p className="mt-3 text-lg leading-relaxed text-muted">{t("afterHours.football.lead")}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {teams.map((team, index) => (
            <motion.li
              key={team.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="rounded-xl border border-line bg-raised transition-colors hover:border-human/50"
            >
              {team.url ? (
                <a
                  href={team.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${team.name}: ${t("afterHours.football.profileLink")}`}
                  className="group flex items-start justify-between gap-3 p-4"
                >
                  <span>
                    <span className="block font-semibold">{team.name}</span>
                    <span className="block font-mono text-xs text-human">{team.note}</span>
                  </span>
                  <ExternalLink className="size-4 shrink-0 text-faint transition-colors group-hover:text-human" />
                </a>
              ) : (
                <div className="p-4">
                  <p className="font-semibold">{team.name}</p>
                  <p className="font-mono text-xs text-human">{team.note}</p>
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
