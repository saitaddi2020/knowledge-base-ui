const Drawer = ({ open, setOpen }) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-[420px] bg-white shadow-xl 
      transform transition-transform duration-300 
      ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="p-6 flex flex-col h-full">

        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg">
            Create New Knowledge Base
          </h2>
          <button onClick={() => setOpen(false)}>✕</button>
        </div>

        <p className="text-sm text-gray-500 mb-5">
          Best for quick answers from documents, websites and text files.
        </p>

        <div className="flex-1 overflow-auto">

          <label className="text-xs text-gray-500">Name</label>
          <input
            className="w-full border p-2 rounded mb-3 mt-1"
            placeholder="Enter name"
          />

          <label className="text-xs text-gray-500">Description</label>
          <textarea
            className="w-full border p-2 rounded mb-3 mt-1"
            placeholder="Enter description"
          />

          <label className="text-xs text-gray-500">Vector Store</label>
          <select className="w-full border p-2 rounded mb-3 mt-1">
            <option>Qdrant</option>
            <option>Pinecone</option>
            <option>Weaviate</option>
          </select>

          <label className="text-xs text-gray-500">Embedding Model</label>
          <select className="w-full border p-2 rounded mb-3 mt-1">
            <option>text-embedding-ada-002</option>
            <option>all-MiniLM-L6-v2</option>
            <option>bge-small</option>
          </select>

        </div>

        <button className="w-full bg-primary text-white py-2 rounded mt-4">
          Create
        </button>

      </div>
    </div>
  );
};

export default Drawer;