// src/components/ContextMenu.tsx
interface Props {
    x: number;
    y: number;
    onVertical: () => void;
    onHorizontal: () => void;
    onDelete?: (e: React.MouseEvent) => void;
    close: () => void;
}

export default function ContextMenu({ x, y, onVertical, onHorizontal, onDelete, close }: Props) {
    const handleClick = (handler: () => void) => {
        handler();
        close();
    };

    return (
        <div
            className="fixed bg-white shadow-lg border rounded w-40 z-50"
            style={{ top: y, left: x }}
            onMouseLeave={close}
        >
            <button 
                className="block w-full p-2 hover:bg-gray-100 text-left"
                onClick={(e) => handleClick(onVertical)}
            >
                Split Vertical
            </button>
            <button 
                className="block w-full p-2 hover:bg-gray-100 text-left"
                onClick={(e) => handleClick(onHorizontal)}
            >
                Split Horizontal
            </button>
            {onDelete && (
                <button 
                    className="block w-full p-2 text-red-600 hover:bg-red-50 text-left"
                    onClick={(e) => handleClick(onDelete)}
                >
                    Delete Container
                </button>
            )}
        </div>
    );
}