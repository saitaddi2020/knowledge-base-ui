const Card = () => {
  return (
    <div className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between">
        <h3 className="font-semibold text-sm">Test</h3>
        <span>⋮</span>
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Lorem Ipsum is simply dummy text.
      </p>

      <p className="text-xs text-gray-400 mt-4 border-t pt-2">
        Created On: 14/07/2025
      </p>
    </div>
  );
};

export default Card;