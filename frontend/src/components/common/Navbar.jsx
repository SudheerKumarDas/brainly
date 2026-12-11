function Navbar() {
  return (
    <header
      className="
        h-20 w-full
        flex items-center justify-between
        px-8
        border-b border-gray-700
      "
    >
      <h1 className="text-3xl font-medium">
        Brainly
      </h1>

      <button className="text-xl hover:text-white transition-colors cursor-pointer">
        Logout
      </button>
    </header>
  );
}

export default Navbar;

