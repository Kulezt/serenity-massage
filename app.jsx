const { useEffect, useState } = React;

const services = [
  {
    icon: "✦",
    title: "Swedish Massage",
    time: "60 / 90 min",
    price: "$100 / $140",
    text: "A classic, full-body therapeutic massage using long, gliding strokes, gentle kneading, and light-to-medium pressure. Designed to ease muscle tension, boost circulation, and calm the nervous system for complete head-to-toe relaxation.",
  },
  {
    icon: "◒",
    title: "Deep Tissue",
    time: "60 / 90 min",
    price: "$120 / $160",
    text: "A targeted, firm-pressure massage focused on releasing chronic muscle tension, knots, and deep-seated stiffness. Using slow, deliberate strokes and focused elbow or forearm pressure, this treatment restores mobility and relieves stubborn aches.",
  },
  {
    icon: "☾",
    title: "Prenatal Massage",
    time: "60 min",
    price: "$105",
    text: "A gentle, nurturing massage tailored specifically for expectant mothers. Using safe side-lying positioning and supportive bolstering, this session relieves lower back pain, hip tension, and swelling while promoting deep relaxation for mom and baby.",
  },
  {
    icon: "◌",
    title: "Hot Stone Ritual",
    time: "60 min",
    price: "$165",
    text: "A deeply warming therapy combining smooth, heated volcanic basalt stones with flowing massage strokes. The gentle heat penetrates tight muscles quickly, melting away deep tension, improving circulation, and inducing profound relaxation.",
  },
  {
    icon: "✧",
    title: "Nuru Massage (Erotic Massage)",
    time: "60 / 90 min",
    price: "$200 / $250",
    text: "An intimate, full-body sensory experience featuring smooth, flowing movements and specialised Nuru gel for a uniquely relaxing and indulgent experience.",
  },
  {
    icon: "✿",
    title: "Aromatherapy Massage",
    time: "60 / 90 min",
    price: "$100 / $135",
    text: "A calming, full-body massage enhanced with custom-blended pure essential oils. Combines smooth, rhythmic strokes with therapeutic plant extracts to ease stress, uplift your mood, and promote deep mental and physical balance..",
  },
  {
    icon: "☀",
    title: "Sports Massage",
    time: "60 / 90 min",
    price: "$110 / $145",
    text: "A targeted, high-impact massage designed for active bodies and athletes. Combines deep tissue techniques, trigger-point therapy, and assisted stretching to relieve muscle soreness, improve flexibility, and accelerate post-workout recovery.",
  },
  {
    icon: "❂",
    title: "Reflexology",
    time: "30 / 60 min",
    price: "$60 / $95",
    text: "A focused, therapeutic pressure-point treatment targeting specific reflex zones on the feet, hands, and ears that correspond to organs and systems throughout the body. Relieves tension, boosts energy flow, and promotes full-body balance and relaxation.",
  }

];

const prices = [
  ["Signature Calm", "60 minutes", "$100"],
  ["Extended Renewal", "90 minutes", "$140"],
  ["Deep Relief", "60 minutes", "$120"],
  ["Restorative Ritual", "120 minutes", "$165"],
];

const reviews = [
  {
    quote:
      "The kind of massage that makes you remember what it feels like to breathe fully. I walked out lighter in every way.",
    name: "Maya R.",
    detail: "Signature Calm · 5 stars",
  },
  {
    quote:
      "Incredibly attentive and intuitive. My shoulder pain had been lingering for months; one session made a real difference.",
    name: "Jordan T.",
    detail: "Deep Relief · 5 stars",
  },
  {
    quote:
      "Every detail is beautiful—from the tea to the music to the care. It feels like a small escape that actually lasts.",
    name: "Avery L.",
    detail: "Hot Stone Ritual · 5 stars",
  },
  {
    quote:
      "I was nervous about my first prenatal massage, but Jessica made me feel completely comfortable and supported. Highly recommend!",
    name: "Samantha K.",
    detail: "Prenatal Massage · 5 stars",
  },
  {
    quote:
      "I’ve been to many massage therapists, but this was the first time I felt truly understood. I left feeling renewed and cared for.",
    name: "Liam P.",
    detail: "Extended Renewal · 5 stars",
  },
  {
    quote:
      "The studio is serene and welcoming, and the massage itself was transformative. I can’t wait to come back.",
    name: "Olivia S.",
    detail: "Restorative Ritual · 5 stars",
  },
  {
    quote:
      "Jessica’s approach is both professional and deeply empathetic. I felt like my body was finally being heard.",
    name: "Ethan W.",
    detail: "Signature Calm · 5 stars",
  },
  {
    quote:
      "The attention to detail and the calming atmosphere made this experience truly special. I’ll be coming back for more!",
    name: "Sophia M.",
    detail: "Deep Relief · 5 stars",
  },
  {
    quote:
      "I’ve had many massages, but this was by far the most relaxing and rejuvenating. Jessica has a real gift.",
    name: "Noah B.",
    detail: "Hot Stone Ritual · 5 stars",
  },
  {
    quote:
      "From the moment I walked in, I felt at ease. The massage was tailored perfectly to my needs.",
    name: "Isabella C.",
    detail: "Prenatal Massage · 5 stars",
  },
  {
    quote:
      "I can’t recommend this place enough. The care and attention to detail are unmatched.",
    name: "Lucas D.",
    detail: "Extended Renewal · 5 stars",
  },
  {
    quote:
      "A truly exceptional experience. I left feeling lighter, calmer, and more centered than I have in years.",
    name: "Emma J.",
    detail: "Swedish Massage · 4 stars",
  },
];

const gallery = [
  [
    "images/msg-1.avif",
    "A tranquil treatment room",
  ],
  [
    'images/msg-2.avif',
    'Massage therapist preparing a treatment',
  ],
  [
  "images/msg-3.avif",
  "Relaxing massage treatment",
  ],
  [
    'images/msg-5.avif',
    'A massage therapist using hot stones',
  ],
  [
    "images/spa-complements.jpg",
    "Quiet moments of rest",
  ],
  
  [
    'images/gallery1.jpg',
    'A serene spa setting with soft lighting',
  ]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    document.body.classList.toggle("booking-open", bookingOpen);
    return () => document.body.classList.remove("booking-open");
  }, [bookingOpen]);

  const openBooking = () => {
    setSubmitted(false);
    setBookingOpen(true);
    setMenuOpen(false);
  };
  const nav = ["Services", "About", "Rates", "Gallery", "Reviews", "Contact"];

  const submitBooking = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(event.currentTarget);
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });
      setSubmitted(true);
    } catch {
      alert("We couldn't send your request. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header className="site-header">
        <a href="#top" className="logo" aria-label="Jessica home">
          <span>Jessica</span>
          <small>MASSAGE THERAPY</small>
          <h3>(SERENITY MASSAGE)</h3>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <i></i>
          <i></i>
        </button>
        <nav className={menuOpen ? "open" : ""}>
          {nav.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="nav-book" onClick={openBooking}>
            Book a session
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy">
            <p className="eyebrow">REST • RESTORE • RENEW</p>
            <h1>
              Come home
              <br />
              <em>to your body.</em>
            </h1>
            <p className="lead">
              Thoughtful, tailored bodywork for the life you live—and the ease
              you want to feel in it.
            </p>
            <div className="hero-actions">
              <button className="button" onClick={openBooking}>
                Book your session <span>↗</span>
              </button>
              <a href="#services" className="text-link">
                Explore treatments <span>↓</span>
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-shape"></div>
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1300&q=90"
              alt="A peaceful spa setting"
            />
            <div className="hero-note">
              <span>“</span>
              <p>Wellness begins with a pause.</p>
            </div>
          </div>
        </section>

        <section className="intro section-pad" aria-label="Welcome">
          <div>
            <p className="eyebrow">YOUR WELL-BEING, HELD GENTLY</p>
            <h2>
              A quieter place
              <br />
              to feel <em>better.</em>
            </h2>
          </div>
          <p className="intro-copy">
            At Jessica Massage, every session begins with listening. Whether you need
            to release long-held tension, recover after movement, or simply
            exhale, your treatment is created around you.
          </p>
          <a className="text-link" href="#about">
            Our approach <span>↗</span>
          </a>
        </section>

        <section id="services" className="services section-pad">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WAYS TO UNWIND</p>
              <h2>
                Made for your
                <br />
                <em>whole self.</em>
              </h2>
            </div>
            <p>
              Choose a treatment below, or let us help you find the one your
              body is asking for.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service, i) => (
              <article className="service-card" key={service.title}>
                <span className="service-number">0{i + 1}</span>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="service-meta">
                  <span>{service.time}</span>
                  <strong>{service.price}</strong>
                </div>
                <button onClick={openBooking}>
                  Book this treatment <span>↗</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1050&q=85"
              alt="Massage therapist preparing a relaxing space"
            />
            <div className="seal">
              INTENTIONAL
              <br />
              CARE
              <br />
              <b>✦</b>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">MEET YOUR THERAPIST</p>
            <h2>
              Care that meets
              <br />
              you <em>where you are.</em>
            </h2>
            <p>
              Hi, I’m Jessica. I’m a licensed massage therapist with over 5 years
              of experience helping people feel more at ease in their bodies.
            </p>
            <p>
              My work blends technical skill with quiet intuition. No two
              sessions are the same—because no two bodies, days, or stories are
              either.
            </p>
            <div className="credentials">
              <span>
                5+<small>YEARS OF CARE</small>
              </span>
              <span>
                1K<small>HAPPY CLIENTS</small>
              </span>
              <span>
                100%<small>YOU-CENTERED</small>
              </span>
            </div>
            <button className="text-link" onClick={openBooking}>
              Let’s work together <span>↗</span>
            </button>
          </div>
        </section>

        <section id="rates" className="rates section-pad">
          <div className="rates-content">
            <p className="eyebrow">SIMPLE, TRANSPARENT PRICING</p>
            <h2>
              Time made
              <br />
              for <em>you.</em>
            </h2>
            <p>
              All sessions include a brief consultation, customized
              aromatherapy, and time to settle back into your day.
            </p>
            <a href="#contact" className="text-link">
              Questions about booking? <span>↗</span>
            </a>
          </div>
          <div className="price-list">
            {prices.map(([name, duration, amount]) => (
              <div className="price-row" key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>{duration}</p>
                </div>
                <strong>{amount}</strong>
              </div>
            ))}
            <div className="rate-note">
              <span>✦</span>
              <p>
                New client? Receive $15 off your first 60- or 90-minute session.
              </p>
            </div>
          </div>
        </section>

        <section id="gallery" className="gallery section-pad">
          <div className="gallery-top">
            <div>
              <p className="eyebrow">THE SPACE</p>
              <h2>
                Come in.
                <br />
                <em>Exhale.</em>
              </h2>
            </div>
            <p>
              Our sunlit studio was created to feel warm, uncluttered, and
              entirely yours for the hour.
            </p>
          </div>
          <div className="gallery-grid">
            {gallery.map(([src, alt], i) => (
              <button
                key={src}
                className={`gallery-item g${i + 1}`}
                onClick={() => setActiveImage(i)}
                aria-label={`View ${alt}`}
              >
                <img src={src} alt={alt} />
                <span>
                  View <b>↗</b>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="reviews" className="reviews section-pad">
          <p className="eyebrow">KIND WORDS</p>
          <div className="review-mark">“</div>
          <div className="reviews-window" aria-live="polite">
            <div
              className="reviews-track"
              style={{ transform: `translateX(-${reviewIndex * 100}%)` }}
            >
              {reviews.map((review) => (
                <article className="review-slide" key={review.name}>
                  <blockquote>{review.quote}</blockquote>
                  <div className="review-author">
                    <strong>{review.name}</strong>
                    <span>{review.detail}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="review-controls">
            <button
              onClick={() =>
                setReviewIndex((i) => (i - 1 + reviews.length) % reviews.length)
              }
              aria-label="Previous review"
            >
              ←
            </button>
            <div className="review-dots">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setReviewIndex(i)}
                  className={i === reviewIndex ? "active" : ""}
                  aria-label={`Show review ${i + 1}`}
                ></button>
              ))}
            </div>
            <button
              onClick={() => setReviewIndex((i) => (i + 1) % reviews.length)}
              aria-label="Next review"
            >
              →
            </button>
          </div>
        </section>

        <section id="contact" className="contact section-pad">
          <div>
            <p className="eyebrow">START WITH A BREATH</p>
            <h2>
              Your reset is
              <br />
              <em>waiting.</em>
            </h2>
            <button className="button light" onClick={openBooking}>
              Book a session <span>↗</span>
            </button>
          </div>
          <div className="contact-details">
            <div>
              <small>VISIT</small>
              <p>
                Undisclosed location for privacy
                <br />

              </p>
            </div>
            <div>
              <small>CONNECT</small>
              <p>
                <a href="sms:+15715492188">Text (571) 549-2188</a>
                <br />
                <a href="mailto:jessycaa258@gmail.com">
                 jessycaa258@gmail.com
                </a>
              </p>
            </div>
            <div>
              <small>HOURS</small>
              <p>
                Mon–Fri 10am–8pm
                <br />
                Saturday 9am–7pm
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <a href="#top" className="logo">
          <span>Jessica</span>
          <small>MASSAGE THERAPY</small>
        </a>
        <p>© 2026 Jessica Massage Therapy. All rights reserved.</p>
        <div>
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
        </div>
      </footer>

      {bookingOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={() => setBookingOpen(false)}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setBookingOpen(false)}
              aria-label="Close booking form"
            >
              ×
            </button>
            {submitted ? (
              <div className="success">
                <span>✦</span>
                <h2>You’re all set.</h2>
                <p>
                  Thank you—we’ll be in touch shortly to confirm your preferred
                  time.
                </p>
                <button
                  className="button"
                  onClick={() => setBookingOpen(false)}
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">BOOK YOUR SESSION</p>
                <h2 id="book-title">
                  A little time
                  <br />
                  <em>for you.</em>
                </h2>
                <form name="booking-request" onSubmit={submitBooking}>
                  <input type="hidden" name="form-name" value="booking-request" />
                  <p className="hidden-field">
                    <label>
                      Don’t fill this out if you’re human: <input name="bot-field" />
                    </label>
                  </p>
                  <label>
                    Full name
                    <input name="full-name" required placeholder="Your name" />
                  </label>
                  <label>
                    Email address
                    <input name="email" required type="email" placeholder="you@email.com" />
                  </label>
                  <label>
                    Phone number
                    <input name="phone" required type="tel" placeholder="(555) 123-4567" />
                  </label>
                  <label>
                    City or ZIP code
                    <input name="location" required placeholder="Your city or ZIP code" />
                  </label>
                  <label>
                    Preferred treatment
                    <select name="treatment" required defaultValue="">
                      <option disabled value="">
                        Select a treatment
                      </option>
                      {services.map((s) => (
                        <option key={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Preferred date
                    <input name="preferred-date" required type="date" />
                  </label>
                  <button className="button" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Request appointment"} <span>↗</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {activeImage !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={gallery[activeImage][1]}
          onMouseDown={() => setActiveImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close image"
          >
            ×
          </button>
          <button
            className="lightbox-nav previous"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((index) => (index - 1 + gallery.length) % gallery.length);
            }}
            aria-label="Previous image"
          >
            ←
          </button>
          <figure onMouseDown={(event) => event.stopPropagation()}>
            <img src={gallery[activeImage][0]} alt={gallery[activeImage][1]} />
            <figcaption>{gallery[activeImage][1]}</figcaption>
          </figure>
          <button
            className="lightbox-nav next"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((index) => (index + 1) % gallery.length);
            }}
            aria-label="Next image"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
