type Props = {
    children: React.ReactNode;
}

export default function SectionHeading({ children }: Props) {
    return (
        <div className="inline-block">
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100">
                {children}
            </h2>
            <div className="mt-2 flex flex-col gap-1.5">
                <span className="h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-100" />
                <span className="ml-8 h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-100" />
            </div>
        </div>
    )
}