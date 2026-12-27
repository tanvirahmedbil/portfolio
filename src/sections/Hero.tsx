import profilePhoto from '../assets/profile-photo.webp'
import profilePhotoSm from '../assets/profile-photo-384.webp'
import { questions } from '../data'
import { Icon } from '../icons'
import { vars } from '../shared'
import { CV, EMAIL } from '../site'

const SLATS = [4, 1, 6, 2, 0, 5, 3, 7, 2]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="slab">
          <h1>{questions[0].q}</h1>
          <a className="round" href="#portfolio" aria-label="See the client results"><Icon name="search" size={24} /></a>
        </div>
        <div className="reply on-field">
          <div className="reply__text">
            <p className="answer" aria-label="I do."><span aria-hidden="true">I</span>{' '}<span aria-hidden="true">do.</span></p>
            <div className="reply__foot">
              <p className="lead">I’m Md. Tanvir Ahmed, an SEO and Google Ads/PPC specialist in Dhaka.</p>
              <div className="actions">
                <a className="btn btn--go" href={CV} download><Icon name="download" />Get my résumé</a>
                <a className="btn btn--line" href={`mailto:${EMAIL}`}><Icon name="mail" />Email me</a>
              </div>
            </div>
          </div>
          <div className="reply__face">
            {/* scripts/prerender.mjs finds this image by its attribute order (src, srcset, sizes … fetchpriority) to preload it */}
            <img src={profilePhoto} srcSet={`${profilePhotoSm} 384w, ${profilePhoto} 768w`} sizes="(min-width: 60rem) 40vw, 92vw"
              width={768} height={960} alt="Md. Tanvir Ahmed in a striped shirt and clear glasses" {...{ fetchpriority: 'high' }} />
            <div className="slats" aria-hidden="true">{SLATS.map((n, k) => <i key={k} style={vars({ i: n })} />)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
