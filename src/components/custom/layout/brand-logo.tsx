import type { ComponentProps } from "react";

export function BrandLogo({ className = "", style, ...props }: ComponentProps<"span">) {
    return (
        <span
            aria-hidden="true"
            {...props}
            className={`inline-block shrink-0 bg-current ${className}`}
            style={{
                maskImage: 'url("/Logo%20v2.svg")',
                maskSize: "contain",
                maskPosition: "center",
                maskRepeat: "no-repeat",
                ...style,
            }}
        />
    );
}
