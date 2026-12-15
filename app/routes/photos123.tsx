import { createFileRoute } from '@tanstack/react-router'

const photos = [
  'DSC02875.jpg',
  'DSC02931.jpg',
  'IMG_1972.jpeg',
  'IMG_2245.jpeg',
  'IMG_5976.jpeg',
]

export const Route = createFileRoute('/photos123')({
  head: () => ({
    meta: [{ title: 'Photos' }, { name: 'robots', content: 'noindex' }],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Photos</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {photos.map((name) => (
          <figure key={name} style={{ margin: 0 }}>
            <img src={`/p/${name}`} alt={name} loading="lazy" style={{ width: '100%', height: 'auto' }} />
            <figcaption>
              <a href={`/p/${name}`} download={name}>Download {name}</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
