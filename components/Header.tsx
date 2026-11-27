"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { href: "/", label: "Home" },
    { href: "/tips", label: "Study Tips" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="header">
            <h1>Study Smart</h1>
            <nav>
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={pathname === link.href ? "active" : ""}
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>
        </header>
    );
}