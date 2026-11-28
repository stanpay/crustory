"use client";

import { MarkdownInline } from "@/components/MarkdownInline";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { pickLocalized } from "@/lib/i18n";

export type Announcement = {
  title: string;
  titleI18n?: string;
};

export function AnnouncementBar({ announcement }: { announcement: Announcement | null }) {
  const { locale } = useLocale();
  if (!announcement?.title?.trim()) return null;

  const title = pickLocalized(announcement.title, announcement.titleI18n, locale);

  return (
    <div className="announce">
      <MarkdownInline source={title} />
    </div>
  );
}
