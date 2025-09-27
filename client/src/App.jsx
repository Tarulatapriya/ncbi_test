import { useState } from "react";
import axios from "axios";
import './App.css'; // Assuming there's an App.css in client/src

function App() {
  const [organism, setOrganism] = useState(""); // No default organism
  const [assemblies, setAssemblies] = useState(null);

  const fetchAssemblies = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/assemblies?organism=${organism}`);
      setAssemblies(res.data);
    } catch (error) {
      console.error("Error fetching assemblies:", error);
      setAssemblies({ error: error.message });
    }
  };

  return (
    <div className="container mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">NCBI Assembly Viewer</h1>

      <div className="flex justify-center items-center mb-8">
        <input
          type="text"
          value={organism}
          onChange={e => setOrganism(e.target.value)}
          placeholder="Enter organism name (e.g., SARS-CoV-2)"
          className="border border-gray-300 p-3 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
        />
        <button
          onClick={fetchAssemblies}
          className="bg-blue-600 text-white p-3 rounded-r-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Fetch Assemblies
        </button>
      </div>

      {assemblies && assemblies.result && (
        <div className="mt-8 bg-white shadow-md rounded-lg overflow-hidden">
          <h2 className="text-2xl font-semibold text-gray-700 p-4 border-b border-gray-200">Assemblies</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assembly Accession</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Organism</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Coverage</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NCBI Link</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assemblies.result.uids.map((uid, index) => {
                  const assembly = assemblies.result[uid];
                  return (
                    <tr key={uid} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{assembly.assemblyaccession}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assembly.organism}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assembly.coverage}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:text-blue-800">
                        <a
                          href={`https://www.ncbi.nlm.nih.gov/assembly/${uid}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View on NCBI
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {assemblies && assemblies.error && (
        <div className="mt-5 text-red-500">
          Error: {assemblies.error}
        </div>
      )}
    </div>
  );
}

export default App;
