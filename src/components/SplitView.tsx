// src/components/SplitView.tsx
import { useRef } from "react";
import type { SplitNode, LayoutNode as LayoutType } from "../types/layout";
import LayoutNode from "./LayoutNode";

interface Props {
    node: SplitNode;
    updateLayout: (n: LayoutType) => void;
    onDelete?: () => void;
}

export default function SplitView({ node, updateLayout, onDelete }: Props) {
    const containerRef = useRef<HTMLDivElement | null>(null);

    const handleResize = (e: MouseEvent, index: number) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const total = node.direction === "vertical" ? rect.width : rect.height;

        const pos =
            node.direction === "vertical"
                ? e.clientX - rect.left
                : e.clientY - rect.top;

        const newSizes = [...node.sizes];
        newSizes[index] = Math.max(10, (pos / total) * 100);
        newSizes[index + 1] = 100 - newSizes[index];

        updateLayout({ ...node, sizes: newSizes });
    };

    const handleDeleteChild = (index: number) => {
        const newChildren = [...node.children];
        const newSizes = [...node.sizes];
        
        // Remove the child and its size
        newChildren.splice(index, 1);
        const removedSize = newSizes.splice(index, 1)[0];
        
        // If there's a next child, add the removed size to it
        if (index < newSizes.length) {
            newSizes[index] += removedSize;
        } else if (index > 0) {
            // If it was the last child, add to the previous one
            newSizes[index - 1] += removedSize;
        }

        if (newChildren.length === 1 && onDelete) {
            // If only one child left, replace this split with the child
            onDelete();
        } else {
            updateLayout({
                ...node,
                children: newChildren,
                sizes: newSizes,
            });
        }
    };

    return (
        <div
            ref={containerRef}
            className={`flex w-full h-full ${node.direction === "vertical" ? "flex-row" : "flex-col"}`}
        >
            {node.children.map((child, i) => (
                <div 
                    key={i} 
                    style={{ 
                        [node.direction === "vertical" ? "width" : "height"]: `${node.sizes[i]}%` 
                    }}
                    className="relative group"
                >
                    <LayoutNode
                        node={child}
                        updateLayout={(updatedChild) => {
                            const newChildren = [...node.children];
                            newChildren[i] = updatedChild;
                            updateLayout({ ...node, children: newChildren });
                        }}
                        onDelete={() => handleDeleteChild(i)}
                        isRoot={false}
                    />
                    
                    {node.children.length > 1 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteChild(i);
                            }}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity z-10"
                            title="Delete panel"
                        >
                            ×
                        </button>
                    )}

                    {i !== node.children.length - 1 && (
                        <div
                            onMouseDown={() => {
                                window.onmousemove = (ev) => handleResize(ev, i);
                                window.onmouseup = () => (window.onmousemove = null);
                            }}
                            className={`absolute ${node.direction === "vertical"
                                ? "right-0 top-0 h-full w-1 cursor-col-resize hover:bg-blue-400"
                                : "bottom-0 left-0 w-full h-1 cursor-row-resize hover:bg-blue-400"
                                } bg-gray-200 transition-colors`}
                        />
                    )}
                </div>
            ))}
        </div>
    );
}