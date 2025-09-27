import { useState } from "react";
import axios from "axios";

function App() {
  const [organism, setOrganism] = useState("SARS-CoV-2");
  const [assemblies, setAssemblies] = useState(null);

  const fetchAssemblies = async () => {
    const res = await axios.get(`http://localhost:5000/assemblies?organism=${organism}`);
    setAssemblies(res.data);
  };

  return (
    <div className="p-5">
      <h1>NCBI Assembly Viewer</h1>
      <input
        type="text"
        value={organism}
        onChange={e => setOrganism(e.target.value)}
        placeholder="Enter organism name"
        className="border p-2 mr-2"
      />
      <button onClick={fetchAssemblies} className="bg-blue-500 text-white p-2 rounded">
        Fetch Assemblies
      </button>

      {assemblies && assemblies.result && (
        <div className="mt-5">
          <h2>Assemblies</h2>
          <table className="border-collapse border border-gray-400">
            <thead>
              <tr>
                <th className="border p-2">Assembly Accession</th>
                <th className="border p-2">Organism</th>
                <th className="border p-2">Coverage</th>
                <th className="border p-2">FTP Link</th>
              </tr>
            </thead>
            <tbody>
              {assemblies.result.uids.map(uid => {
                const assembly = assemblies.result[uid];
                return (
                  <tr key={uid}>
                    <td className="border p-2">{assembly.assemblyaccession}</td>
                    <td className="border p-2">{assembly.organism}</td>
                    <td className="border p-2">{assembly.coverage}</td>
                    <td className="border p-2">
                      <a href={assembly.ftppath_genbank} target="_blank" className="text-blue-600">
                        Download
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
