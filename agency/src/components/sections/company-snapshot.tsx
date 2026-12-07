import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ui/scroll-reveal";

export default function CompanySnapshot() {
  return (
    <div className="section-stat">
      <section className="stats-component-wrapper">
        <div className="padding-global is-2rem">
          <div className="container-large">
            <div className="section-padding-large">
              <div className="stats-component">
                <div className="stats-section-header">
                  <div className="max-width-large">
                    <ScrollReveal>
                      <div className="tagline-pill">
                        <div>About Northforge Labs</div>
                      </div>
                    </ScrollReveal>
                    <div className="margin-bottom margin-small">
                      <ScrollReveal delay={0.1}>
                        <h2 className="heading-style-h2 weight-medium">
                          Our company snapshot
                        </h2>
                      </ScrollReveal>
                    </div>
                    <ScrollReveal delay={0.2}>
                      <p className="text-size-medium">
                        Founded in Kashmir Valley, Northforge Labs is a
                        full-stack technology and creative agency building
                        custom software, design, automation, and digital growth
                        for modern brands.
                      </p>
                    </ScrollReveal>
                  </div>
                  <ScrollReveal delay={0.2}>
                    <div className="button-group">
                      <Link href="/contact" className="button">
                        <div className="button-text-item">Get in touch</div>
                      </Link>
                    </div>
                  </ScrollReveal>
                </div>

                <ScrollReveal delay={0.2}>
                  <div className="stats-list">
                    {/* Item 1: Square Card */}
                    <div className="stats-item">
                      <div className="margin-bottom margin-large">
                        <div className="stat-number">10+</div>
                      </div>
                      <div className="stat-item-content">
                        <h3 className="heading-style-h6">Team members</h3>
                        <div className="margin-top margin-xxsmall">
                          <p className="text-size-regular">
                            Our multidisciplinary team of engineers, designers,
                            and strategists turns complex ideas into reliable
                            digital products.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Item 2: Skyline Meeting Image */}
                    <div className="stat-image-wrapper">
                      <Image
                        src="/images/about/snapshot-studio.webp"
                        alt="Northforge Labs studio collaboration"
                        width={800}
                        height={533}
                        className="stat-image"
                        sizes="(max-width: 991px) 41vw, 27vw"
                      />
                    </div>

                    {/* Item 3: Dark Black Card */}
                    <div className="stats-item is-dark">
                      <div className="margin-bottom margin-large">
                        <div className="stat-number">8</div>
                      </div>
                      <div className="stat-item-content">
                        <h3 className="heading-style-h6">Core disciplines</h3>
                        <div className="margin-top margin-xxsmall">
                          <p className="text-size-regular">
                            From software development, UI/UX, and branding to
                            business automation, video production, and digital
                            marketing—we handle the full stack under one roof.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Item 4: Wide Lime Green Card (spans left to middle) */}
                    <div className="stats-item is-green is-wide">
                      <div className="margin-bottom margin-large">
                        <div className="stat-number">21+</div>
                      </div>
                      <div className="stat-item-content">
                        <h3 className="heading-style-h6">Happy clients</h3>
                        <div className="margin-top margin-xxsmall">
                          <p className="text-size-regular">
                            We&apos;ve partnered with startups, local
                            businesses, and organizations across India and
                            abroad—each with their own goals and challenges.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Item 5: Whiteboard Meeting Image */}
                    <div className="stat-image-wrapper">
                      <Image
                        src="/images/about/snapshot-brainstorm.webp"
                        alt="Northforge Labs brainstorming and wireframing session"
                        width={800}
                        height={533}
                        className="stat-image"
                        sizes="(max-width: 991px) 41vw, 27vw"
                      />
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
