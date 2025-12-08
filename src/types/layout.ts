export type ContainerNode = {
    type: "container";
    id: string;
};

export type SplitNode = {
    type: "split";
    direction: "vertical" | "horizontal";
    sizes: number[];
    children: LayoutNode[];
};

export type LayoutNode = ContainerNode | SplitNode;

