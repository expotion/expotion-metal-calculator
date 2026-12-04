import { type ReactNode } from "react";
interface IsolatedRootProps {
    children: ReactNode;
    styles?: string;
    /** Keys are exposed to descendants as --emc-<key>. */
    cssVars?: Record<string, string>;
    fallback?: ReactNode;
}
export declare function IsolatedRoot({ children, styles, cssVars, fallback }: IsolatedRootProps): import("react").JSX.Element;
export {};
