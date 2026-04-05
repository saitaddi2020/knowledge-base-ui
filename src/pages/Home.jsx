import { useState } from "react";
import Card from "../components/Card";
import Drawer from "../components/Drawer";

const Home = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6 bg-gray-50 flex-1 overflow-auto">
      <div className="flex justify-between mb-6">
        <h2 className="text-xl font-semibold">Knowledge Base</h2>
<div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-200 px-4 py-2 rounded-md text-sm w-64 
      focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button
          onClick={() => setOpen(true)}
          className="bg-primary text-white px-4 py-2 rounded"
        >
          + Create New
        </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {Array(6).fill().map((_, i) => (
          <Card key={i} />
        ))}
      </div>

      <Drawer open={open} setOpen={setOpen} />
    </div>
  );
};

export default Home;