"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { BookOpen, Menu } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function AppNavbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "All Books", href: "/books" },
    ...(session ? [{ label: "My Profile", href: "/profile" }] : []),
  ];

  const handleLogout = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  return (
    <div className="navbar bg-base-100 shadow-sm border-b border-base-200">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost sm:hidden">
            <Menu size={24} />
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={pathname === item.href ? "active" : ""}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost text-xl gap-2">
          <BookOpen className="text-primary" />
          <span className="font-bold">Mango Library</span>
        </Link>
      </div>

      <div className="navbar-center hidden sm:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={pathname === item.href ? "active font-medium" : "font-medium"}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end">
        {session ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border border-base-300">
              <div className="w-10 rounded-full">
                <img alt={session.user.name} src={session.user.image || `https://ui-avatars.com/api/?name=${session.user.name}`} />
              </div>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 border border-base-200">
              <li className="px-4 py-2 border-b border-base-200 mb-2">
                <p className="font-bold">Signed in as</p>
                <p className="text-sm truncate">{session.user.email}</p>
              </li>
              <li><Link href="/profile">My Profile</Link></li>
              <li><button className="text-error" onClick={handleLogout}>Logout</button></li>
            </ul>
          </div>
        ) : (
          <Link href="/login" className="btn btn-primary">Login</Link>
        )}
      </div>
    </div>
  );
}
