// src/components/DraggableItem.tsx
import type { DragEvent } from "react";

interface DraggableItemProps {
    type: "text" | "image";
    onDragStart: (e: DragEvent<HTMLDivElement>, type: string) => void;
}

export default function DraggableItem({ type, onDragStart }: DraggableItemProps) {
    return (
        <div
            draggable
            onDragStart={(e) => onDragStart(e, type)}
            className="p-4 m-2 border rounded-lg bg-white shadow-sm cursor-move hover:bg-gray-50 transition-colors"
        >
            {type === "text" ? (
                <div className="flex items-center">
                    <span className="text-lg mr-2">T</span>
                    <span>Text</span>
                </div>
            ) : (
                <div className="flex items-center">
                    <span className="text-lg mr-2">🖼️</span>
                    <span>Image</span>
                </div>
            )}
        </div>
    );
}