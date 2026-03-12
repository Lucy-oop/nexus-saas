import React from "react";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export default function Card({
    children,
    className = "",
     ...props}
 : CardProps) {
    return (
        <div className={`rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-xl text-slate-950 shadow-sm dark:border-white/10 dark:bg-black/40 dark:text-slate-50  ${className}`}
        {...props}>
            {children}
        </div>
    )
}