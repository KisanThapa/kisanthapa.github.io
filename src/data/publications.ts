interface PaperInfo {
  key: string
  year: number
  title: string
  authors: string[]
  highlight?: string
}

type Journal = {
  type: 'Journal'
  venue: string
  volume: number
  issue: string
  article: string
  doi: string
  fullText?: string
}

type Conference = {
  type: 'Conference'
  venue: string
  bookTitle: string
  publisher: string
  series?: string
  volume?: number
  pages: string
  doi: string
}

type Preprint = {
  type: 'Preprint'
  venue: 'arXiv'
  eprint: string
  category: string
  shortTitle?: string
}

export type Paper = PaperInfo & (Journal | Conference | Preprint)

// Author order follows the DOI record or the cited version of the preprint.
export const publications: Paper[] = [
  {
    key: 'vishnoi2026matrix',
    type: 'Journal',
    year: 2026,
    title: 'A prognostic matrix gene expression signature defines functional glioblastoma phenotypes and niches',
    authors: [
      'Monika Vishnoi', 'Zeynep Dereli', 'Zheng Yin', 'Elisabeth K. Kong',
      'Meric Kinali', 'Kisan Thapa', 'Ozgun Babur', 'Kyuson Yun',
      'Nourhan Abdelfattah', 'Xubin Li', 'Behnaz Bozorgui', 'Mary C. Farach-Carson',
      'Robert C. Rostomily', 'Anil Korkut',
    ],
    venue: 'Communications Biology',
    volume: 9,
    issue: '1',
    article: '18',
    doi: '10.1038/s42003-025-09245-8',
    highlight: 'I contributed to the proteomics analysis in this study of how extracellular matrix gene expression relates to survival in glioblastoma.',
  },
  {
    key: 'thapa2025strategies',
    type: 'Journal',
    year: 2025,
    title: 'Strategies to include prior knowledge in omics analysis with deep neural networks',
    authors: ['Kisan Thapa', 'Meric Kinali', 'Shichao Pei', 'Augustin Luna', 'Özgün Babur'],
    venue: 'Patterns',
    volume: 6,
    issue: '3',
    article: '101203',
    doi: '10.1016/j.patter.2025.101203',
    highlight: 'As first author, I reviewed how researchers use biological knowledge to design input features, structure neural network layers, and build graph neural networks.',
  },
  {
    key: 'sharma2025chatgpt',
    type: 'Conference',
    year: 2025,
    title: 'Unlocking the Potential of Large Language Models for AI-Assisted Medical Education: A Case Study with ChatGPT',
    authors: [
      'Prabin Sharma', 'Kisan Thapa', 'Prastab Dhakal', 'Mala Deep Upadhaya',
      'Dikshya Thapa', 'Santosh Adhikari', 'Salik Ram Khanal', 'Vitor Filipe',
    ],
    venue: 'TECH-EDU 2024 · Technology and Innovation in Learning, Teaching and Education',
    bookTitle: 'Technology and Innovation in Learning, Teaching and Education',
    publisher: 'Springer Nature Switzerland',
    series: 'Communications in Computer and Information Science',
    volume: 2479,
    pages: '17--28',
    doi: '10.1007/978-3-032-02675-0_2',
  },
  {
    key: 'khanal2024emotion',
    type: 'Conference',
    year: 2024,
    title: 'Performance Analysis and Evaluation of Cloud Vision Emotion APIs',
    authors: [
      'Salik R Khanal', 'Prabin Sharma', 'Kisan Thapa', 'Hugo Fernandes',
      'Joao Barroso', 'Vítor Filipe',
    ],
    venue: '11th International Conference on Software Development and Technologies for Enhancing Accessibility and Fighting Info-exclusion',
    bookTitle: 'Proceedings of the 11th International Conference on Software Development and Technologies for Enhancing Accessibility and Fighting Info-exclusion',
    publisher: 'ACM',
    pages: '215--221',
    doi: '10.1145/3696593.3696599',
  },
  {
    key: 'onken2023signaling',
    type: 'Journal',
    year: 2023,
    title: 'Protein Kinase Signaling Networks Driven by Oncogenic Gq/11 in Uveal Melanoma Identified by Phosphoproteomic and Bioinformatic Analyses',
    authors: [
      'Michael D. Onken', 'Petra Erdmann-Gilmore', 'Qiang Zhang', 'Kisan Thapa',
      'Emily King', 'Kevin M. Kaltenbronn', 'Sarah E. Noda', 'Carol M. Makepeace',
      'Dennis Goldfarb', 'Özgün Babur', 'R. Reid Townsend', 'Kendall J. Blumer',
    ],
    venue: 'Molecular & Cellular Proteomics',
    volume: 22,
    issue: '11',
    article: '100649',
    doi: '10.1016/j.mcpro.2023.100649',
    fullText: 'https://www.mcponline.org/article/S1535-9476(23)00160-3/fulltext',
  },
  {
    key: 'somers2023framework',
    type: 'Journal',
    year: 2023,
    title: 'A framework for considering prior information in network-based approaches to omics data analysis',
    authors: [
      'Julia Somers', 'Madeleine Fenner', 'Garth Kong', 'Dharani Thirumalaisamy',
      'William M. Yashar', 'Kisan Thapa', 'Meric Kinali', 'Olga Nikolova',
      'Özgün Babur', 'Emek Demir',
    ],
    venue: 'Proteomics',
    volume: 23,
    issue: '21-22',
    article: '2200402',
    doi: '10.1002/pmic.202200402',
    fullText: 'https://analyticalsciencejournals.onlinelibrary.wiley.com/doi/epdf/10.1002/pmic.202200402',
  },
  {
    key: 'sharma2023usmle',
    type: 'Preprint',
    year: 2023,
    title: 'Performance of ChatGPT on USMLE: Unlocking the Potential of Large Language Models for AI-Assisted Medical Education',
    authors: [
      'Prabin Sharma', 'Kisan Thapa', 'Dikshya Thapa', 'Prastab Dhakal',
      'Mala Deep Upadhaya', 'Santosh Adhikari', 'Salik Ram Khanal',
    ],
    venue: 'arXiv',
    eprint: '2307.00112v2',
    category: 'cs.CY',
  },
  {
    key: 'gautam2023screening',
    type: 'Preprint',
    year: 2023,
    // Keep the original title in citations. The later revision changed the byline.
    title: 'Screening Autism Spectrum Disorder in childrens using Deep Learning Approach : Evaluating the classification model of YOLOv8 by comparing with other models',
    shortTitle: 'Screening Autism Spectrum Disorder in children using Deep Learning Approach',
    authors: [
      'Subash Gautam', 'Prabin Sharma', 'Kisan Thapa', 'Mala Deep Upadhaya',
      'Dikshya Thapa', 'Salik Ram Khanal', 'Vítor Manuel de Jesus Filipe',
    ],
    venue: 'arXiv',
    eprint: '2306.14300v1',
    category: 'cs.CV',
  },
]
