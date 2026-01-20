# Genome Explorer

An interactive web application for exploring 23andMe genetic data locally. Search through 600,000+ SNPs, view interpretations for known genetic variants, and browse your genome by chromosome.

![Genome Explorer](https://img.shields.io/badge/SNPs-631%2C000%2B-blue)
![Bun](https://img.shields.io/badge/Bun-1.0%2B-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Dashboard** - Overview stats, quick SNP lookup, and key genetic insights
- **Search** - Instantly search through 600,000+ SNPs by rsID
- **Known SNPs** - Browse 54+ curated SNPs with interpretations across 37 categories
- **Chromosome Browser** - Navigate SNPs by chromosome with pagination
- **SNP Detail Modal** - Click any SNP for full details + links to SNPedia, dbSNP, Ensembl

## Categories Covered

- Physical traits (eye color, hair, skin, earwax, height, baldness)
- Athletic performance (muscle type, endurance)
- Metabolism (caffeine, lactose, alcohol, vitamins)
- Brain & cognition (COMT, memory, sleep chronotype, empathy)
- Health risks (heart disease, diabetes, Alzheimer's, celiac)
- Drug metabolism (CYP2C19, CYP2C9, statins, opioids)
- And more...

## Installation

### Prerequisites

- [Bun](https://bun.sh/) (v1.0 or higher)
- A 23andMe raw data file (download from 23andMe > Settings > Download Your Data)

### Setup

```bash
# Clone the repo
git clone https://github.com/yourusername/genome-explorer.git
cd genome-explorer

# Place your 23andMe file in the project directory
# Edit parse-genome.js to point to your file path

# Parse your genome data
bun run parse

# Start the server
bun run start
```

Open http://localhost:3000 in your browser.

## Usage

### Parsing Your Genome

Edit `parse-genome.js` and update the `INPUT_FILE` path to your 23andMe file:

```javascript
const INPUT_FILE = '/path/to/your/genome_file.txt';
```

Then run:

```bash
bun run parse
```

This creates:
- `genome-data.json` - Full genome data (not committed to git)
- `known-snps.json` - Your interpreted SNPs (not committed to git)

### Running the Server

```bash
bun run start
```

The server runs on port 3000 by default.

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/stats` | Genome statistics |
| `GET /api/search?q=rs123` | Search SNPs by rsID |
| `GET /api/snp?rsid=rs1815739` | Get single SNP details |
| `GET /api/known-snps` | List all known SNPs |
| `GET /api/known-snps?category=Eye+Color` | Filter by category |
| `GET /api/chromosome?chr=1` | Browse chromosome SNPs |
| `GET /api/snp-database` | Get curated SNP database |

## Privacy

**Your genetic data stays local.** This app runs entirely on your machine:

- No data is sent to external servers
- Genome files are excluded from git via `.gitignore`
- All processing happens in your browser and local server

## Adding More SNPs

Edit `snp-database.js` to add more SNP interpretations:

```javascript
rs12345678: {
  gene: "GENE_NAME",
  category: "Category",
  description: "What this SNP affects",
  interpretations: {
    "AA": "Interpretation for AA genotype",
    "AG": "Interpretation for AG genotype",
    "GG": "Interpretation for GG genotype"
  }
}
```

## Tech Stack

- **Runtime:** [Bun](https://bun.sh/)
- **Frontend:** Vanilla HTML/CSS/JavaScript
- **Backend:** Bun.serve()
- **Data:** JSON

## License

MIT License - feel free to use and modify.

## Disclaimer

This tool is for **educational and informational purposes only**. It is not medical advice. Genetic variants are just one factor in health outcomes. Consult healthcare professionals for medical decisions.

---

Built with Claude Code
