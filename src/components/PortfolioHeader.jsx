'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function PortfolioHeader({ email, brandName }) {
  const pathname = usePathname();
  const toastId = `copy-toast-${useId().replace(/:/g, '')}`;
  const toastRef = useRef(null);
  const timerRef = useRef(null);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('@oddbird/popover-polyfill').catch(() => {});
    }
    if (toastRef.current) {
      toastRef.current.setAttribute('popover', 'manual');
    }

    const onStorage = (event) => {
      if (event.key !== 'color-scheme') return;
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.content = event.newValue || 'light dark';
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const toggleTheme = () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const current =
      meta?.content === 'light' || meta?.content === 'dark' ? meta.content : systemTheme;
    const target = current === 'dark' ? 'light' : 'dark';

    if (target === systemTheme) {
      localStorage.removeItem('color-scheme');
      if (meta) meta.content = 'light dark';
    } else {
      localStorage.setItem('color-scheme', target);
      if (meta) meta.content = target;
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setToastMsg(`Copied ${email}`);
    } catch {
      setToastMsg(`Email: ${email}`);
    }

    const pop = toastRef.current;
    if (!pop) return;
    try {
      if (typeof pop.showPopover === 'function') {
        if (pop.matches(':popover-open')) pop.hidePopover();
        pop.showPopover();
      } else {
        pop.classList.add(':popover-open');
      }
    } catch {
      // Ignore polyfill timing
    }

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (pop.contains(document.activeElement)) return;
      try {
        if (typeof pop.hidePopover === 'function' && pop.matches(':popover-open')) {
          pop.hidePopover();
        } else {
          pop.classList.remove(':popover-open');
        }
      } catch {
        // Ignore
      }
    }, 3000);
  };

  const navLinks = [
    { href: '/', label: 'Overview' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#journey', label: 'Journey' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-link">
          <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span>{brandName}</span>
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          <ul>
            {navLinks.map((item) => {
              const active = item.href === '/' && pathname === '/';
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
            Copy Email
          </button>

          <button type="button" className="btn btn-secondary" onClick={toggleTheme}>
            <span className="theme-label-dark">Dark Mode</span>
            <span className="theme-label-light">Light Mode</span>
          </button>
        </div>
      </div>

      <div role="region" aria-label="Notifications">
        <div ref={toastRef} id={toastId} className="toast-popover">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.88rem', fontWeight: 600 }}>
            <span>{toastMsg}</span>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ minBlockSize: '32px', padding: '0.2rem 0.6rem', fontSize: '0.78rem' }}
              popoverTarget={toastId}
              popoverTargetAction="hide"
              onClick={() => {
                try {
                  toastRef.current?.hidePopover?.();
                } catch {
                  toastRef.current?.classList.remove(':popover-open');
                }
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
