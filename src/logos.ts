import intive from './assets/logos/intive.png'
import cencosud from './assets/logos/cencosud.svg'
import itti from './assets/logos/itti.svg'
import ueno from './assets/logos/ueno-official.svg'
import globallogic from './assets/logos/globallogic.png'
import synchrony from './assets/logos/synchrony.svg'
import andina from './assets/logos/andina.png'
import lavoz from './assets/logos/lavoz.svg'
import wg from './assets/logos/wg.png'
import unt from './assets/logos/unt.png'
import holcim from './assets/logos/holcim.svg'
import medium from './assets/logos/medium.svg'
import ecobuy from './assets/logos/ecobuy.png'

export type LogoId =
  | 'intive'
  | 'cencosud'
  | 'itti'
  | 'ueno'
  | 'globallogic'
  | 'synchrony'
  | 'andina'
  | 'lavoz'
  | 'wg'
  | 'unt'
  | 'holcim'
  | 'medium'
  | 'ecobuy'

export const logos: Record<LogoId, { src: string; alt: string; tone?: 'dark' | 'tile' }> = {
  intive: { src: intive, alt: 'intive' },
  cencosud: { src: cencosud, alt: 'Cencosud', tone: 'tile' },
  itti: { src: itti, alt: 'itti' },
  ueno: { src: ueno, alt: 'ueno bank' },
  globallogic: { src: globallogic, alt: 'GlobalLogic' },
  synchrony: { src: synchrony, alt: 'Synchrony' },
  andina: { src: andina, alt: 'Coca-Cola Andina' },
  lavoz: { src: lavoz, alt: 'La Voz del Interior' },
  wg: { src: wg, alt: 'Grupo WG' },
  unt: { src: unt, alt: 'Universidad Nacional de Tucumán' },
  holcim: { src: holcim, alt: 'Holcim' },
  medium: { src: medium, alt: 'Medium' },
  ecobuy: { src: ecobuy, alt: 'EcoBuy' },
}

export const roleLogos: Record<string, LogoId[]> = {
  'intive-2026': ['intive'],
  itti: ['itti', 'ueno'],
  globallogic: ['globallogic', 'synchrony'],
  'cencosud-ds': ['intive', 'cencosud'],
  'cencosud-mfe': ['intive', 'cencosud'],
  ecobuy: ['ecobuy'],
  cocacola: ['andina'],
  lavoz: ['lavoz'],
  wg: ['wg'],
}

export const projectLogos: Record<string, LogoId[]> = {
  mfe: ['cencosud', 'intive'],
  ds: ['cencosud', 'intive'],
  payments: ['synchrony', 'globallogic'],
  cards: ['ueno', 'itti'],
  ecobuy: ['ecobuy'],
  museum: ['unt'],
}

export const companyStrip: LogoId[] = [
  'intive',
  'cencosud',
  'itti',
  'ueno',
  'globallogic',
  'synchrony',
  'andina',
  'ecobuy',
  'lavoz',
  'wg',
  'unt',
]
