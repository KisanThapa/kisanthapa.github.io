import type { Paper } from './publications'

const entryTypes = {
  Journal: 'article',
  Conference: 'inproceedings',
  Preprint: 'misc',
}

function escapeText(text: string) {
  return text
    .replace(/[&%#$_]/g, '\\$&')
    .replaceAll('Ö', '{\\"O}')
    .replaceAll('ü', '{\\"u}')
    .replaceAll('í', "{\\'\\i}")
}

export function toBibTeX(paper: Paper) {
  const fields: Record<string, string | number | undefined> = {
    author: escapeText(paper.authors.join(' and ')),
    title: `{${escapeText(paper.title)}}`,
    year: paper.year,
  }

  switch (paper.type) {
    case 'Journal':
      fields.journal = escapeText(paper.venue)
      fields.volume = paper.volume
      fields.number = paper.issue
      fields.pages = paper.article
      fields.doi = paper.doi
      break
    case 'Conference':
      fields.booktitle = escapeText(paper.bookTitle)
      fields.series = paper.series
      fields.volume = paper.volume
      fields.pages = paper.pages
      fields.publisher = paper.publisher
      fields.doi = paper.doi
      break
    case 'Preprint':
      fields.archivePrefix = paper.venue
      fields.eprint = paper.eprint
      fields.primaryClass = paper.category
      fields.url = `https://arxiv.org/abs/${paper.eprint}`
      break
  }

  const lines = Object.entries(fields)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `  ${name} = {${value}}`)

  return `@${entryTypes[paper.type]}{${paper.key},\n${lines.join(',\n')}\n}`
}
