import StyleGridTile from '../components/StyleGridTile';

const MEN_TILES = [
  {
    to: '/men/casual.html',
    img: 'men/images/casual fr.jpg',
    alt: 'Casual outfit',
    label: 'Casual',
  },
  {
    to: '/men/formal.html',
    img: 'men/images/Formal outfit.jpg',
    alt: 'Formal outfit',
    label: 'Formal',
  },
  {
    to: '/men/college.html',
    img: 'men/images/college outfit.jpg',
    alt: 'College outfit',
    label: 'College',
  },
  {
    to: '/men/party.html',
    img: 'men/images/party.jpg',
    alt: 'Party outfit',
    label: 'Party',
  },
  {
    to: '/men/streetwear.html',
    img: 'men/images/Streetwear outfit.jpg',
    alt: 'Streetwear outfit',
    label: 'Streetwear',
  },
  {
    to: '/men/traditional.html',
    img: 'men/images/Traditional outfit.jpg',
    alt: 'Traditional outfit',
    label: 'Traditional',
  },
  {
    to: '/men/minimal.html',
    img: 'men/images/Minimal outfit.jpg',
    alt: 'Minimal outfit',
    label: 'Minimal',
  },
  {
    to: '/men/y2k.html',
    img: 'men/images/Y2K outfit.jpg',
    alt: 'Y2K outfit',
    label: 'Y2K',
  },
];

export default function MenHubPage() {
  return (
    <div className="wrap">
      <div className="grid">
        {MEN_TILES.map((tile) => (
          <StyleGridTile key={tile.to} {...tile} />
        ))}
      </div>
    </div>
  );
}
