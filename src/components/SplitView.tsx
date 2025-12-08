import { useRef } from "react";
import type { SplitNode, LayoutNode as LayoutType } from "../types/layout";
import LayoutNode from "./LayoutNode";

interface Props {
    node: SplitNode;
    updateLayout: (n: LayoutType) => void;
}

export default function SplitView({ node, updateLayout }: Props) {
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

    return (
        <div
            ref={containerRef}
            className={`flex w-full h-full ${node.direction === "vertical" ? "flex-row" : "flex-col"
                }`}
        >
            {node.children.map((child, i) => (
                <div key={i} style={{ flexBasis: `${node.sizes[i]}%` }} className="relative">
                    <LayoutNode
                        node={child}
                        updateLayout={(updatedChild) => {
                            const newChildren = [...node.children];
                            newChildren[i] = updatedChild;
                            updateLayout({ ...node, children: newChildren });
                        }}
                    />

                    {i !== node.children.length - 1 && (
                        <div
                            onMouseDown={() => {
                                window.onmousemove = (ev) => handleResize(ev, i);
                                window.onmouseup = () => (window.onmousemove = null);
                            }}
                            className={`absolute ${node.direction === "vertical"
                                ? "right-0 top-0 h-full w-1 cursor-col-resize"
                                : "bottom-0 left-0 w-full h-1 cursor-row-resize"
                                } bg-gray-400 hover:bg-gray-600`}
                        />
                    )}
                </div>
            ))}
        </div>
    );
}
