import { describe, it, expect } from 'vitest'
import { resolveEmbedUrl } from '../../src/data/videoEditing'

describe('resolveEmbedUrl', () => {
  it('converts YouTube watch, short, and youtu.be links to privacy-enhanced embeds', () => {
    expect(resolveEmbedUrl('https://youtu.be/abc123XYZ')).toBe(
      'https://www.youtube-nocookie.com/embed/abc123XYZ?rel=0'
    )
    expect(resolveEmbedUrl('https://www.youtube.com/watch?v=abc123XYZ')).toBe(
      'https://www.youtube-nocookie.com/embed/abc123XYZ?rel=0'
    )
    expect(resolveEmbedUrl('https://www.youtube.com/shorts/short987')).toBe(
      'https://www.youtube-nocookie.com/embed/short987?rel=0'
    )
  })

  it('converts Vimeo and Google Drive share URLs cleanly', () => {
    expect(resolveEmbedUrl('https://vimeo.com/123456789')).toBe(
      'https://player.vimeo.com/video/123456789'
    )
    expect(resolveEmbedUrl('https://drive.google.com/file/d/1AbCdEfGh/view?usp=sharing')).toBe(
      'https://drive.google.com/file/d/1AbCdEfGh/preview'
    )
  })

  it('returns empty string for empty or invalid URLs', () => {
    expect(resolveEmbedUrl('')).toBe('')
    expect(resolveEmbedUrl('not-a-url')).toBe('')
    expect(resolveEmbedUrl('javascript:alert(1)')).toBe('')
  })
})
