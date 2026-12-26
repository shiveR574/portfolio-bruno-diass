"use client";
import Image from "next/image";
import logo2 from "../assets/logo2.svg";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowDownToLine } from 'lucide-react';

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Navbartailwind() {
    const pathname = usePathname();

  return (
    <nav className="flex flex-row justify-between items-center py-2 px-6 bg-black/65 border-b border-white/20">
        <Image src="/BD2.png" width={100} height={100} className="w-30 h-15 object-cover" alt="Logo"></Image>
        <div className="flex flex-row gap-8 items-center text-lg font-medium font-mono text-white">
            {links.map(({href, label}) => { 
                const isActive = pathname === href;
                return (
                <Link
                    key={href}
                    href={href}
                    className={`relative flex items-center after:absolute after:left-0 after:-bottom-px after:h-0.5 after:bg-white after:transition-all after:duration-200 hover:after:w-full ${
                isActive ? "after:w-full" : "after:w-0"
              }`}
              >
                    {label}
                </Link>
            );
            })}
        </div>
        <button className="flex flex-row items-center text-lg font-sans font-thin px-5 py-1.5 bg-white/3 text-white rounded-lg border border-white/50 hover:bg-[#181818b4] transition-colors duration-150 cursor-pointer"
            onClick={() => {
                const link = document.createElement("a");
                link.href = "/CVGBrunoDias.pdf";
                link.download = "CVGBrunoDias.pdf";
                link.click();
            }}
            >Resume <ArrowDownToLine size={16} style={{ marginLeft: "8px", color: "lightblue" }} />
            </button>
    </nav>
    );
}