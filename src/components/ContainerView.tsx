import { useState } from "react";
import type { ContainerNode, LayoutNode as LayoutType } from "../types/layout";
import ContextMenu from "./ContextMenu";

interface Props {
    node: ContainerNode;
    updateLayout: (val: LayoutType) => void;
}

export default function ContainerView({ node, updateLayout }: Props) {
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
                { type: "container", id: node.id + "-1" },
                { type: "container", id: node.id + "-2" },
            ],
        });

        setMenu({ ...menu, show: false });
    };

    return (
        <div
            onContextMenu={handleRightClick}
            className="w-full h-full bg-gray-50 border flex items-center justify-center text-gray-600"
        >
            {node.id}

            {menu.show && (
                <ContextMenu
                    x={menu.x}
                    y={menu.y}
                    onVertical={() => addDivider("vertical")}
                    onHorizontal={() => addDivider("horizontal")}
                    close={() => setMenu({ show: false, x: 0, y: 0 })}
                />
            )}
        </div>
    );
}
