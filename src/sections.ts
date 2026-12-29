export const sections = ['about', 'experience', 'projects', 'writing', 'contact'] as const

export type SectionId = (typeof sections)[number]
