import { Link } from 'react-router'
import { FiArrowRight } from 'react-icons/fi'
import portrait from '../../assets/images/MyPic.png'
import { BouncyHeading, StreamingText, bounce } from '../AnimatedText'
import { SocialLinks } from '../Layout'
import './index.css'

export default function Home() {
  return (
    <>
      <title>David Fatokun | IT &amp; Web Support</title>
      <meta
        name="description"
        content="Meet David Fatokun, learn about his background in IT and Web support, and get in touch."
      />
      <section className="hero wrap" aria-labelledby="name">
        <div className="intro">
          <p className="eyebrow" onPointerEnter={bounce}>
            <StreamingText byLetter>IT &amp; Web Support</StreamingText>
          </p>
          <BouncyHeading id="name">David Fatokun.</BouncyHeading>
          <p className="description">
            <StreamingText>
              I provide IT and Web support.
            </StreamingText>
          </p>
          <div className="intro-links">
            <Link to="/about/" className="button primary">
              About me <FiArrowRight aria-hidden="true" />
            </Link>
            <SocialLinks labelPrefix="David on " />
          </div>
        </div>
        <img
          className="portrait"
          src={portrait}
          width="1952"
          height="2496"
          fetchPriority="high"
          alt="David Fatokun in a blue graduation gown"
        />
      </section>
    </>
  )
}
