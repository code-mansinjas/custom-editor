import type { LayoutNode as LayoutType } from "../types/layout";
import SplitView from "./SplitView";
import ContainerView from "./ContainerView";

interface Props {
    node: LayoutType;
    updateLayout: (n: LayoutType) => void;
}

export default function LayoutNode({ node, updateLayout }: Props) {
    if (node.type === "split") {
        return <SplitView node={node} updateLayout={updateLayout} />;
    }
    return <ContainerView node={node} updateLayout={updateLayout} />;
}
