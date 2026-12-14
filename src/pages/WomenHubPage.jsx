import StyleGridTile from '../components/StyleGridTile';

const WOMEN_TILES = [
  {
    to: '/women/casual.html',
    img: 'women/images/casual0.jpeg',
    alt: 'Casual outfit',
    label: 'Casual',
  },
  {
    to: '/women/streetwear.html',
    img: 'women/images/streetwear0.jpeg',
    alt: 'Streetwear outfit',
    label: 'Streetwear',
  },
  {
    to: '/women/formal.html',
    img: 'women/images2/formal0.jpeg',
    alt: 'Formal outfit',
    label: 'Formal',
  },
  {
    to: '/women/college.html',
    img: 'women/images2/college0.jpeg',
    alt: 'College outfit',
    label: 'College',
  },
  {
    to: '/women/party.html',
    img: 'women/images2/party0.jpeg',
    alt: 'Party outfit',
    label: 'Party',
  },
  {
    to: '/women/traditional.html',
    img: 'women/images2/traditional0.jpeg',
    alt: 'Traditional outfit',
    label: 'Traditional',
  },
  {
    to: '/women/minimal.html',
    img: 'women/images2/minimal0.jpeg',
    alt: 'Minimal outfit',
    label: 'Minimal',
  },
  {
    to: '/women/y2k.html',
    img: 'women/images2/y2k0.jpeg',
    alt: 'Y2K outfit',
    label: 'Y2K',
  },
];

export default function WomenHubPage() {
  return (
    <div className="wrap">
      <div className="grid">
        {WOMEN_TILES.map((tile) => (
          <StyleGridTile key={tile.to} {...tile} />
        ))}
      </div>
    </div>
  );
}
