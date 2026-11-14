import Link from "next/link";
import { buttonVariants } from "./button";
import { cn } from "@/lib/utils";

type Props = {
    children: React.ReactNode;
    className?: string;
};

export default function ContactLink({
  children = "Contact me",
  className,
}: Props) {
  return (
    <Link
      href="/#contacts"
      className={cn(
        buttonVariants({ variant: "link" }),
        "h-auto p-0 text-base",
        className
      )}
    >
      {children}
    </Link>
  );
}