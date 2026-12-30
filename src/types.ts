export type Video = {
  id: string
  title: string
  channelId: string
  channelName: string
  views: number
  uploadDate: string
  duration: string
  description: string
  thumbnail: string
  videoUrl: string
  category: string
  keywords: string[]
  short?: boolean
}

export type Channel = {
  id: string
  name: string
  avatar: string
  subscribers: number
  description: string
  banner: string
}
