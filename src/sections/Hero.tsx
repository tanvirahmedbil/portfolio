import { Download, Mail } from 'lucide-react'
import profilePhoto from '../assets/profile-photo.webp'
import profilePhotoSm from '../assets/profile-photo-384.webp'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 className="hero__title">
            <span className="hero__line"><span>I get brands</span></span>{' '}
            <span className="hero__line"><span>found on</span></span>{' '}
            <span className="hero__last">
              <span className="hero__line"><span>Google</span></span>
              <span className="hero__dot" aria-hidden="true"><span /></span>
            </span>
          </h1>
          <p className="lead hero__lead">
            <strong>Md. Tanvir Ahmed</strong>, search engine marketer. SEO and Google Ads/PPC specialist in Dhaka.
          </p>
          <div className="hero__actions">
            <a href="/Tanvir_Ahmed_CV_Resume.pdf" download className="btn btn--primary">
              <Download size={18} aria-hidden="true" /> Download my resume
            </a>
            <a href="mailto:tanvirahmed.mt@gmail.com" className="btn btn--quiet">
              <Mail size={18} aria-hidden="true" /> Get in touch
            </a>
          </div>
        </div>
        <div className="hero__portrait">
          {/* scripts/prerender.mjs finds this image by its attribute order (src, srcset, sizes … fetchpriority) to preload it */}
          <img src={profilePhoto} srcSet={`${profilePhotoSm} 384w, ${profilePhoto} 768w`}
            sizes="(min-width: 60rem) 34vw, (min-width: 40rem) 50vw, 72vw"
            alt="Md. Tanvir Ahmed" width={768} height={960} decoding="async" {...{ fetchpriority: 'high' }} />
        </div>
      </div>
    </section>
  )
}
