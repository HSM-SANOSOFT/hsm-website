export function maskFormRectangles(source, target, width, height, sourceBounds, targetBounds) {
  for (const [pixels, bounds] of [[source, sourceBounds], [target, targetBounds]]) {
    if (!bounds) continue
    const left = Math.max(0, Math.floor(bounds.x))
    const right = Math.min(width, Math.ceil(bounds.x + bounds.width))
    const top = Math.max(0, Math.floor(bounds.y))
    const bottom = Math.min(height, Math.ceil(bounds.y + bounds.height))
    for (let y = top; y < bottom; y++) {
      for (let x = left; x < right; x++) pixels.fill(255, (y * width + x) * 4, (y * width + x + 1) * 4)
    }
  }
}
