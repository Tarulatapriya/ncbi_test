import express from 'express';
import axios from 'axios';
import cors from 'cors';
const app = express();
const PORT = 5000;

import path from 'path';

app.use(cors());
app.use(express.static('client/dist')); // Serve static files from the React app

app.get('/assemblies', async (req, res) => {
    const organism = req.query.organism || "SARS-CoV-2";
    try {
        // Step 1: ESearch to get UIDs
        const esearchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=assembly&term=${encodeURIComponent(organism)}[Organism]&retmax=10&retmode=json`;
        const searchResp = await axios.get(esearchUrl);
        const ids = searchResp.data.esearchresult.idlist.join(",");
        if (!ids) return res.json({error: "No assemblies found"});

        // Step 2: ESummary to get assembly details
        const esummaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=assembly&id=${ids}&retmode=json`;
        const summaryResp = await axios.get(esummaryUrl);

        res.json(summaryResp.data);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
}); // Closing brace for app.get('/assemblies')

// All other GET requests not handled before will return our React app
app.get('/*', (req, res) => {
  res.sendFile(path.resolve('client', 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
