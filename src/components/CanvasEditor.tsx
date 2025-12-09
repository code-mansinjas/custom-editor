// src/components/CanvasEditor.tsx
import { useState } from "react";
import LayoutNode from "./LayoutNode";
import type { LayoutNode as LayoutType } from "../types/layout";
import DraggableItem from "./DraggableItem";

export default function CanvasEditor() {
    const [layout, setLayout] = useState<LayoutType>({
        type: "container",
        id: "root",
    });

    const handleDragStart = (e: React.DragEvent, type: string) => {
        e.dataTransfer.setData("type", type);
    };

    return (
        <div className="flex h-screen w-[100vw]">
            <div className="w-48 p-4 bg-gray-100 border-r">
                <h3 className="font-semibold mb-4">Elements</h3>
                <DraggableItem type="text" onDragStart={handleDragStart} />
                <DraggableItem type="image" onDragStart={handleDragStart} />
            </div>
            <div className="flex-1 p-8 bg-gray-50">
                <div className="w-full h-full border shadow-xl rounded-lg bg-white overflow-hidden">
                    <LayoutNode 
                        node={layout} 
                        updateLayout={setLayout} 
                        isRoot={true}
                    />
                </div>
            </div>
        </div>
    );
}