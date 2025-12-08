interface Props {
    x: number;
    y: number;
    onVertical: () => void;
    onHorizontal: () => void;
    close: () => void;
}

export default function ContextMenu({ x, y, onVertical, onHorizontal, close }: Props) {
    return (
        <div
            className="fixed bg-white shadow-lg border rounded w-40 z-50"
            style={{ top: y, left: x }}
            onMouseLeave={close}
        >
            <button className="block w-full p-2 hover:bg-gray-100" onClick={onVertical}>
                Split Vertical
            </button>
            <button className="block w-full p-2 hover:bg-gray-100" onClick={onHorizontal}>
                Split Horizontal
            </button>
        </div>
    );
}
