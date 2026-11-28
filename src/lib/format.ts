import type { Locale } from "@/lib/i18n";

const NUMBER_LOCALES: Record<Locale, string> = {
  ko: "ko-KR",
  en: "en-US",
  zh: "zh-CN",
  ja: "ja-JP",
};

export function formatPrice(amount: number, locale: Locale = "ko") {
  const formatted = new Intl.NumberFormat(NUMBER_LOCALES[locale]).format(amount);
  if (locale === "ko") return `${formatted}원`;
  if (locale === "ja") return `${formatted}ウォン`;
  if (locale === "zh") return `${formatted}韩元`;
  return `₩${formatted}`;
}

/** 상품에 등록된 이미지가 없을 때 대신 보여주는 이미지 */
export const PRODUCT_IMAGE_FALLBACK = "/images/runie/runie-sit.webp";

export function parseImages(images: string): string[] {
  try {
    const parsed = JSON.parse(images);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function parseOptions(options: string): { name: string; values: string[] }[] {
  try {
    const parsed = JSON.parse(options);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function generateOrderId() {
  const rand = Math.random().toString(36).slice(2, 10);
  return `CR${Date.now()}${rand}`.slice(0, 64);
}

export function generateCustomerKey() {
  const rand = crypto.randomUUID().replace(/-/g, "");
  return `guest_${rand}`.slice(0, 50);
}
