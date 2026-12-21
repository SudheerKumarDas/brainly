import MemoryForm from "./MemoryForm.jsx";

function AddMemoryModal({ isOpen, onClose, onSubmit, loading, error }) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#111111] shadow-2xl">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">
                    <div>
                        <h2 className="text-xl font-semibold text-white">
                            Create Memory
                        </h2>

                        <p className="mt-1 text-sm text-zinc-500">
                            Save something worth remembering.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                    >
                        ✕
                    </button>
                </div>



                {/* Form */}
                <div className="max-h-[75vh] overflow-y-auto p-6">
                    {error && (
                        <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                            {error}
                        </div>
                    )}
                    <MemoryForm
                        onSubmit={onSubmit}
                        onCancel={onClose}
                        loading={loading}
                    />
                </div>

            </div>
        </div>
    );
}

export default AddMemoryModal;
