import Link from "next/link";

type Props = {
    href: string;
    variant?: "primary" | "secondary";
    children: React.ReactNode;
};

const styles = {
    primary: "border-transparent bg-slate-900 text-white hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-100 dark:hover:text-slate-900",
    secondary: "border-slate-300 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
}

export default function Linkbutton({
    href,
    variant = "primary",
    children,
} : Props) {
    return (
        <Link href={href} className={`rounded-2xl border px-7 py-3.5 text-sm font-medium transition ${styles[variant]}`}>
            {children}
        </Link>
    )
}