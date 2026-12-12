export const profiles = [
  {
    name: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=4Qs3ndUAAAAJ&hl=en',
  },
  { name: 'ORCID', href: 'https://orcid.org/0009-0007-2036-7351' },
  { name: 'GitHub', href: 'https://github.com/KisanThapa' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/kisanthapa/' },
] as const

export const email = 'kisan.thapa001@umb.edu'
export const cv = 'https://www.cs.umb.edu/~kisan/resume/Kisan_Thapa_CV.pdf'
export const resume = 'https://www.cs.umb.edu/~kisan/resume/Kisan_Thapa_Resume.pdf'
export const lab = 'https://sites.google.com/view/umb-network-biology'
export const advisor = 'https://sites.google.com/view/ozgunbabur'

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export const education = [
  {
    period: '2021 – Present',
    degree: 'PhD in Computer Science',
    school: 'University of Massachusetts Boston',
  },
  {
    period: '2021 – 2025',
    degree: 'Master of Science in Computer Science',
    school: 'University of Massachusetts Boston',
  },
  {
    period: '2013 – 2017',
    degree: 'Bachelor of Computer Engineering',
    school: 'Pokhara University, Nepal',
  },
]

export const interests = [
  'Computational Biology',
  'Deep Learning',
  'Graph Neural Networks',
  'Machine Learning',
  'Bioinformatics',
  'Software Engineering',
]

export const skills = {
  Languages: ['Python', 'Java', 'JavaScript', 'R', 'SQL'],
  Tools: ['PyTorch', 'Pandas', 'NumPy', 'TensorFlow', 'Scikit-Learn', 'Git', 'Flask', 'Node.js', 'AWS'],
}
