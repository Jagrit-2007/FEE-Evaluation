import { Link } from 'react-router-dom';
import { resolveAssetUrl } from '../utils/assets';

export default function StyleGridTile({ to, img, alt, label }) {
  return (
    <Link className="tile" to={to}>
      <img src={resolveAssetUrl(img)} alt={alt} />
      <div className="tile-label">{label}</div>
    </Link>
  );
}
