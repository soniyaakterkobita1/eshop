const files = import.meta.glob('../assets/images/**/*.{png,jpg,jpeg,webp,svg,avif}', {
  eager: true,
  import: 'default',
})

export const getImage = (name) => {
  if (!name) return null
  const key = Object.keys(files).find((path) => {
    const fileName = path.split('/').pop().replace(/\.[^.]+$/, '')
    return fileName === name
  })
  return key ? files[key] : null
}
