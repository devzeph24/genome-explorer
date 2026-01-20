// Parse 23andMe genome file into optimized JSON format
import { readFileSync, writeFileSync } from 'fs';
import { snpDatabase } from './snp-database.js';

const INPUT_FILE = '/Users/solarium/Downloads/genome_Jesse_Ghansah_v5_Full_20260119040504.txt';
const OUTPUT_FILE = './genome-data.json';

console.log('Parsing 23andMe genome file...');

const content = readFileSync(INPUT_FILE, 'utf-8');
const lines = content.split('\n');

const genomeData = {
  metadata: {
    parsedAt: new Date().toISOString(),
    sourceFile: INPUT_FILE,
    totalSnps: 0,
    chromosomes: {}
  },
  snps: {},           // rsid -> {chr, pos, genotype}
  byChromosome: {},   // chr -> [{rsid, pos, genotype}]
  knownSnps: {}       // rsid -> {gene, category, interpretation, ...}
};

let count = 0;
let skipped = 0;

for (const line of lines) {
  // Skip comments and empty lines
  if (line.startsWith('#') || line.trim() === '') continue;

  const parts = line.split('\t');
  if (parts.length < 4) continue;

  const [rsid, chromosome, position, genotype] = parts;

  // Skip no-calls
  if (genotype === '--' || genotype === '00') {
    skipped++;
    continue;
  }

  const chr = chromosome.toString();
  const pos = parseInt(position, 10);

  // Store in main index
  genomeData.snps[rsid] = {
    chr,
    pos,
    genotype
  };

  // Store by chromosome for browsing
  if (!genomeData.byChromosome[chr]) {
    genomeData.byChromosome[chr] = [];
  }
  genomeData.byChromosome[chr].push({
    rsid,
    pos,
    genotype
  });

  // Track chromosome counts
  if (!genomeData.metadata.chromosomes[chr]) {
    genomeData.metadata.chromosomes[chr] = 0;
  }
  genomeData.metadata.chromosomes[chr]++;

  // Check if this is a known SNP
  if (snpDatabase[rsid]) {
    const info = snpDatabase[rsid];
    genomeData.knownSnps[rsid] = {
      ...info,
      genotype,
      interpretation: info.interpretations[genotype] || 'Unknown genotype'
    };
  }

  count++;
}

genomeData.metadata.totalSnps = count;
genomeData.metadata.skippedNoCalls = skipped;
genomeData.metadata.knownSnpsFound = Object.keys(genomeData.knownSnps).length;

// Sort chromosome data by position
for (const chr of Object.keys(genomeData.byChromosome)) {
  genomeData.byChromosome[chr].sort((a, b) => a.pos - b.pos);
}

console.log(`Parsed ${count.toLocaleString()} SNPs`);
console.log(`Skipped ${skipped.toLocaleString()} no-calls`);
console.log(`Found ${Object.keys(genomeData.knownSnps).length} known SNPs with interpretations`);
console.log(`Chromosomes: ${Object.keys(genomeData.byChromosome).join(', ')}`);

writeFileSync(OUTPUT_FILE, JSON.stringify(genomeData, null, 0));
console.log(`\nSaved to ${OUTPUT_FILE}`);

// Also create a smaller file with just known SNPs for quick access
const knownOnly = {
  metadata: genomeData.metadata,
  knownSnps: genomeData.knownSnps
};
writeFileSync('./known-snps.json', JSON.stringify(knownOnly, null, 2));
console.log('Saved known SNPs to known-snps.json');
