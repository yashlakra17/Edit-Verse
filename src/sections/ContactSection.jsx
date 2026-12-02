import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { serviceOptions } from "../data/services";

/* ==========================================================
   EDITVERSE CONTACT CONFIGURATION
========================================================== */

const ACCESS_KEY = "c4303d08-f301-49fd-9f8f-3d69d55b464f";

const CONTACT_EMAIL = "editverse151@gmail.com";
const CONTACT_PHONE = "+919220109297";

/* ==========================================================
   FORM INITIAL VALUES
========================================================== */

const empty = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

/* ==========================================================
   FORM VALIDATION
========================================================== */

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!/^[+()\d\s-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (values.company.trim().length < 2) {
    errors.company = "Please enter your company name.";
  }

  if (!values.service) {
    errors.service = "Please select a service.";
  }

  if (values.message.trim().length < 20) {
    errors.message = "Please describe your project in at least 20 characters.";
  }

  return errors;
}

/* ==========================================================
   FRAMER MOTION ANIMATIONS
========================================================== */

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ==========================================================
   CONTACT SECTION COMPONENT
========================================================== */

export default function ContactSection({ heading = "h2" }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
 

  /* ---------- Form Input Handler ---------- */

  const change = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: undefined,
      }));
    }

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  /* ---------- Web3Forms Submission ---------- */

  const submit = async (event) => {
    event.preventDefault();

    const foundErrors = validate(values);

    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      document.getElementById(Object.keys(foundErrors)[0])?.focus();
      return;
    }

    if (!ACCESS_KEY) {
      setErrorMessage("Contact form configuration is missing.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const formData = new FormData(event.currentTarget);

      formData.append("access_key", ACCESS_KEY);
      formData.append("subject", `New EDITVERSE Enquiry - ${values.company}`);
      formData.append("from_name", "EDITVERSE Website");
      formData.append("replyto", values.email);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to send your enquiry.");
      }

  
      setValues({ ...empty });
      setErrors({});
      setStatus("sent");
    } catch (error) {
      setStatus("idle");

      setErrorMessage(
        error.message || "Something went wrong. Please try again.",
      );
    }
  };

  /* ---------- WhatsApp Link ---------- */

  const whatsappUrl = `https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`;

  /* ---------- Email Link ---------- */

  const emailUrl = `mailto:${CONTACT_EMAIL}`;

  /* ---------- Phone Link ---------- */

  const phoneUrl = `tel:${CONTACT_PHONE}`;

  /* ==========================================================
     CONTACT SECTION UI
  ========================================================== */

  return (
    <section
      className="section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        {/* ---------- Section Heading ---------- */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
        >
          <SectionHeading
            id="contact-title"
            as={heading}
            title="Let's build your next"
            accent="project"
            text="Have an idea? Tell us about it. Let's turn your vision into something extraordinary."
          />
        </motion.div>

        {/* ---------- Contact Grid ---------- */}

        <div className="contact-grid">
          {/* ==================================================
              CONTACT ENQUIRY FORM
          ================================================== */}

          <AnimatePresence mode="wait">
            
<motion.div
  key="success"
  className="success-box glass contact-success"
  initial={{ opacity: 0, scale: 0.9, y: 30 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.9 }}
  transition={{ duration: 0.5, ease: "easeOut" }}
  role="status"
>
  {/* Animated Success Icon */}
  <motion.div
    className="success-mark"
    initial={{ scale: 0, rotate: -90 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{
      type: "spring",
      stiffness: 180,
      damping: 12,
      delay: 0.15,
    }}
  >
    <CheckCircle2 size={42} strokeWidth={1.7} />
  </motion.div>

  {/* Success Heading */}
  <motion.span
    className="success-eyebrow"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
  >
    <Sparkles size={14} />
    INQUIRY RECEIVED
  </motion.span>

  <motion.h3
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.35 }}
  >
    You're on our radar!
  </motion.h3>

  <motion.p
    className="success-description"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
  >
    Thank you for choosing EDITVERSE. Your project details have
    been received. We're excited to explore your vision and
    create something extraordinary together.
  </motion.p>

  {/* What's Next */}
  <motion.div
    className="success-next"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
  >
    <h4>What happens next?</h4>

    <div className="success-steps">
      <div className="success-step">
        <span className="success-step-number">01</span>
        <div>
          <h5>We review your brief</h5>
          <p>Our team reviews your project requirements and ideas.</p>
        </div>
      </div>

      <div className="success-step">
        <span className="success-step-number">02</span>
        <div>
          <h5>We connect with you</h5>
          <p>We'll get in touch to discuss your project in more detail.</p>
        </div>
      </div>

      <div className="success-step">
        <span className="success-step-number">03</span>
        <div>
          <h5>We plan the vision</h5>
          <p>We'll explore the creative direction for your brand.</p>
        </div>
      </div>
    </div>
  </motion.div>

  {/* Action Buttons */}
  <motion.div
    className="success-actions"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.65 }}
  >
    <Button
      href="#work"
      icon={<ArrowUpRight size={18} />}
    >
      Explore Our Work
    </Button>

    <Button
      href={whatsappUrl}
      className="btn-whatsapp"
      icon={<MessageCircle size={18} />}
    >
      Chat on WhatsApp
    </Button>
  </motion.div>

  <motion.div
    className="success-footer"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.8 }}
  >
    <span>EDITVERSE</span>
    <p>Ideas into Impact.</p>
  </motion.div>

  <button
    type="button"
    className="success-another"
    onClick={() => {
      setStatus("idle");
      setErrorMessage("");
      setValues({ ...empty });
    }}
  >
    Send another inquiry
  </button>
</motion.div>
 : (
              /* ---------- Enquiry Form ---------- */

              <motion.form
                key="form"
                className="contact-form glass"
                onSubmit={submit}
                noValidate
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={container}
              >
                {/* ---------- Form Heading ---------- */}

                <div className="contact-form-heading">
                  <span className="contact-kicker">
                    <Sparkles size={15} />
                    START A PROJECT
                  </span>

                  <h3>Tell us what you're imagining.</h3>

                  <p>Fill in the details and let's make it happen.</p>
                </div>

                {/* ---------- Spam Protection ---------- */}

                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  className="contact-honeypot"
                  aria-hidden="true"
                />

                {/* ---------- Name & Email ---------- */}

                <div className="form-row">
                  <motion.div className="field" variants={reveal}>
                    <label htmlFor="name">Your name</label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={change}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      aria-invalid={!!errors.name}
                    />

                    {errors.name && (
                      <span className="field-error">{errors.name}</span>
                    )}
                  </motion.div>

                  <motion.div className="field" variants={reveal}>
                    <label htmlFor="email">Email address</label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={change}
                      placeholder="you@company.com"
                      autoComplete="email"
                      required
                      aria-invalid={!!errors.email}
                    />

                    {errors.email && (
                      <span className="field-error">{errors.email}</span>
                    )}
                  </motion.div>
                </div>

                {/* ---------- Phone & Company ---------- */}

                <div className="form-row">
                  <motion.div className="field" variants={reveal}>
                    <label htmlFor="phone">Phone number</label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={change}
                      placeholder="+91 XXXXX XXXXX"
                      autoComplete="tel"
                      required
                      aria-invalid={!!errors.phone}
                    />

                    {errors.phone && (
                      <span className="field-error">{errors.phone}</span>
                    )}
                  </motion.div>

                  <motion.div className="field" variants={reveal}>
                    <label htmlFor="company">Company name</label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={values.company}
                      onChange={change}
                      placeholder="Your brand or company"
                      autoComplete="organization"
                      required
                      aria-invalid={!!errors.company}
                    />

                    {errors.company && (
                      <span className="field-error">{errors.company}</span>
                    )}
                  </motion.div>
                </div>

                {/* ---------- Service Selection ---------- */}

                <motion.div className="field" variants={reveal}>
                  <label htmlFor="service">What do you need?</label>

                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={change}
                    required
                    aria-invalid={!!errors.service}
                  >
                    <option value="">Select a service</option>

                    {serviceOptions.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  {errors.service && (
                    <span className="field-error">{errors.service}</span>
                  )}
                </motion.div>

                {/* ---------- Project Message ---------- */}

                <motion.div className="field" variants={reveal}>
                  <label htmlFor="message">Tell us about your project</label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={change}
                    placeholder="Your idea, target audience, goals and expectations..."
                    required
                    aria-invalid={!!errors.message}
                  />

                  {errors.message && (
                    <span className="field-error">{errors.message}</span>
                  )}
                </motion.div>

                {/* ---------- Error Message ---------- */}

                {errorMessage && (
                  <motion.p
                    className="contact-error"
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    role="alert"
                  >
                    {errorMessage}
                  </motion.p>
                )}

                {/* ---------- Submit Button ---------- */}

                <motion.div variants={reveal}>
                  <Button
                    type="submit"
                    disabled={status === "loading"}
                    icon={
                      status === "loading" ? (
                        <Loader2 size={18} className="spin" />
                      ) : (
                        <Send size={18} />
                      )
                    }
                  >
                    {status === "loading"
                      ? "Sending inquiry..."
                      : "Send Project Inquiry"}
                  </Button>
                </motion.div>

                {/* ---------- Privacy Message ---------- */}

                <p className="contact-privacy">
                  <CheckCircle2 size={14} />
                  Your project details are sent securely.
                </p>
              </motion.form>
            )
          </AnimatePresence>

          {/* ==================================================
              CONTACT INFORMATION
          ================================================== */}

          <motion.aside
            className="contact-side"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            {/* ---------- Contact Introduction ---------- */}

            <motion.div className="contact-intro" variants={reveal}>
              <span className="contact-kicker">LET'S CONNECT</span>

              <h3>Great things start with a conversation.</h3>

              <p>
                Whether you have a clear brief or just an idea, we're ready to
                listen.
              </p>
            </motion.div>

            {/* ---------- WhatsApp Card ---------- */}

            <motion.div
              className="contact-card glass"
              variants={reveal}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="contact-icon">
                <MessageCircle size={23} />
              </div>

              <span>QUICK RESPONSE</span>

              <h3>WhatsApp</h3>

              <p>Have a quick question? Let's talk about your next project.</p>

              <Button
                href={whatsappUrl}
                className="btn-whatsapp"
                icon={<ArrowUpRight size={18} />}
              >
                Chat on WhatsApp
              </Button>
            </motion.div>

            {/* ---------- Email Card ---------- */}

            <motion.div
              className="contact-card glass"
              variants={reveal}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="contact-icon">
                <Mail size={23} />
              </div>

              <span>BUSINESS ENQUIRIES</span>

              <h3>Email us</h3>

              <p>{CONTACT_EMAIL}</p>

              <Button
                href={emailUrl}
                variant="ghost"
                icon={<ArrowUpRight size={18} />}
              >
                Send an email
              </Button>
            </motion.div>

            {/* ---------- Phone Card ---------- */}

            <motion.div
              className="contact-card glass"
              variants={reveal}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="contact-icon">
                <Phone size={23} />
              </div>

              <span>CALL US</span>

              <h3>Let's talk</h3>

              <p>+91 9220109297</p>

              <Button
                href={phoneUrl}
                variant="ghost"
                icon={<Phone size={18} />}
              >
                Call now
              </Button>
            </motion.div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
