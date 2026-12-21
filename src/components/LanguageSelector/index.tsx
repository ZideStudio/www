'use client';

import { Link, usePathname } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { localeFlags, localeLabels, locales, PREFERRED_LOCALE_COOKIE, type Locale } from '../../i18n/config';

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonRect, setButtonRect] = useState<DOMRect | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const currentLocale = useLocale() as Locale;
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (buttonRef.current && !buttonRef.current.contains(target)) {
        const dropdownElement = document.querySelector('[data-language-dropdown]');
        if (!dropdownElement?.contains(target)) {
          setIsOpen(false);
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!isOpen && buttonRef.current) {
      setButtonRect(buttonRef.current.getBoundingClientRect());
    }
    setIsOpen(!isOpen);
  };

  const getDropdownPosition = () => {
    if (!buttonRect) return {};
    const viewportHeight = window.innerHeight;
    const dropdownHeight = 80;
    const spaceBelow = viewportHeight - buttonRect.bottom;
    const spaceAbove = buttonRect.top;
    const showAbove = window.innerWidth < 1024 || spaceBelow < dropdownHeight;

    return showAbove && spaceAbove > dropdownHeight
      ? { top: buttonRect.top - dropdownHeight - 4, left: buttonRect.right - 120 }
      : { top: buttonRect.bottom + 4, left: buttonRect.right - 120 };
  };

  const rememberLocale = (locale: Locale) => {
    document.cookie = `${PREFERRED_LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    setIsOpen(false);
  };

  const dropdown =
    isOpen && buttonRect ? (
      <div
        data-language-dropdown
        className="border-text/20 bg-primary/90 fixed z-[9999] min-w-[120px] rounded-md border shadow-lg backdrop-blur-md"
        style={getDropdownPosition()}
      >
        {locales.map((locale) => (
          <Link
            key={locale}
            href={`${pathname}${window.location.search}${window.location.hash}`}
            locale={locale}
            hrefLang={locale}
            replace
            onClick={(e) => {
              e.stopPropagation();
              rememberLocale(locale);
            }}
            className={`flex w-full items-center space-x-2 px-3 py-2 text-left text-sm transition-colors first:rounded-t-md last:rounded-b-md ${
              locale === currentLocale ? 'bg-activesecondary/20 text-activesecondary' : 'hover:text-activesecondary text-text hover:bg-white/10'
            }`}
          >
            <span className="text-base">{localeFlags[locale]}</span>
            <span className="font-medium">{localeLabels[locale]}</span>
          </Link>
        ))}
      </div>
    ) : null;

  return (
    <>
      <button
        ref={buttonRef}
        onClick={handleToggle}
        className="hover:text-activesecondary text-text flex items-center justify-center space-x-1 rounded-md p-2 transition-colors"
        aria-label="Select language"
      >
        <i className="pi pi-language" />
        <i className="pi pi-chevron-down" />
      </button>
      {typeof document !== 'undefined' && dropdown && createPortal(dropdown, document.body)}
    </>
  );
}
