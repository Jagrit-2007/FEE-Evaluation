import { Fragment } from 'react';
import { resolveAssetUrl } from '../utils/assets';

function noopLookbook() {}

export default function WomenShowcasePage() {
  return (
    <Fragment>
      <section
        id="aboutus"
        className="editorial-statement about-target"
        style={{ paddingTop: '6rem', paddingBottom: '6rem' }}
      >
        <h2 className="serif" style={{ fontSize: '3.2rem' }}>
          About Elossence
        </h2>
        <p>
          Elossence is your premier luxury fashion discovery platform. We curate
          and recommend the finest clothing collections from across the globe for
          both men and women. Rather than manufacturing our own garments, we act
          as your personal style compass—exploring the vast fashion landscape to
          suggest everything from high-end designer pieces to elevated everyday
          essentials.
        </p>
        <ul
          style={{
            textAlign: 'left',
            maxWidth: '550px',
            margin: '2rem auto 0',
            color: 'var(--plum-soft)',
            lineHeight: 2,
          }}
        >
          <li>
            <strong>Expert Curation</strong> — Handpicked recommendations across
            luxury, contemporary, and heritage labels
          </li>
          <li>
            <strong>The Men&apos;s Edit</strong> — Discovered pieces ranging
            from sharp tailoring to refined streetwear
          </li>
          <li>
            <strong>The Women&apos;s Edit</strong> — Curated selections blending
            fluid elegance with architectural structure
          </li>
          <li>
            <strong>Comprehensive Style Guides</strong> — Tailored suggestions for
            every occasion, aesthetic, and mood
          </li>
          <li>
            <strong>Uncompromising Standards</strong> — Spotlighting brands that
            prioritize premium fabrics and exceptional design
          </li>
        </ul>
      </section>

      <section className="wf-hero">
        <h1 className="serif">The Women&apos;s Edit</h1>
        <p>
          Six curated looks in warm, earthbound tones. Tap any look to see the
          outfit breakdown.
        </p>
      </section>

      <main className="wf-grid">
        <div className="wf-block">
          <img
            className="wf-block-img"
            src={resolveAssetUrl('images/chic.jpeg')}
            alt="Street wear"
          />

          <div className="wf-overlay">
            <h3 className="wf-title serif">Streetwear</h3>

            <p className="wf-desc">
              Relaxed silhouettes, oversized utility fits, warm brown layers, and
              clean urban edge.
            </p>

            <button
              className="wf-btn"
              onClick={() => noopLookbook('Streetwear')}
            >
              Explore Outfits
            </button>
          </div>
        </div>

        <div className="wf-block">
          <img
            className="wf-block-img"
            src={resolveAssetUrl('images/sumfit.jpeg')}
            alt="Summer Fit"
          />

          <div className="wf-overlay">
            <h3 className="wf-title serif">Summer Fits</h3>

            <p className="wf-desc">
              Sleek earth-tone crop tops, relaxed cargo trousers, and bronzed
              golden aesthetics.
            </p>

            <button
              className="wf-btn"
              onClick={() => noopLookbook('Summer Fits')}
            >
              Explore Outfits
            </button>
          </div>
        </div>

        <div className="wf-block">
          <img
            className="wf-block-img"
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80"
            alt="Winter Fits"
          />

          <div className="wf-overlay">
            <h3 className="wf-title serif">Winter Fits</h3>

            <p className="wf-desc">
              Heavy trench coats, chocolate brown faux fur, structured blazers,
              and layered street luxury.
            </p>

            <button
              className="wf-btn"
              onClick={() => noopLookbook('Winter Fits')}
            >
              Explore Outfits
            </button>
          </div>
        </div>

        <div className="wf-block">
          <img
            className="wf-block-img"
            src={resolveAssetUrl('images/atmfit.jpeg')}
            alt="Autumn Look"
          />

          <div className="wf-overlay">
            <h3 className="wf-title serif">Autumn Look</h3>

            <p className="wf-desc">
              Deep caramel knits, mocha leather pants, and rich vintage
              streetwear vibes.
            </p>

            <button
              className="wf-btn"
              onClick={() => noopLookbook('Autumn Look')}
            >
              Explore Outfits
            </button>
          </div>
        </div>

        <div className="wf-block wf-block-wide">
          <img
            className="wf-block-img"
            src={resolveAssetUrl('images/toppick.jpeg')}
            alt="Top Picks"
          />

          <div className="wf-overlay">
            <h3 className="wf-title serif">Top Picks</h3>

            <p className="wf-desc">
              The most iconic street style looks defined by high-contrast bronze
              and dark aesthetic tones.
            </p>

            <button
              className="wf-btn"
              onClick={() => noopLookbook('Top Picks')}
            >
              Explore Outfits
            </button>
          </div>
        </div>
      </main>

      <div className="wf-page-overlay" id="pageOverlay">
        <button className="wf-close-btn" onClick={() => noopLookbook()}>
          Close ✕
        </button>

        <div className="wf-overlay-header">
          <h2 className="serif" id="overlayTitle">
            Category
          </h2>

          <p>Outfit Inspiration</p>
        </div>

        <div className="wf-lookbook-grid" id="lookbookGrid"></div>
      </div>
    </Fragment>
  );
}
