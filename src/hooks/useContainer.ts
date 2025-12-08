import { useState } from "react";

export type ContainerType = "vertical" | "horizontal";

export interface ContainerItem {
    id: string;
    type: ContainerType;
}

export const useContainer = () => {
    const [containers, setContainers] = useState<ContainerItem[]>([
        { id: "root", type: "vertical" },
    ]);

    const addContainer = (type: ContainerType) => {
        const newContainer: ContainerItem = {
            id: Date.now().toString(),
            type,
        };
        setContainers((prev) => [...prev, newContainer]);
    };

    return {
        containers,
        addVertical: () => addContainer("vertical"),
        addHorizontal: () => addContainer("horizontal"),
    };
};
