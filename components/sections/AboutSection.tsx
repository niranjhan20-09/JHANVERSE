import { Reveal } from "@/components/animations/Reveal";

/**
 * Editorial About section displaying solely the owner's personal narrative.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-[var(--nav-height)] border-t border-border-subtle bg-void py-24 md:py-28"
    >
      <div className="studio-container">
        <Reveal>
          <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-ink-secondary md:text-lg md:leading-[1.78]">
            <h2
              id="about-heading"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl md:text-5xl pb-2"
            >
              A little about me.
            </h2>

            <p>
              I&apos;m Niranjhan, an undergraduate Artificial Intelligence and Data Science
              student, aspiring engineer, and someone who is endlessly curious about how
              things work and how they can be made better.
            </p>

            <p>
              I&apos;m fascinated by the intersection of technology, creativity, and human
              ambition. Whether it&apos;s experimenting with AI, building software,
              exploring new ideas, or working on projects that solve real-world problems,
              I enjoy turning curiosity into something tangible.
            </p>

            <p>
              My journey so far has been a mix of learning, experimenting, and figuring
              things out along the way. I&apos;ve been involved in projects like{" "}
              <strong className="font-semibold text-ink-primary">CivicEye</strong>, a
              civic-tech initiative focused on making community reporting more accessible,
              and explored ideas across AI, software development, and product building. My
              contributions span growth, marketing, outreach, and the broader process of
              bringing ideas to life.
            </p>

            <p>
              Beyond academics and technology, I&apos;m deeply interested in
              entrepreneurship, design, fitness, and combat sports. I admire people who
              combine discipline with an almost unreasonable willingness to pursue
              difficult goals. Legends like Alex Hormozi, David Goggins, and Islam
              Makhachev inspire different aspects of that mindset.
            </p>

            <p>
              I believe in understanding things from the ground up. I don&apos;t want to
              simply use tools or follow instructions; I want to understand the systems
              behind them, question how they work, and eventually build things
              independently. AI is an incredible collaborator, but curiosity, judgment,
              and the willingness to learn should always remain human.
            </p>

            <p>
              I&apos;m still early in the journey, and that&apos;s exactly what makes it
              exciting.
            </p>

            <p className="font-semibold text-ink-primary">
              I&apos;m here to learn, build, experiment, fail, improve, and keep moving
              forward.
            </p>

            <p className="text-ink-primary">Welcome to my digital universe!</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
