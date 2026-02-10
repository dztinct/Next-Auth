"use client"

import codingInFlowLogo from "@/assets/coding_in_flow_logo.jpg";
import { ModeToggle } from "@/components/mode-toggle";
import { UserDropdown } from "@/components/user-dropdown";
import { User } from "@/lib/auth";
import Image from "next/image";
import Link from "next/link";


export function NavbarClient({user}: {user?: User}) {

  return (
    <header className="bg-background border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold"
        >
          <Image
            src={codingInFlowLogo}
            alt="Coding in Flow logo"
            width={32}
            height={32}
            className="border-muted rounded-full border"
          />
          Better-Auth Tutorial
        </Link>
        <div className="flex items-center gap-2">
          <ModeToggle />
            {user ? 
            <UserDropdown user={user}/>
            :
            <Link
              href="/sign-in"
              className="text-gray-600 border-1 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Sign In
            </Link>}

        </div>
      </div>
    </header>
  );
}
