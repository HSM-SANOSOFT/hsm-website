import { describe, expect, it } from 'vitest'
import { maskFormRectangles } from '../../scripts/contact-mask.mjs'

describe('contact form comparison', () => {
  it('masks only the measured source and target form rectangles', () => {
    const source = Buffer.alloc(5 * 5 * 4, 0)
    const target = Buffer.alloc(5 * 5 * 4, 255)
    maskFormRectangles(source, target, 5, 5, { x: 1, y: 1, width: 1, height: 1 }, { x: 3, y: 2, width: 1, height: 1 })
    const pixel = (data: Buffer, x: number, y: number) => [...data.subarray((y * 5 + x) * 4, (y * 5 + x + 1) * 4)]
    expect(pixel(source, 1, 1)).toEqual([255, 255, 255, 255])
    expect(pixel(target, 3, 2)).toEqual([255, 255, 255, 255])
    expect(pixel(source, 0, 0)).toEqual([0, 0, 0, 0])
  })
})
