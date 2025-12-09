// src/components/ContainerView.tsx
import { useState } from "react";
import type { ContainerNode, LayoutNode as LayoutType } from "../types/layout";
import ContextMenu from "./ContextMenu";

interface Props {
    node: ContainerNode;
    updateLayout: (n: LayoutType) => void;
    onDelete?: () => void;
    isRoot?: boolean;
}

export default function ContainerView({ node, updateLayout, onDelete, isRoot = false }: Props) {
    const [menu, setMenu] = useState<{ show: boolean; x: number; y: number }>({
        show: false,
        x: 0,
        y: 0,
    });

    const handleRightClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setMenu({ show: true, x: e.clientX, y: e.clientY });
    };

    const addDivider = (direction: "vertical" | "horizontal") => {
        updateLayout({
            type: "split",
            direction,
            sizes: [50, 50],
            children: [
                { type: "container", id: `${node.id}-1`, content: node.content },
                { type: "container", id: `${node.id}-2` },
            ],
        });
        setMenu({ ...menu, show: false });
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const type = e.dataTransfer.getData("type");
        if (type === "text") {
            updateLayout({
                ...node,
                content: {
                    type: "text",
                    id: `text-${Date.now()}`,
                    text: "Double click to edit",
                },
            });
        } else if (type === "image") {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";
            input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        updateLayout({
                            ...node,
                            content: {
                                type: "image",
                                id: `img-${Date.now()}`,
                                src: event.target?.result as string,
                                alt: file.name,
                            },
                        });
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleTextEdit = (e: React.MouseEvent) => {
        if (node.content?.type !== "text") return;
        const newText = prompt("Enter text:", node.content.text);
        if (newText !== null) {
            updateLayout({
                ...node,
                content: { ...node.content, text: newText },
            });
        }
    };

    const handleDeleteContent = (e: React.MouseEvent) => {
        e.stopPropagation();
        updateLayout({
            ...node,
            content: undefined
        });
    };

    const handleContainerDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onDelete) {
            onDelete();
        }
    };

    return (
        <div
            className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg p-4 relative group"
            onContextMenu={handleRightClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            {/* Delete container button (only show on non-root containers) */}
            {!isRoot && (
                <button
                    onClick={handleContainerDelete}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    title="Delete container"
                >
                    ×
                </button>
            )}

            {!node.content ? (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                    Drop text or image here
                </div>
            ) : node.content.type === "text" ? (
                <div className="relative group">
                    <div
                        className="w-full h-full p-4 hover:bg-gray-50 rounded cursor-text"
                        onDoubleClick={handleTextEdit}
                    >
                        {node.content.text}
                    </div>
                    <button
                        onClick={handleDeleteContent}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove text"
                    >
                        ×
                    </button>
                </div>
            ) : (
                <div className="relative group w-full h-full">
                    <div className="w-full h-full flex items-center justify-center">
                        <img
                            src={node.content.src}
                            alt={node.content.alt || "Dropped content"}
                            className="max-w-full max-h-full object-contain"
                        />
                    </div>
                    <button
                        onClick={handleDeleteContent}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove image"
                    >
                        ×
                    </button>
                </div>
            )}

            {menu.show && (
                <ContextMenu
                    x={menu.x}
                    y={menu.y}
                    onVertical={() => addDivider("vertical")}
                    onHorizontal={() => addDivider("horizontal")}
                    close={() => setMenu({ show: false, x: 0, y: 0 })}
                    onDelete={!isRoot ? handleContainerDelete : undefined}
                />
            )}
        </div>
    );
}