import { PortfolioHeader } from '@/components/PortfolioHeader';
import { DEVELOPER_PROFILE } from '@/lib/projectsData';
import './globals.css';

export const metadata = {
  title: `${DEVELOPER_PROFILE.name} — Junior Frontend Developer Portfolio`,
  description: DEVELOPER_PROFILE.headline,
};

const FOUC_SCRIPT = `(function(){try{document.querySelector('meta[name="color-scheme"]').content=localStorage.getItem('color-scheme')||'light dark';}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: FOUC_SCRIPT }} />
      </head>
      <body>
        <PortfolioHeader email={DEVELOPER_PROFILE.email} brandName={DEVELOPER_PROFILE.name} />
        <main className="page-shell">{children}</main>
        <footer className="site-footer">
          <div className="footer-inner">
            <span>
              Built with HTML, CSS, JavaScript, React &amp; Next.js App Router
            </span>
            <span>Ready for frontend engineering opportunities</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
