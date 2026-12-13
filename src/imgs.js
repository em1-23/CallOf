const files = import.meta.glob('./IMGS/**/*.{png,jpg,jpeg,JPG,svg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function imgUrl(path) {
  if (!path) return ''
  const name = path.split('/').pop()
  const key = Object.keys(files).find((k) => k.endsWith('/' + name))
  return key ? files[key] : path
}
