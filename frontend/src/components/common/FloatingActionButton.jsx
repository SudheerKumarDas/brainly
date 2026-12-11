
function FloatingActionButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-6 right-6 z-50
        w-14 h-14
        flex items-center justify-center
        rounded-full
        bg-gray-600 hover:bg-gray-700
        text-white text-3xl
        shadow-lg transition duration-200
      "
    >
      +
    </button>
  );
}

export default FloatingActionButton;
