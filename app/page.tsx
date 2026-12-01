// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert h-5 w-[100px]"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the{" "}
//             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
//               page.tsx
//             </code>{" "}
//             file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert h-[14px] w-4"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={14}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }

"use client";

import { useCallback, useEffect, useState } from "react";

interface UserType {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  blog: string;
  twitter_username: string | null;
  company: string | null;
  followers: number;
  following: number;
  public_repos: number;
  created_at: string;
}

const THEME_KEY = "theme";

const formatDate = (dateString?: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return `Joined ${date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
};

type LinkRowProps = {
  icon: string;
  alt: string;
  disabled: boolean;
  children: React.ReactNode;
};

function LinkRow({ icon, alt, disabled, children }: LinkRowProps) {
  return (
    <p
      className={`m-0 flex items-center gap-3.5 text-[15px] ${
        disabled ? "text-[#4b6a9b]/50" : "text-inherit"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt={alt}
        className={`h-[18px] w-[18px] ${disabled ? "opacity-50" : "opacity-100"}`}
      />
      {children}
    </p>
  );
}

export default function Page() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);
  const [user, setUser] = useState<UserType | undefined>();
  const [search, setSearch] = useState<string>("octocat");
  const [error, setError] = useState<string | null>(null);

  const getUser = useCallback(
    async (username?: string) => {
      const query = (username ?? search).trim();
      if (!query) return;
      try {
        const response = await fetch(`https://api.github.com/users/${query}`);
        if (!response.ok) {
          setError("No results");
          setUser(undefined);
          return;
        }
        const jsonData: UserType = await response.json();
        setUser(jsonData);
        setError(null);
      } catch {
        setError("Something went wrong");
      }
    },
    [search],
  );

  // Initial user
  useEffect(() => {
    getUser("octocat");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Read theme from localStorage on the client only (avoids hydration mismatch)
  useEffect(() => {
    setIsDark(localStorage.getItem(THEME_KEY) !== "light");
    setMounted(true);
  }, []);

  // Apply theme
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark, mounted]);

  return (
    <div className="min-h-screen w-full bg-[#f6f8ff] px-4 pb-20 pt-12 transition-colors duration-200 dark:bg-[#141d2f]">
      <div className="mx-auto max-w-[730px]">
        {/* Header */}
        <header className="flex items-center justify-between">
          <h1 className="text-[26px] font-bold text-[#222731] dark:text-white">
            devfinder
          </h1>
          <button
            className="flex cursor-pointer items-center gap-2.5 border-none bg-transparent"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setIsDark((prev) => !prev)}
          >
            <div className="flex items-center gap-2.5">
              <p className="text-[13px] font-bold tracking-[2.5px] text-[#4b6a9b]">
                {isDark ? "LIGHT" : "DARK"}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={isDark ? "/assets/icon-sun.svg" : "/assets/icon-moon.svg"}
                alt={isDark ? "light mode" : "dark mode"}
              />
            </div>
          </button>
        </header>

        {/* Search */}
        <div className="relative mt-[35px] rounded-[15px] bg-white shadow-[0_16px_30px_-10px_rgba(70,96,187,0.2)] dark:bg-[#1e2a47]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/icon-search.svg"
            alt="Search"
            className="absolute left-6 top-1/2 -translate-y-1/2"
          />
          <input
            type="text"
            name="login"
            placeholder="Search GitHub username..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") getUser();
            }}
            className="h-[70px] w-full rounded-[15px] border-none bg-transparent pl-[68px] pr-[130px] text-base text-[#222731] placeholder:text-[#4b6a9b] focus:outline-none dark:text-white"
          />
          {error && (
            <span className="absolute right-[130px] top-1/2 -translate-y-1/2 text-sm font-bold text-[#f74646]">
              {error}
            </span>
          )}
          <button
            onClick={() => getUser()}
            className="absolute right-2 top-2 h-[54px] cursor-pointer rounded-[10px] border-none bg-[#0079ff] px-6 font-bold text-white hover:bg-[#60abff]"
          >
            Search
          </button>
        </div>

        {/* User card */}
        <div className="mt-6 rounded-[15px] bg-[#fefefe] p-6 text-[#4b6a9b] shadow-[0_16px_30px_-10px_rgba(70,96,187,0.2)] dark:bg-[#1e2a47] dark:text-white sm:p-12">
          {/* Top row */}
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:gap-[37px] sm:text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user?.avatar_url || "/assets/583231.png"}
              alt="avatar"
              className="h-[117px] w-[117px] shrink-0 rounded-full"
            />

            <div className="flex-1">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h1 className="m-0 text-[26px] font-bold text-[#2b3442] dark:text-white">
                  {user?.name || user?.login || "The Octocat"}
                </h1>
                <span className="whitespace-nowrap text-[15px] text-[#4b6a9b] dark:text-white">
                  {formatDate(user?.created_at) || "Joined 25 Jan 2011"}
                </span>
              </div>
              <a
                href={user?.html_url}
                className="mt-1 block text-base text-[#0079ff] no-underline hover:underline"
              >
                @{user?.login || "octocat"}
              </a>
              <p className="mt-4 text-[15px] leading-normal text-inherit opacity-85">
                {user?.bio || "This profile has no bio"}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 flex flex-col items-start justify-around gap-4 rounded-[10px] bg-[#f6f8ff] px-8 py-4 text-left dark:bg-[#141d2f] sm:flex-row sm:items-center sm:text-center">
            {[
              { label: "Repos", value: user?.public_repos ?? 0 },
              { label: "Followers", value: user?.followers ?? 0 },
              { label: "Following", value: user?.following ?? 0 },
            ].map((item) => (
              <div key={item.label} className="w-full sm:w-auto">
                <span className="mb-2 block text-[13px] text-[#4b6a9b] dark:text-white">
                  {item.label}
                </span>
                <p className="m-0 text-[22px] font-bold text-[#2b3442] dark:text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Links */}
          <div className="mt-[30px] grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            <LinkRow
              icon="/assets/icon-location.svg"
              alt="Location"
              disabled={!user?.location}
            >
              {user?.location || "Not Available"}
            </LinkRow>

            <LinkRow
              icon="/assets/icon-website.svg"
              alt="Website"
              disabled={!user?.blog}
            >
              {user?.blog ? (
                <a
                  href={user.blog}
                  target="_blank"
                  rel="noreferrer"
                  className="text-inherit no-underline hover:underline"
                >
                  {user.blog}
                </a>
              ) : (
                "Not Available"
              )}
            </LinkRow>

            <LinkRow
              icon="/assets/icon-twitter.svg"
              alt="Twitter"
              disabled={!user?.twitter_username}
            >
              {user?.twitter_username
                ? `@${user.twitter_username}`
                : "Not Available"}
            </LinkRow>

            <LinkRow
              icon="/assets/icon-company.svg"
              alt="Company"
              disabled={!user?.company}
            >
              {user?.company || "Not Available"}
            </LinkRow>
          </div>
        </div>
      </div>
    </div>
  );
}
