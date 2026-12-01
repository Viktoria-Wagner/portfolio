import { describe, expect, it } from 'vitest'
import { siFlutter, siGithub } from 'simple-icons'
import { passedModules, profile } from './profile'
import { iconColor, languages, levelSteps, toolGroups } from './skills'
import { bridges, officeTools, trainingFacts } from './training'

const duplicates = (names: string[]) => names.filter((name, i) => names.indexOf(name) !== i)

describe('skills content', () => {
  it('has unique language and tool names', () => {
    expect(duplicates(languages.map((l) => l.name))).toEqual([])
    expect(duplicates(toolGroups.flatMap((g) => g.tools.map((t) => t.name)))).toEqual([])
  })

  it('maps every level to one to three meter segments', () => {
    for (const language of languages) {
      expect(levelSteps[language.level]).toBeGreaterThanOrEqual(1)
      expect(levelSteps[language.level]).toBeLessThanOrEqual(3)
    }
  })

  it('keeps the agreed self-assessment', () => {
    const level = (name: string) => languages.find((l) => l.name === name)?.level
    expect(level('Java')).toBe('fortgeschritten')
    expect(level('Dart')).toBe('fortgeschritten')
    expect(level('Python')).toBe('sicher')
    expect(level('C/C++')).toBe('sicher')
    expect(level('HTML')).toBe('sicher')
    expect(level('CSS')).toBe('Grundkenntnisse')
    expect(level('JavaScript')).toBe('Grundkenntnisse')
  })
})

describe('iconColor', () => {
  it('lightens logos that would vanish on the dark page', () => {
    expect(iconColor(siGithub)).toBe('var(--color-paper)')
  })

  it('keeps visible brand colours', () => {
    expect(iconColor(siFlutter)).toBe(`#${siFlutter.hex}`)
  })
})

describe('study modules', () => {
  it('lists every passed module exactly once', () => {
    const names = passedModules.flatMap((area) => area.modules.map((m) => m.name))
    expect(names).toHaveLength(17)
    expect(duplicates(names)).toEqual([])
  })

  it('never claims more credits than the degree has', () => {
    expect(profile.study.creditsEarned).toBeLessThanOrEqual(profile.study.creditsTotal)
  })
})

describe('training content', () => {
  it('contains the Office tools including Teams', () => {
    expect(officeTools.map((t) => t.name)).toEqual(['Excel', 'Word', 'PowerPoint', 'Teams', 'Outlook'])
  })

  it('no longer shows the outdated English level', () => {
    const text = JSON.stringify({ trainingFacts, bridges })
    expect(text).not.toMatch(/KMK|B1/)
  })
})
