// Curated database of well-known SNPs with interpretations
export const snpDatabase = {
  // === PHYSICAL TRAITS ===
  rs12913832: {
    gene: "HERC2/OCA2",
    category: "Eye Color",
    description: "Primary eye color determinant",
    interpretations: {
      "AA": "Strong predictor of blue eyes (European ancestry)",
      "AG": "Likely brown or hazel eyes",
      "GG": "Brown eyes"
    }
  },
  rs1805007: {
    gene: "MC1R",
    category: "Hair Color",
    description: "Red hair variant (R151C)",
    interpretations: {
      "CC": "No red hair variant",
      "CT": "Carrier of red hair variant",
      "TT": "Red hair likely"
    }
  },
  rs1805008: {
    gene: "MC1R",
    category: "Hair Color",
    description: "Red hair variant (R160W)",
    interpretations: {
      "CC": "No red hair variant",
      "CT": "Carrier of red hair variant",
      "TT": "Red hair likely"
    }
  },
  rs17822931: {
    gene: "ABCC11",
    category: "Earwax Type",
    description: "Earwax type and body odor",
    interpretations: {
      "CC": "Wet earwax, typical body odor",
      "CT": "Wet earwax, typical body odor",
      "TT": "Dry earwax, reduced body odor"
    }
  },
  rs2180439: {
    gene: "Chr20",
    category: "Baldness",
    description: "Male pattern baldness risk",
    interpretations: {
      "CC": "Lower baldness risk",
      "CT": "Intermediate baldness risk",
      "TT": "Higher baldness risk"
    }
  },
  rs1042725: {
    gene: "HMGA2",
    category: "Height",
    description: "Height-associated variant",
    interpretations: {
      "CC": "Taller tendency",
      "CT": "Average",
      "TT": "Shorter tendency"
    }
  },
  rs16891982: {
    gene: "SLC45A2",
    category: "Skin Pigmentation",
    description: "Skin and eye pigmentation",
    interpretations: {
      "CC": "Darker pigmentation (ancestral)",
      "CG": "Intermediate pigmentation",
      "GG": "Lighter pigmentation"
    }
  },
  rs1426654: {
    gene: "SLC24A5",
    category: "Skin Pigmentation",
    description: "Major skin color gene",
    interpretations: {
      "AA": "Lighter skin",
      "AG": "Intermediate",
      "GG": "Darker skin (ancestral)"
    }
  },

  // === MUSCLE & ATHLETICS ===
  rs1815739: {
    gene: "ACTN3",
    category: "Muscle Type",
    description: "Alpha-actinin-3 (sprinter gene)",
    interpretations: {
      "CC": "Power/sprint advantage - functional protein",
      "CT": "Mixed muscle fiber type",
      "TT": "Endurance advantage - no alpha-actinin-3"
    }
  },
  rs8192678: {
    gene: "PPARGC1A",
    category: "Endurance",
    description: "PGC-1alpha - endurance capacity",
    interpretations: {
      "GG": "Better endurance adaptation",
      "GA": "Intermediate",
      "AA": "Typical endurance"
    }
  },
  rs4253778: {
    gene: "PPARA",
    category: "Endurance",
    description: "Fat metabolism in muscles",
    interpretations: {
      "GG": "Better endurance",
      "GC": "Intermediate",
      "CC": "Typical"
    }
  },

  // === METABOLISM ===
  rs762551: {
    gene: "CYP1A2",
    category: "Caffeine Metabolism",
    description: "Caffeine metabolism speed",
    interpretations: {
      "AA": "Fast caffeine metabolizer",
      "AC": "Intermediate metabolizer",
      "CC": "Slow caffeine metabolizer"
    }
  },
  rs4988235: {
    gene: "MCM6/LCT",
    category: "Lactose Tolerance",
    description: "Lactase persistence (European variant)",
    interpretations: {
      "AA": "Lactose tolerant",
      "AG": "Likely lactose tolerant",
      "GG": "Likely lactose intolerant"
    }
  },
  rs671: {
    gene: "ALDH2",
    category: "Alcohol Metabolism",
    description: "Alcohol flush reaction",
    interpretations: {
      "GG": "Normal - no flush reaction",
      "AG": "Flush reaction, reduced alcohol tolerance",
      "AA": "Strong flush reaction, alcohol intolerance"
    }
  },
  rs1229984: {
    gene: "ADH1B",
    category: "Alcohol Metabolism",
    description: "Alcohol dehydrogenase speed",
    interpretations: {
      "CC": "Slower alcohol breakdown",
      "CT": "Faster alcohol breakdown",
      "TT": "Very fast alcohol breakdown"
    }
  },

  // === VITAMINS ===
  rs2282679: {
    gene: "GC",
    category: "Vitamin D",
    description: "Vitamin D binding protein",
    interpretations: {
      "GG": "Higher vitamin D levels",
      "GT": "Intermediate vitamin D levels",
      "TT": "Lower vitamin D levels"
    }
  },
  rs12785878: {
    gene: "DHCR7",
    category: "Vitamin D",
    description: "Vitamin D synthesis from sun",
    interpretations: {
      "TT": "Better vitamin D synthesis",
      "GT": "Intermediate synthesis",
      "GG": "Reduced vitamin D synthesis"
    }
  },
  rs10741657: {
    gene: "CYP2R1",
    category: "Vitamin D",
    description: "Vitamin D activation",
    interpretations: {
      "AA": "Better vitamin D conversion",
      "AG": "Intermediate conversion",
      "GG": "Reduced vitamin D conversion"
    }
  },
  rs1801133: {
    gene: "MTHFR",
    category: "Folate Metabolism",
    description: "MTHFR C677T - folate processing",
    interpretations: {
      "GG": "Normal MTHFR function (100%)",
      "AG": "Reduced function (~65%)",
      "AA": "Significantly reduced (~30%)"
    }
  },
  rs1801131: {
    gene: "MTHFR",
    category: "Folate Metabolism",
    description: "MTHFR A1298C",
    interpretations: {
      "TT": "Normal function",
      "GT": "Slightly reduced function",
      "GG": "Reduced function"
    }
  },

  // === BRAIN & COGNITION ===
  rs4680: {
    gene: "COMT",
    category: "Brain Chemistry",
    description: "Warrior vs Worrier (Val158Met)",
    interpretations: {
      "GG": "Warrior - higher stress tolerance, lower prefrontal dopamine",
      "AG": "Balanced - intermediate traits",
      "AA": "Worrier - better cognition, more anxiety-prone"
    }
  },
  rs53576: {
    gene: "OXTR",
    category: "Social Behavior",
    description: "Oxytocin receptor - empathy",
    interpretations: {
      "GG": "Higher empathy, better social cognition",
      "AG": "Intermediate",
      "AA": "May have reduced empathy, higher stress reactivity"
    }
  },
  rs17070145: {
    gene: "KIBRA",
    category: "Memory",
    description: "Episodic memory performance",
    interpretations: {
      "TT": "Better episodic memory",
      "CT": "Intermediate memory",
      "CC": "Typical memory"
    }
  },
  rs6265: {
    gene: "BDNF",
    category: "Brain Health",
    description: "Brain-derived neurotrophic factor",
    interpretations: {
      "CC": "Normal BDNF secretion",
      "CT": "Slightly reduced BDNF",
      "TT": "Reduced activity-dependent BDNF"
    }
  },
  rs1801260: {
    gene: "CLOCK",
    category: "Sleep",
    description: "Circadian rhythm / chronotype",
    interpretations: {
      "AA": "Evening preference (night owl)",
      "AG": "Intermediate",
      "GG": "Morning preference (early bird)"
    }
  },
  rs1800497: {
    gene: "DRD2/ANKK1",
    category: "Dopamine",
    description: "Dopamine D2 receptor density",
    interpretations: {
      "GG": "Normal D2 receptor density",
      "AG": "Reduced D2 receptors, reward-seeking",
      "AA": "Fewer D2 receptors, higher addiction risk"
    }
  },

  // === CARDIOVASCULAR ===
  rs1333049: {
    gene: "9p21",
    category: "Heart Disease",
    description: "Major heart disease risk locus",
    interpretations: {
      "GG": "Lower heart disease risk",
      "CG": "Intermediate risk",
      "CC": "Higher heart disease risk"
    }
  },
  rs10757278: {
    gene: "9p21",
    category: "Heart Disease",
    description: "Coronary artery disease risk",
    interpretations: {
      "AA": "Lower risk",
      "AG": "Intermediate risk",
      "GG": "Higher risk"
    }
  },
  rs6025: {
    gene: "F5",
    category: "Blood Clotting",
    description: "Factor V Leiden",
    interpretations: {
      "CC": "Normal - no Factor V Leiden",
      "CT": "Carrier - increased clotting risk",
      "TT": "Homozygous - high clotting risk"
    }
  },

  // === ALZHEIMER'S / APOE ===
  rs429358: {
    gene: "APOE",
    category: "Alzheimer's Risk",
    description: "APOE epsilon 4 marker",
    interpretations: {
      "TT": "No epsilon 4 allele",
      "CT": "One epsilon 4 allele (~2-3x risk)",
      "CC": "Two epsilon 4 alleles (~10-15x risk)"
    },
    note: "Combine with rs7412 for full APOE status"
  },
  rs7412: {
    gene: "APOE",
    category: "Alzheimer's Risk",
    description: "APOE epsilon 2 marker",
    interpretations: {
      "CC": "No epsilon 2 allele",
      "CT": "One epsilon 2 allele (protective)",
      "TT": "Two epsilon 2 alleles (protective)"
    },
    note: "Combine with rs429358 for full APOE status"
  },

  // === DIABETES ===
  rs7903146: {
    gene: "TCF7L2",
    category: "Diabetes Risk",
    description: "Strongest T2 diabetes predictor",
    interpretations: {
      "CC": "Lower diabetes risk",
      "CT": "Intermediate risk",
      "TT": "Higher diabetes risk"
    }
  },
  rs12255372: {
    gene: "TCF7L2",
    category: "Diabetes Risk",
    description: "Type 2 diabetes risk",
    interpretations: {
      "GG": "Lower risk",
      "GT": "Intermediate risk",
      "TT": "Higher risk"
    }
  },

  // === OBESITY ===
  rs9939609: {
    gene: "FTO",
    category: "Obesity Risk",
    description: "Fat mass and obesity gene",
    interpretations: {
      "TT": "Lower obesity risk",
      "AT": "Intermediate risk",
      "AA": "Higher obesity risk"
    }
  },

  // === IRON ===
  rs1800562: {
    gene: "HFE",
    category: "Iron Metabolism",
    description: "Hemochromatosis C282Y",
    interpretations: {
      "GG": "Normal - no mutation",
      "AG": "Carrier",
      "AA": "Hemochromatosis risk"
    }
  },
  rs1799945: {
    gene: "HFE",
    category: "Iron Metabolism",
    description: "Hemochromatosis H63D",
    interpretations: {
      "CC": "Normal - no mutation",
      "CG": "Carrier",
      "GG": "H63D homozygous"
    }
  },

  // === CELIAC ===
  rs2187668: {
    gene: "HLA-DQ2",
    category: "Celiac Disease",
    description: "Celiac disease risk (HLA-DQ2.5)",
    interpretations: {
      "CC": "Very low celiac risk",
      "CT": "Increased celiac risk",
      "TT": "Higher celiac risk"
    }
  },

  // === EYE HEALTH ===
  rs1061170: {
    gene: "CFH",
    category: "Eye Health",
    description: "Age-related macular degeneration",
    interpretations: {
      "CC": "Lower AMD risk",
      "CT": "Intermediate AMD risk",
      "TT": "Higher AMD risk"
    }
  },

  // === IMMUNITY ===
  rs601338: {
    gene: "FUT2",
    category: "Immunity",
    description: "Norovirus resistance (secretor status)",
    interpretations: {
      "AA": "Secretor - susceptible to norovirus",
      "AG": "Secretor - susceptible",
      "GG": "Non-secretor - resistant to norovirus"
    }
  },

  // === INFLAMMATION ===
  rs1800795: {
    gene: "IL-6",
    category: "Inflammation",
    description: "Interleukin-6 levels",
    interpretations: {
      "CC": "Lower IL-6 (less inflammation)",
      "CG": "Intermediate",
      "GG": "Higher IL-6 (more inflammation)"
    }
  },
  rs1800629: {
    gene: "TNF",
    category: "Inflammation",
    description: "TNF-alpha levels",
    interpretations: {
      "GG": "Normal TNF levels",
      "AG": "Higher TNF (more inflammation)",
      "AA": "Much higher TNF levels"
    }
  },

  // === TASTE ===
  rs713598: {
    gene: "TAS2R38",
    category: "Taste",
    description: "Bitter taste perception (one of three)",
    interpretations: {
      "CC": "Part of taster haplotype",
      "CG": "Heterozygous",
      "GG": "Part of non-taster haplotype"
    }
  },
  rs72921001: {
    gene: "OR6A2",
    category: "Taste",
    description: "Cilantro taste perception",
    interpretations: {
      "CC": "Cilantro tastes normal",
      "AC": "May taste slightly soapy",
      "AA": "Cilantro tastes like soap"
    }
  },
  rs4481887: {
    gene: "OR2M7",
    category: "Smell",
    description: "Asparagus metabolite smell",
    interpretations: {
      "AA": "Cannot smell asparagus in urine",
      "AG": "May detect asparagus smell",
      "GG": "Can smell asparagus metabolites"
    }
  },

  // === DRUG METABOLISM ===
  rs4244285: {
    gene: "CYP2C19",
    category: "Drug Metabolism",
    description: "CYP2C19*2 - Plavix, PPIs, antidepressants",
    interpretations: {
      "GG": "Normal metabolizer",
      "GA": "Intermediate metabolizer",
      "AA": "Poor metabolizer"
    }
  },
  rs1799853: {
    gene: "CYP2C9",
    category: "Drug Metabolism",
    description: "CYP2C9*2 - Warfarin, NSAIDs",
    interpretations: {
      "CC": "Normal metabolizer",
      "CT": "Intermediate metabolizer",
      "TT": "Poor metabolizer"
    }
  },
  rs1057910: {
    gene: "CYP2C9",
    category: "Drug Metabolism",
    description: "CYP2C9*3 - Warfarin sensitivity",
    interpretations: {
      "AA": "Normal metabolizer",
      "AC": "Intermediate metabolizer",
      "CC": "Poor metabolizer"
    }
  },
  rs4149056: {
    gene: "SLCO1B1",
    category: "Drug Metabolism",
    description: "Statin transport - myopathy risk",
    interpretations: {
      "TT": "Normal - low myopathy risk",
      "CT": "Intermediate risk",
      "CC": "Higher statin myopathy risk"
    }
  },
  rs1799971: {
    gene: "OPRM1",
    category: "Drug Response",
    description: "Opioid receptor - pain response",
    interpretations: {
      "AA": "Normal opioid response",
      "AG": "May need higher doses for pain relief",
      "GG": "Reduced opioid response"
    }
  },

  // === LONGEVITY ===
  rs2802292: {
    gene: "FOXO3",
    category: "Longevity",
    description: "Associated with exceptional longevity",
    interpretations: {
      "TT": "Longevity-associated genotype",
      "GT": "One longevity allele",
      "GG": "Typical"
    }
  },

  // === BLOOD TYPE ===
  rs8176719: {
    gene: "ABO",
    category: "Blood Type",
    description: "O blood type deletion",
    interpretations: {
      "DD": "Type O (deletion)",
      "ID": "Carrier of O",
      "--": "Type A or B"
    }
  },

  // === MIGRAINES ===
  rs2651899: {
    gene: "PRDM16",
    category: "Migraines",
    description: "Migraine susceptibility",
    interpretations: {
      "TT": "Lower migraine risk",
      "CT": "Intermediate risk",
      "CC": "Higher migraine risk"
    }
  },
  rs10166942: {
    gene: "TRPM8",
    category: "Migraines",
    description: "Migraine susceptibility",
    interpretations: {
      "TT": "Lower risk",
      "CT": "Intermediate risk",
      "CC": "Higher risk"
    }
  },

  // === NICOTINE/ADDICTION ===
  rs16969968: {
    gene: "CHRNA5",
    category: "Addiction",
    description: "Nicotine dependence risk",
    interpretations: {
      "GG": "Typical addiction risk",
      "AG": "Increased nicotine dependence risk",
      "AA": "Higher nicotine dependence risk"
    }
  }
};

// Categories for filtering
export const categories = [
  "Eye Color",
  "Hair Color",
  "Skin Pigmentation",
  "Earwax Type",
  "Baldness",
  "Height",
  "Muscle Type",
  "Endurance",
  "Caffeine Metabolism",
  "Lactose Tolerance",
  "Alcohol Metabolism",
  "Vitamin D",
  "Folate Metabolism",
  "Brain Chemistry",
  "Social Behavior",
  "Memory",
  "Brain Health",
  "Sleep",
  "Dopamine",
  "Heart Disease",
  "Blood Clotting",
  "Alzheimer's Risk",
  "Diabetes Risk",
  "Obesity Risk",
  "Iron Metabolism",
  "Celiac Disease",
  "Eye Health",
  "Immunity",
  "Inflammation",
  "Taste",
  "Smell",
  "Drug Metabolism",
  "Drug Response",
  "Longevity",
  "Blood Type",
  "Migraines",
  "Addiction"
];
