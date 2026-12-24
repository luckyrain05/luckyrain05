import "./style.css";
import { profile, user } from "./profile";
export const metadata = {
  title: profile.name,
  description: "aka @" + user,
  openGraph: {
    title: profile.name,
    description: "Computer Engineering at NYU",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
        {children}
        <div className="grain" />
      </body>
    </html>
  );
}
