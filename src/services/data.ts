import type { Channel, Video } from '../types'

export async function getVideos(): Promise<Video[]> {
  const response = await fetch('./data/videos.json')
  if (!response.ok) throw new Error('Could not load videos')
  return response.json()
}

export async function getChannels(): Promise<Channel[]> {
  const response = await fetch('./data/channels.json')
  if (!response.ok) throw new Error('Could not load channels')
  return response.json()
}
