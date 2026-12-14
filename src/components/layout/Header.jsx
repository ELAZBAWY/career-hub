"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronDown, LogIn, LogOut, Menu, X, User } from "lucide-react";
import { Button } from "../ui/button";
import { auth, onAuthStateChanged, signOut } from "@/lib/firebase/auth";
import { getUserProfile } from "@/lib/firebase/firestore";
import { supabase } from "@/lib/supabase/client";
import Image from "next/image";

const LINKS = [
  { name: "Home", href: "/home" },
  { name: "Jobs", href: "/jobs" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Candidate Profile", href: "/profile" },
];

const DEFAULT_AVATAR = "/Images/user.png";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    if (["/login", "/register"].includes(pathname)) return undefined;

    let active = true;
    const loadProfile = async (currentUser) => {
      if (!currentUser) {
        if (active) {
          setProfile(null);
          setAvatarUrl("");
        }
        return;
      }

      try {
        const data = await getUserProfile(currentUser.uid);
        if (!active) return;
        setProfile(data);
        const photoPath = data?.personalContact?.photoPath;
        if (!photoPath) {
          setAvatarUrl("");
          return;
        }
        const { data: signed, error } = await supabase.storage.from("avatars").createSignedUrl(photoPath, 60 * 60);
        if (!error && active) setAvatarUrl(signed?.signedUrl || "");
      } catch {
        if (active) setProfile(null);
      }
    };

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (active) setUser(currentUser);
      await loadProfile(currentUser);
      if (active) setLoading(false);
    });
    const refreshProfile = () => loadProfile(auth.currentUser);
    window.addEventListener("careerhub:profile-updated", refreshProfile);

    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("careerhub:profile-updated", refreshProfile);
    };
  }, [pathname]);

  useEffect(() => {
    const closeAccountMenu = (event) => {
      if (!menuRef.current?.contains(event.target)) setAccountOpen(false);
    };
    document.addEventListener("mousedown", closeAccountMenu);
    return () => document.removeEventListener("mousedown", closeAccountMenu);
  }, []);

  if (["/login", "/register"].includes(pathname)) return null;

  const displayName = profile?.personalContact?.firstName || user?.displayName || user?.email?.split("@")[0] || "Candidate";
  const handleLogout = async () => {
    setLogoutError("");
    try {
      await signOut(auth);
      setUser(null);
      setProfile(null);
      setAvatarUrl("");
      setAccountOpen(false);
      setMobileOpen(false);
      router.push("/login");
    } catch {
      setLogoutError("Unable to log out. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C7C4D8] bg-background/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/home"
          className="flex shrink-0 items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <Image width={30} height={30} src="/Images/careerhub_platform_icon.png" />
          <span className="text-xl font-bold text-heading sm:text-2xl">
            CareerHub
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label="Main navigation"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-2 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button ${pathname === link.href ? "text-button" : "text-content hover:text-button"}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2" ref={menuRef}>
          {loading ? (
            <span className="h-9 w-20 animate-pulse rounded-lg bg-gray-100" />
          ) : user ? (
            <div className="relative">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setAccountOpen((open) => !open)}
                aria-expanded={accountOpen}
                aria-label="Open account menu"
                className="flex h-10 items-center gap-2 rounded-xl px-2 text-heading hover:bg-gray-100"
              >
                <img
                  src={avatarUrl || DEFAULT_AVATAR}
                  alt="Your profile"
                  onError={(event) => {
                    event.currentTarget.src = DEFAULT_AVATAR;
                    if (avatarUrl !== DEFAULT_AVATAR)
                      setAvatarUrl(DEFAULT_AVATAR);
                  }}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="hidden max-w-28 truncate text-xs font-semibold sm:block">
                  {displayName}
                </span>
                <ChevronDown size={14} />
              </Button>
              {accountOpen && (
                <div className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                  <Link
                    href="/profile"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-heading hover:bg-gray-50"
                  >
                    <User size={15} /> Candidate Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                  {logoutError && (
                    <p className="px-3 py-2 text-xs text-red-600">
                      {logoutError}
                    </p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="rounded-lg px-3 py-2 text-sm font-semibold text-content hover:text-button"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-1.5 rounded-lg bg-button px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
              >
                <LogIn size={15} /> Register
              </Link>
            </div>
          )}

          <Button
            type="button"
            variant="ghost"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="h-10 w-10 p-0 lg:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-gray-100 bg-white px-4 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm font-semibold ${pathname === link.href ? "bg-indigo-50 text-button" : "text-content hover:bg-gray-50"}`}
              >
                {link.name}
              </Link>
            ))}
            {!user && !loading && (
              <div className="mt-2 flex gap-2 border-t border-gray-100 pt-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg border border-gray-200 px-3 py-3 text-center text-sm font-semibold text-heading"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg bg-button px-3 py-3 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex items-center gap-2 border-t border-gray-100 px-3 py-3 text-left text-sm font-semibold text-red-600"
              >
                <LogOut size={15} /> Logout
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
