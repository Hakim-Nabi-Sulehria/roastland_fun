export const sounds = {
  amongUs: '/sounds/among-us-role-reveal-sound.mp3',
  animeWow: '/sounds/anime-wow.mp3',
  bruh: '/sounds/bruh.mp3',
  chalo: '/sounds/chalo.mp3',
  dunDun: '/sounds/dun-dun-dunnnnnnnn.mp3',
  emotionalDamage: '/sounds/emotional-damage-meme.mp3',
  faaah: '/sounds/faaah.mp3',
  indianSong: '/sounds/indian-song.mp3',
  laggingLoading: '/sounds/lagging-loading.mp3',
  skibidi: '/sounds/my-mommy-said-no-more-skibidi-toilet.mp3',
  punch: '/sounds/punch-sound.mp3',
  runVine: '/sounds/run-vine.mp3',
  sadMeow: '/sounds/sad-meow-song.mp3',
  sadViolin: '/sounds/sad-violin-the-meme-one.mp3',
  spiderman: '/sounds/spiderman-meme-song.mp3',
  undertaker: '/sounds/the-undertaker-bell.mp3',
  vineBoom: '/sounds/vine-boom-sound.mp3',
  yay: '/sounds/yaaaaaaaay.mp3',
} as const

export type SoundKey = keyof typeof sounds

export const allSoundKeys = Object.keys(sounds) as SoundKey[]

let lastAudio: HTMLAudioElement | null = null

export function playSound(key: SoundKey) {
  if (lastAudio) {
    lastAudio.pause()
    lastAudio.currentTime = 0
  }
  const audio = new Audio(sounds[key])
  lastAudio = audio
  audio.play().catch(() => {})
}

export function playRandomSound(keys: SoundKey[] = allSoundKeys) {
  const key = keys[Math.floor(Math.random() * keys.length)]
  playSound(key)
}

export const relationshipSounds: Record<string, SoundKey> = {
  Single: 'sadViolin',
  'In a relationship': 'yay',
  Married: 'indianSong',
  Divorced: 'undertaker',
  'Prefer not to say': 'amongUs',
}

export const employmentSounds: Record<string, SoundKey> = {
  Employed: 'animeWow',
  'Self-employed': 'chalo',
  Student: 'skibidi',
  Unemployed: 'sadMeow',
  Retired: 'spiderman',
}

export const hearAboutSounds: Record<string, SoundKey> = {
  'Search engine': 'vineBoom',
  'Social media': 'runVine',
  'Friend or colleague': 'yay',
  Advertisement: 'punch',
  'Other source': 'dunDun',
}

export const contactSounds: Record<string, SoundKey> = {
  Email: 'animeWow',
  Phone: 'chalo',
  SMS: 'bruh',
}

export const validationFailSounds: SoundKey[] = [
  'faaah',
  'bruh',
  'punch',
  'vineBoom',
  'emotionalDamage',
]

export const altHomepageButtonSounds: Record<string, SoundKey> = {
  signup: 'yay',
  signin: 'laggingLoading',
  demo: 'dunDun',
  mobile: 'skibidi',
  partners: 'indianSong',
  careers: 'runVine',
  support: 'sadMeow',
  pricing: 'undertaker',
  docs: 'amongUs',
  status: 'spiderman',
}
