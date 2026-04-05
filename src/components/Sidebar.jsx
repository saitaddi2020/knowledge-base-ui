const Sidebar = () => {
  return (
    <div className="w-64 bg-white border-r px-6 py-6 text-sm">
      <p className="text-gray-400 mb-4 text-xs">MY PROJECTS</p>
      <ul className="space-y-3">
        <li>Agents</li>
        <li>AI Models</li>
        <li>Library</li>
      </ul>

      <p className="text-gray-400 mt-6 mb-4 text-xs">ORCHESTRATOR</p>
      <ul className="space-y-3">
        <li>Published</li>
        <li>Machines</li>
        <li>Queues</li>
        <li>Triggers</li>
        <li>Jobs</li>
        <li>Executions</li>
        <li>Vault</li>
        <li className="bg-indigo-100 text-primary px-3 py-2 rounded-md font-medium">
          Knowledge Base
        </li>
        <li>Key Store</li>
      </ul>

      <p className="text-gray-400 mb-4 text-xs">ADMIN</p>
      <ul className="space-y-3">
        <li>Tenant</li>
        <li>Integrations</li>
      </ul>
    </div>
  );
};

export default Sidebar;