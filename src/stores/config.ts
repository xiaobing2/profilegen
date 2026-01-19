import { defineStore } from 'pinia'

export type FontPreset = 'cn' | 'en'

export interface UIConfig {
  sectionGap: number
  primary: string
  font: FontPreset
  nameSize: number
  showJobTitle: boolean
  showBanner: boolean
  showCover: boolean
  showCoverAvatar: boolean
  showCoverContacts: boolean
  showCoverIntent: boolean
  showCoverBasic: boolean
  showCoverQuote: boolean
  showCoverSummary: boolean
  showCoverSections: boolean
  showCoverSignature: boolean
}

const STORAGE_KEY = 'ui_config_v1'

const defaultConfig: UIConfig = {
  sectionGap: 16,
  primary: '#0e5aa7',
  font: 'cn',
  nameSize: 26,
  showJobTitle: true,
  showBanner: true,
  showCover: false,
  showCoverAvatar: true,
  showCoverContacts: true,
  showCoverIntent: true,
  showCoverBasic: true,
  showCoverQuote: true,
  showCoverSummary: true,
  showCoverSections: true,
  showCoverSignature: false
}

function load(): UIConfig {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (!raw) return defaultConfig
    return { ...defaultConfig, ...raw }
  } catch {
    return defaultConfig
  }
}

export const useConfigStore = defineStore('config', {
  state: () => ({
    config: load()
  }),
  actions: {
    set(partial: Partial<UIConfig>) {
      this.config = { ...this.config, ...partial }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config))
    },
    reset() {
      this.config = { ...defaultConfig }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config))
    }
  }
})

