import { INavElement } from "@/shared/types/navElement.interface";
import Link from "next/link";
import "./navPanel.css";
import Image from "next/image";

interface Props {
    navItems: INavElement[];
}

export function NavPanel({ navItems }: Props) {
    return (
        <nav className="border-b-1 border-white w-full items-center gap-6 flex justify-end content-center bg-black h-14 pr-10">
            <Image className="mr-auto ml-10" 
            src={""} alt="лого" width={50} height={50} />
            {navItems.map((navElement) => {
                return (
                    <Link
                        className="navBtn duration-200 box-border px-4 py-1 text-white transition hover:-translate-y-1/20 active:opacity-80"
                        key={navElement.text}
                        href={navElement.url}>
                        {navElement.text}
                    </Link>
                );
            })}
        </nav>
    );
}
