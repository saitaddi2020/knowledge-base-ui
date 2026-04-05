const Navbar = () => {
  return (
    <div className="h-16 px-6 flex items-center justify-between 
    bg-gradient-to-r from-[#1E1B4B] to-[#4F46E5] text-white">

      <div className="flex items-center gap-3">

        <span className="font-semibold">Workspace</span>

        <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-md text-sm cursor-pointer">
          Workspace 1
          <span className="text-xs">▼</span>
        </div>

      </div>

      <input
        placeholder="Search..."
        className="bg-white/10 px-4 py-2 rounded-md text-sm outline-none placeholder-white w-72"
      />

      <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-sm font-medium">
        GK
      </div>

    </div>
  );
};

export default Navbar;