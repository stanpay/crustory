"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";

type HeaderProps = {
  initialLoggedIn?: boolean;
  initialUserName?: string | null;
};

export function Header({
  initialLoggedIn = false,
  initialUserName = null,
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(initialLoggedIn);
  const [userName, setUserName] = useState<string | null>(initialUserName);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  function closeMenu() {
    setOpen(false);
  }

  function getMenuFocusables() {
    const root = menuPanelRef.current;
    if (!root) return [] as HTMLElement[];
    return Array.from(
      root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
  }

  const nav = useMemo(
    () => [
      { href: "/shop", label: t("navShop") },
      { href: "/meet-runie", label: t("navMeetRunie") },
      { href: "/our-story", label: t("navOurStory") },
      { href: "/pizza", label: t("navPizza") },
      { href: "/jeju-guide", label: t("navJejuGuide") },
    ],
    [t],
  );

  const menu = useMemo(
    () => [
      { href: "/shop", label: t("navShop"), note: t("noteShop") },
      { href: "/meet-runie", label: t("navMeetRunie"), note: t("noteMeetRunie") },
      { href: "/our-story", label: t("navOurStory"), note: t("noteOurStory") },
      { href: "/pizza", label: t("navPizza"), note: t("notePizza") },
      { href: "/jeju-guide", label: t("navJejuGuide"), note: t("noteJejuGuide") },
    ],
    [t],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadMe() {
      try {
        const res = await fetch("/api/auth/me", { credentials: "same-origin" });
        const data = await res.json();
        if (cancelled) return;
        if (data.user?.id) {
          setLoggedIn(true);
          setUserName(data.user.name || data.user.email || t("member"));
        } else {
          setLoggedIn(false);
          setUserName(null);
        }
      } catch {
        if (!cancelled) {
          setLoggedIn(false);
          setUserName(null);
        }
      }
    }
    void loadMe();
    return () => {
      cancelled = true;
    };
  }, [pathname, t]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = getMenuFocusables();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (!active || active === first || !menuPanelRef.current?.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !menuPanelRef.current?.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (wasOpen.current && !open) {
      menuBtnRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });
      setLoggedIn(false);
      setUserName(null);
      setOpen(false);
      router.refresh();
      if (pathname.startsWith("/account")) {
        router.push("/");
      }
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className={`hd${scrolled ? " is-scrolled" : ""}`}>
      <div className="hd__top">
        <button
          ref={menuBtnRef}
          type="button"
          className="hd__menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hd__menu-face"
            src="/images/runie/runie-menu.webp"
            width={200}
            height={150}
            alt=""
            decoding="async"
          />
          <span className="hd__menu-label">{t("menu")}</span>
          <em className="sr-only">{t("openMenu")}</em>
        </button>

        <Link href="/" className="wordmark" aria-label={t("homeAria")}>
          <Wordmark />
        </Link>

        <div className="hd__util">
          <LanguageSwitcher />
          {loggedIn ? (
            <button
              type="button"
              className="hd__auth-btn"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              {loggingOut ? "…" : t("logout")}
            </button>
          ) : (
            <Link href="/login" className="hd__auth-btn">
              {t("login")}
            </Link>
          )}
          <a
            href={business.kakaoChannel}
            className="hide-sm"
            target="_blank"
            rel="noreferrer"
          >
            {t("contact")}
          </a>
        </div>
      </div>

      <nav className="hd__nav" aria-label={t("mainNav")}>
        {nav.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname.startsWith(link.href) ? "is-active" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {open && (
        <>
          <button
            type="button"
            className="menu__backdrop"
            aria-label={t("closeMenu")}
            onClick={closeMenu}
          />
          <div
            ref={menuPanelRef}
            className="menu"
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("menu")}
          >
            <div className="menu__top">
              <Link href="/" className="wordmark" onClick={closeMenu} aria-label={t("homeAria")}>
                <Wordmark />
              </Link>
              <button
                type="button"
                className="menu__close"
                aria-label={t("closeMenu")}
                onClick={closeMenu}
                autoFocus
              >
                ×
              </button>
            </div>
            <ul className="menu__list">
              {menu.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeMenu}>
                    <strong>{item.label}</strong>
                    <small>{item.note}</small>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="menu__foot">
              {loggedIn ? (
                <>
                  <Link href="/account" onClick={closeMenu}>
                    {userName || t("member")} · {t("account")}
                  </Link>
                  <button
                    type="button"
                    className="menu__logout"
                    onClick={handleLogout}
                    disabled={loggingOut}
                  >
                    {loggingOut ? "…" : t("logout")}
                  </button>
                </>
              ) : (
                <Link href="/login" onClick={closeMenu}>
                  {t("kakaoLogin")}
                </Link>
              )}
              <a
                href={business.kakaoChannel}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                {t("contactUs")}
              </a>
              <Link href="/policies/guide" onClick={closeMenu}>
                {t("guide")}
              </Link>
              <a
                href="https://www.instagram.com/crustory_jeju/"
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                Instagram
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
