export declare const NO_SIZE_SWITCH: Set<string>;
export declare function sizesOf(component: { name: string; title: string; example: string; props: { name: string; type: string; default?: string }[] }): { sizes: string[]; defaultSize: string } | null;
export declare function withSize(example: string, tag: string, size: string): string;
