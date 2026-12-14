import { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { OUTFIT_PAGES } from '../data/outfitPages';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { useToast } from '../hooks/useToast';
import { resolveAssetUrl } from '../utils/assets';
import WishlistButton from '../components/WishlistButton';

function resolveFolderAsset(folder, imgPath) {
  if (!imgPath || imgPath.startsWith('http') || imgPath.startsWith('data:')) {
    return imgPath;
  }
  const clean = imgPath.replace(/^\.\//, '');
  if (clean.startsWith(folder + '/')) {
    return clean;
  }
  return `${folder}/${clean}`;
}

export default function OutfitDetailPage({ folder, slug }) {
  const data = OUTFIT_PAGES[`${folder}/${slug}`];
  const { addRecentlyViewed } = useRecentlyViewed();
  const { showToast } = useToast();

  const heroImagePath = data ? resolveFolderAsset(folder, data.heroImg) : '';

  useEffect(() => {
    if (!data) return;
    const gender = folder === 'men' ? 'Men' : 'Women';
    addRecentlyViewed({
      id: `${gender.toLowerCase()}-${data.heading.toLowerCase()}`,
      name: `${gender}'s ${data.heading} Ensemble`,
      category: `${gender} · ${data.heading}`,
      image: heroImagePath,
      url: `${folder}/${data.filename}`,
    });
  }, [data, folder, heroImagePath, addRecentlyViewed]);

  if (!data) return null;

  function handleCardClick(card) {
    const gender = folder === 'men' ? 'Men' : 'Women';
    const resolvedImg = resolveFolderAsset(folder, card.img);
    addRecentlyViewed({
      id:
        'card-' +
        card.caption
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '-')
          .slice(0, 20),
      name: card.caption,
      category: `${gender} · Look`,
      image: resolvedImg,
      url: `${folder}/${data.filename}`,
    });
    showToast(`Added "${card.caption}" to Recently Viewed.`, '✦');
  }

  return (
    <Fragment>
      <Link className="back" to={data.backTo}>
        &larr; Back
      </Link>

      <div className="hero-split">
        <div className="hero-img">
          <img src={resolveAssetUrl(heroImagePath)} alt={data.heroAlt} />
        </div>
        <div className="hero-text">
          <div className="eyebrow">{data.eyebrow}</div>
          <h1>{data.heading}</h1>
          <p>{data.description}</p>
          <div className="theme-box">
            <div className="theme-label">Color theme to try</div>
            <div className="swatches">
              {data.swatches.map((swatch) => (
                <Fragment key={swatch.name}>
                  <span
                    className="swatch"
                    style={{ background: swatch.color }}
                  ></span>
                  <div className="swatch-name">{swatch.name}</div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="more">
        <div className="section-tag">{data.sectionTag}</div>
        <div className="section-sub">{data.sectionSub}</div>

        <div className="more-grid">
          {data.cards.map((card) => {
            const cardImgPath = resolveFolderAsset(folder, card.img);
            return (
              <div
                className="card"
                key={card.wishlistId}
                style={{ cursor: 'pointer' }}
                onClick={() => handleCardClick(card)}
              >
                <div className="outfit-image">
                  <img src={resolveAssetUrl(cardImgPath)} alt={card.alt} />
                  <WishlistButton
                    id={card.wishlistId}
                    name={card.wishlistName}
                    image={card.wishlistImage}
                    category={card.wishlistCategory}
                  />
                </div>
                <div className="card-cap">{card.caption}</div>
              </div>
            );
          })}
        </div>
      </div>
    </Fragment>
  );
}
