import { SVGProps } from "react";

const ArrowIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        width="1em"
        height="1em"
        viewBox="-77 0 512 512"
        {...props}
    >
        <path fill="currentColor" d="m98 460-34-34 163-164L64 98l34-34 196 198L98 460Z" />
    </svg>
);

export default ArrowIcon;
