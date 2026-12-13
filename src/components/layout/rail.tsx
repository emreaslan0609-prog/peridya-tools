"use client";

/**
 * Production rail — the left (start-side) navigation shell.
 *
 * Ported from the /preview prototype (src/app/preview/ui.tsx) with the four
 * production upgrades required by the R2 spec:
 *   1. Logical properties only (RTL mirrors for free via dir="rtl").
 *   2. Every user-visible string through next-intl (Rail / ToolsConfig).
 *   3. All colours via var(--bt-*) design tokens (light + dark).
 *   4. LanguageSwitcher + ThemeSwitcher slots in the rail bottom.
 *
 * This component is NOT mounted into the production layout here — the
 * chrome-switchover task wires it in. It renders standalone.
 */

import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { tools } from "@/lib/tools-config";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { SoundSwitcher } from "@/components/sound-switcher";
import { playCue } from "@/lib/ui-sound";
import { BrandGlyph } from "./brand-glyph";
import s from "./rail.module.css";

/* Categories carrying the hand-drawn "new" treatment. */
const NEW_CATEGORIES = new Set(["aiTools"]);

/* Category list (id + count), ordered — labels come from i18n at render time. */
const CATEGORIES = tools
  .slice()
  .sort((a, b) => a.order - b.order)
  .map((c) => ({ id: c.id, count: c.items.length }));

function NewTag({ label }: { label: string }) {
  return (
    <span className={s.newTag}>
      {label}
      <svg className={s.newScribble} viewBox="0 0 33 7" aria-hidden>
        <path d="M1.6 5.7 C 1.2 5.8, 2.8 5.6, 7.2 4.8 C 11.3 4.2, 17.8 3.7, 21.9 3.3 C 28.4 2.3, 30.8 1.5, 31.5 1.2" />
      </svg>
    </span>
  );
}

export function Rail({
  activeCategory,
  onCategory,
  variant = "fixed",
}: {
  activeCategory?: string | null;
  onCategory?: (id: string | null) => void;
  /** "fixed" = the desktop side column; "sheet" = static content for the
      mobile drawer (no fixed positioning, not hidden under 900px). */
  variant?: "fixed" | "sheet";
}) {
  const t = useTranslations("Rail");
  const tc = useTranslations("ToolsConfig");
  const tCommon = useTranslations("Common");

  const catButton = (id: string | null, label: string) => {
    const active = activeCategory === id;
    const cls = active ? s.railLinkActive : s.railLink;
    const inner = (
      <>
        {label}
        {!active && id && NEW_CATEGORIES.has(id) && <NewTag label={t("new")} />}
        {active && (
          <motion.span
            layoutId="rail-active-dot"
            data-testid="rail-active-dot"
            className={s.activeDot}
            transition={{ type: "spring", duration: 0.45, bounce: 0.25 }}
          />
        )}
      </>
    );
    if (onCategory) {
      return (
        <button
          key={id ?? "all"}
          className={cls}
          onClick={() => {
            playCue("tick");
            onCategory(id);
          }}
        >
          {inner}
        </button>
      );
    }
    return (
      <Link key={id ?? "all"} className={cls} href="/">
        {inner}
      </Link>
    );
  };

  return (
    <aside className={variant === "sheet" ? s.railSheet : s.rail}>
      <Link href="/" aria-label={tCommon("siteName")} className={s.railBrand}>
        <span className={s.railGlyphBare}>
          <BrandGlyph size={22} />
        </span>
        {/* Brand wordmark stays English in every locale (user ruling 2026-07-13);
            the aria-label above remains localized. */}
        <span className={s.railWordmark}>Peridya</span>
      </Link>

      <nav className={s.railNav}>
        {catButton(null, t("everything"))}
        {CATEGORIES.map((c) => catButton(c.id, tc(`categoriesShort.${c.id}` as never)))}
      </nav>

      <div className={s.railBottom}>
        {/* Utility row — coffee CTA + theme/sound/language switchers. Desktop
            (>900px) carries these in the top bar's end cluster (top-bar.tsx);
            the mobile drawer (sheet) is where small-screen users find them,
            so only the sheet variant renders this row. Coffee stays exactly
            one per screen: the sheet mounts only while the drawer is open,
            and the top bar is hidden <900px. */}
        {variant === "sheet" && (
        <div className={s.railUtilities}>
          <div className={s.railSwitchers}>
            <span title={t("theme")}>
              <ThemeSwitcher />
            </span>
            <SoundSwitcher />
            <span title={t("language")}>
              <LanguageSwitcher />
            </span>
          </div>
        </div>
        )}
      </div>
    </aside>
  );
}

