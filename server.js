// Genome Explorer Server
import { readFileSync, existsSync } from 'fs';
import { snpDatabase, categories } from './snp-database.js';

const PORT = 3000;

// Load genome data
let genomeData = null;
const GENOME_FILE = './genome-data.json';

if (existsSync(GENOME_FILE)) {
  console.log('Loading genome data...');
  genomeData = JSON.parse(readFileSync(GENOME_FILE, 'utf-8'));
  console.log(`Loaded ${genomeData.metadata.totalSnps.toLocaleString()} SNPs`);
} else {
  console.log('Genome data not found. Run: bun run parse');
}

// Serve the application
const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    // CORS headers
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };

    if (req.method === 'OPTIONS') {
      return new Response(null, { headers });
    }

    // API Routes
    if (path === '/api/stats') {
      if (!genomeData) {
        return Response.json({ error: 'Genome data not loaded' }, { status: 500, headers });
      }
      return Response.json({
        totalSnps: genomeData.metadata.totalSnps,
        chromosomes: genomeData.metadata.chromosomes,
        knownSnps: Object.keys(genomeData.knownSnps).length,
        categories: categories
      }, { headers });
    }

    if (path === '/api/known-snps') {
      if (!genomeData) {
        return Response.json({ error: 'Genome data not loaded' }, { status: 500, headers });
      }

      const category = url.searchParams.get('category');
      let snps = Object.entries(genomeData.knownSnps).map(([rsid, data]) => ({
        rsid,
        ...data
      }));

      if (category && category !== 'all') {
        snps = snps.filter(s => s.category === category);
      }

      return Response.json(snps, { headers });
    }

    if (path === '/api/search') {
      if (!genomeData) {
        return Response.json({ error: 'Genome data not loaded' }, { status: 500, headers });
      }

      const query = url.searchParams.get('q')?.toLowerCase() || '';
      const limit = parseInt(url.searchParams.get('limit') || '100');

      if (!query) {
        return Response.json([], { headers });
      }

      const results = [];

      // Search by rsid
      for (const [rsid, data] of Object.entries(genomeData.snps)) {
        if (rsid.toLowerCase().includes(query)) {
          const known = genomeData.knownSnps[rsid];
          results.push({
            rsid,
            ...data,
            known: known || null
          });
          if (results.length >= limit) break;
        }
      }

      return Response.json(results, { headers });
    }

    if (path === '/api/snp') {
      if (!genomeData) {
        return Response.json({ error: 'Genome data not loaded' }, { status: 500, headers });
      }

      const rsid = url.searchParams.get('rsid');
      if (!rsid) {
        return Response.json({ error: 'rsid required' }, { status: 400, headers });
      }

      const snp = genomeData.snps[rsid];
      if (!snp) {
        return Response.json({ error: 'SNP not found' }, { status: 404, headers });
      }

      const known = genomeData.knownSnps[rsid] || snpDatabase[rsid] || null;

      return Response.json({
        rsid,
        ...snp,
        known
      }, { headers });
    }

    if (path === '/api/chromosome') {
      if (!genomeData) {
        return Response.json({ error: 'Genome data not loaded' }, { status: 500, headers });
      }

      const chr = url.searchParams.get('chr');
      const start = parseInt(url.searchParams.get('start') || '0');
      const end = parseInt(url.searchParams.get('end') || '999999999');
      const limit = parseInt(url.searchParams.get('limit') || '1000');

      if (!chr) {
        return Response.json({ error: 'chr required' }, { status: 400, headers });
      }

      const chrData = genomeData.byChromosome[chr];
      if (!chrData) {
        return Response.json({ error: 'Chromosome not found' }, { status: 404, headers });
      }

      const filtered = chrData
        .filter(s => s.pos >= start && s.pos <= end)
        .slice(0, limit)
        .map(s => ({
          ...s,
          known: genomeData.knownSnps[s.rsid] || null
        }));

      return Response.json({
        chromosome: chr,
        total: chrData.length,
        returned: filtered.length,
        snps: filtered
      }, { headers });
    }

    if (path === '/api/lookup-batch') {
      if (!genomeData) {
        return Response.json({ error: 'Genome data not loaded' }, { status: 500, headers });
      }

      const rsids = url.searchParams.get('rsids')?.split(',') || [];
      const results = {};

      for (const rsid of rsids) {
        const snp = genomeData.snps[rsid];
        if (snp) {
          results[rsid] = {
            ...snp,
            known: genomeData.knownSnps[rsid] || snpDatabase[rsid] || null
          };
        }
      }

      return Response.json(results, { headers });
    }

    if (path === '/api/snp-database') {
      return Response.json({
        snps: snpDatabase,
        categories
      }, { headers });
    }

    // Serve static files
    if (path === '/' || path === '/index.html') {
      const html = readFileSync('./index.html', 'utf-8');
      return new Response(html, {
        headers: { ...headers, 'Content-Type': 'text/html' }
      });
    }

    return new Response('Not Found', { status: 404, headers });
  }
});

console.log(`
========================================
   Genome Explorer Server Running
========================================
   URL: http://localhost:${PORT}
========================================
`);
