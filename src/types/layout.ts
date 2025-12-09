// src/types/layout.ts
export type TextContent = {
    type: "text";
    id: string;
    text: string;
};

export type ImageContent = {
    type: "image";
    id: string;
    src: string;
    alt?: string;
};

export type ContentNode = TextContent | ImageContent;

export type ContainerNode = {
    type: "container";
    id: string;
    content?: ContentNode;
};

export type SplitNode = {
    type: "split";
    direction: "vertical" | "horizontal";
    sizes: number[];
    children: LayoutNode[];
};

export type LayoutNode = ContainerNode | SplitNode;