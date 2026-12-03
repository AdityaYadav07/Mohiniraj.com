export function Contact() {
  return `
    <section class="contact-page">

      <!-- HERO SECTION -->
      <div class="contact-hero">
        <div class="contact-container" data-aos="fade-up">

          <span class="contact-eyebrow">
            <i class="bi bi-chat-square-text"></i>
            CONTACT
          </span>

          <h1>Enquire about <span>stencils</span></h1>

          <p>
            Have a question about our products, custom bulk orders, or
            shipping to your location? Send us a message and our team
            will get back to you shortly.
          </p>

        </div>
      </div>

      <!-- MAIN CONTACT SECTION -->
      <div class="contact-container contact-main">

        <div class="contact-grid">

          <!-- LEFT: ENQUIRY FORM -->
          <div
            class="contact-form-card"
            data-aos="fade-right"
            data-aos-delay="100"
          >

            <div class="contact-card-heading">

              <div class="contact-icon">
                <i class="bi bi-envelope-paper"></i>
              </div>

              <div>
                <span class="contact-small-label">ENQUIRY FORM</span>
                <h2>Send us a message</h2>
              </div>

            </div>

            <form id="contactEnquiryForm">

              <div class="contact-form-grid">

                <!-- FULL NAME -->
                <div class="contact-field">
                  <label for="contactName">
                    Full Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="contactName"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  >
                </div>

                <!-- PHONE -->
                <div class="contact-field">
                  <label for="contactPhone">
                    Phone / WhatsApp Number <span>*</span>
                  </label>

                  <div class="contact-phone-input">
                    <span>+91</span>

                    <input
                      type="tel"
                      id="contactPhone"
                      name="phone"
                      placeholder="Enter 10-digit number"
                      maxlength="10"
                      inputmode="numeric"
                      pattern="[6-9][0-9]{9}"
                      required
                    >
                  </div>
                </div>

                <!-- EMAIL -->
                <div class="contact-field">
                  <label for="contactEmail">
                    Email Address <small>(optional)</small>
                  </label>

                  <input
                    type="email"
                    id="contactEmail"
                    name="email"
                    placeholder="yourname@example.com"
                  >
                </div>

                <!-- CITY -->
                <div class="contact-field">
                  <label for="contactCity">City</label>

                  <input
                    type="text"
                    id="contactCity"
                    name="city"
                    placeholder="e.g. Nashik, Pune"
                    value="Nashik"
                  >
                </div>

                <!-- INTERESTED DESIGN -->
                <div class="contact-field">
                  <label for="contactDesign">Interested design</label>

                  <select id="contactDesign" name="design">

                    <option value="">
                      Select a design (optional)
                    </option>

                    <optgroup label="Design Categories">
                      <option value="Sanskar Bharti">Sanskar Bharti</option>
                      <option value="South Indian Kolam">South Indian Kolam</option>
                      <option value="Padmaja">Padmaja</option>
                      <option value="Symbolic Patterns">Symbolic Patterns</option>
                    </optgroup>

                    <optgroup label="Popular Stencils">
                      <option value="Alpana Set">Alpana Set</option>
                      <option value="Border Patti">Border Patti</option>
                    </optgroup>

                    <optgroup label="Other Enquiries">
                      <option value="Multiple Designs">Multiple Designs</option>
                      <option value="Custom Design">Custom Design</option>
                      <option value="Bulk Order">Bulk Order</option>
                      <option value="Other Enquiry">Other Enquiry</option>
                    </optgroup>

                  </select>
                </div>

                <!-- QUANTITY -->
                <div class="contact-field">
                  <label for="contactQuantity">Quantity</label>

                  <input
                    type="number"
                    id="contactQuantity"
                    name="quantity"
                    placeholder="e.g. 10"
                    min="1"
                  >
                </div>

                <!-- MESSAGE -->
                <div class="contact-field contact-field-full">
                  <label for="contactMessage">
                    Your Message <span>*</span>
                  </label>

                  <textarea
                    id="contactMessage"
                    name="message"
                    rows="5"
                    placeholder="Tell us which designs you are interested in and when you need them."
                    required
                  ></textarea>
                </div>

              </div>

              <!-- SUBMIT -->
              <button type="submit" class="contact-submit-btn">
                <span>Send Message</span>
                <i class="bi bi-arrow-right"></i>
              </button>

              <p class="contact-form-note">
                <i class="bi bi-shield-check"></i>
                Your enquiry details will be shared with our team on WhatsApp.
              </p>

            </form>

          </div>

          <!-- RIGHT: CONTACT DETAILS -->
          <div
            class="contact-info-column"
            data-aos="fade-left"
            data-aos-delay="200"
          >

            <!-- DIRECT CONTACT -->
            <div class="contact-info-card">

              <span class="contact-small-label">
                REACH US DIRECTLY
              </span>

              <h2>We're here to help</h2>

              <!-- PHONE -->
              <a href="tel:+918530444266" class="contact-info-item">

                <span class="contact-info-icon">
                  <i class="bi bi-telephone"></i>
                </span>

                <span class="contact-info-text">
                  <small>Call us</small>
                  <strong>085304 44266</strong>
                </span>

                <i class="bi bi-arrow-up-right contact-info-arrow"></i>

              </a>

              <!-- EMAIL -->
              <a
                href="mailto:mohinirajrangoli@gmail.com"
                class="contact-info-item"
              >

                <span class="contact-info-icon">
                  <i class="bi bi-envelope"></i>
                </span>

                <span class="contact-info-text">
                  <small>Email us</small>
                  <strong>mohinirajrangoli@gmail.com</strong>
                </span>

                <i class="bi bi-arrow-up-right contact-info-arrow"></i>

              </a>

              <!-- ADDRESS -->
              <div class="contact-info-item contact-address-item">

                <span class="contact-info-icon">
                  <i class="bi bi-geo-alt"></i>
                </span>

                <span class="contact-info-text">
                  <small>Visit us</small>

                  <strong>
                    No. 81/82, 81, Ambad - Uttam Nagar Rd,
                    Saigram Nagar, Jai Hind Colony, Mahajan Nagar,
                    Nashik, Maharashtra 422010
                  </strong>
                </span>

              </div>

              <!-- DELIVERY -->
              <div class="contact-delivery-note">
                <i class="bi bi-truck"></i>

                <p>
                  Direct delivery in Nashik & Pune |
                  Shipping available across India.
                </p>
              </div>

              <!-- WHATSAPP -->
              <a
                href="https://wa.me/918530444266"
                target="_blank"
                rel="noopener noreferrer"
                class="contact-whatsapp-btn"
              >

                <i class="bi bi-whatsapp"></i>
                <span>Enquire on WhatsApp</span>
                <i class="bi bi-arrow-up-right"></i>

              </a>

            </div>

            <!-- SOCIAL CARD -->
            <div
              class="contact-social-card"
              data-aos="fade-up"
              data-aos-delay="150"
            >

              

              <div class="contact-social-content">

                <span class="contact-small-label">FOLLOW US</span>

                <h3>Stay inspired</h3>

                <p>
                  See our latest rangoli designs, festive offers and
                  behind-the-scenes work.
                </p>

                <!-- INSTAGRAM + FACEBOOK IN ONE CONTAINER -->
                <div class="contact-social-links">

                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on Instagram"
                  >
                    <i class="bi bi-instagram"></i>
                    Instagram
                    <i class="bi bi-arrow-up-right"></i>
                  </a>

                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on Facebook"
                  >
                    <i class="bi bi-facebook"></i>
                    Facebook
                    <i class="bi bi-arrow-up-right"></i>
                  </a>

                </div>

              </div>
            </div>

          </div>

        </div>

        <!-- MAP SECTION -->
        <div class="contact-map-section" data-aos="fade-up">

          <div class="contact-map-heading">

            <div>
              <span class="contact-small-label">OUR LOCATION</span>
              <h2>Find us</h2>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Ambad+Uttam+Nagar+Road+Nashik+Maharashtra+422010"
              target="_blank"
              rel="noopener noreferrer"
              class="contact-map-link"
            >
              Get Directions
              <i class="bi bi-arrow-up-right"></i>
            </a>

          </div>

          <div
            class="contact-map-frame"
            data-aos="zoom-in"
            data-aos-delay="100"
          >

            <iframe
              src="https://maps.google.com/maps?q=Ambad%20Uttam%20Nagar%20Road%2C%20Nashik%2C%20Maharashtra%20422010&t=&z=14&ie=UTF8&iwloc=&output=embed"
              title="Mohiniraj Rangoli Location"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>

          </div>

        </div>

      </div>

    </section>
  `;
}


/* =========================================
   CONTACT FORM FUNCTIONALITY
========================================= */

export function initContact() {

  // REFRESH AOS AFTER PAGE RENDER
  if (window.AOS) {
    window.AOS.refresh();
  }

  const form = document.getElementById("contactEnquiryForm");

  if (!form || form.dataset.initialized === "true") return;

  form.dataset.initialized = "true";

  form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const city = document.getElementById("contactCity").value.trim();
    const design = document.getElementById("contactDesign").value;
    const quantity = document.getElementById("contactQuantity").value;
    const message = document.getElementById("contactMessage").value.trim();

    // PHONE VALIDATION
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    // WHATSAPP MESSAGE
    const whatsappMessage = `
Hello Mohiniraj Rangoli,

I would like to enquire about your rangoli stencils.

Name: ${name}
Phone: +91 ${phone}
Email: ${email || "Not provided"}
City: ${city || "Not provided"}
Interested Design: ${design || "Not specified"}
Quantity: ${quantity || "Not specified"}

Message:
${message}

Thank you.
    `.trim();

    // OPEN WHATSAPP
    const whatsappURL =
      "https://wa.me/918530444266?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });

}