// src/components/LayoutNode.tsx
import type { LayoutNode as LayoutType } from "../types/layout";
import SplitView from "./SplitView";
import ContainerView from "./ContainerView";

interface Props {
    node: LayoutType;
    updateLayout: (n: LayoutType) => void;
    onDelete?: () => void;
    isRoot?: boolean;
}

export default function LayoutNode({ node, updateLayout, onDelete, isRoot = false }: Props) {
    if (node.type === "split") {
        return (
            <SplitView 
                node={node} 
                updateLayout={updateLayout} 
                onDelete={onDelete} 
            />
        );
    }
    return (
        <ContainerView 
            node={node} 
            updateLayout={updateLayout} 
            onDelete={onDelete}
            isRoot={isRoot}
        />
    );
}