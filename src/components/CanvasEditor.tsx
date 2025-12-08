import { useState } from "react";
import LayoutNode from "./LayoutNode";
import type { LayoutNode as LayoutType } from "../types/layout";

export default function CanvasEditor() {
    const [layout, setLayout] = useState<LayoutType>({
        type: "container",
        id: "root",
    });

    return (
        <div className="w-[90vw] h-[90vh] border shadow-xl rounded-lg bg-white overflow-hidden">
            <LayoutNode node={layout} updateLayout={setLayout} />
        </div>
    );
}
