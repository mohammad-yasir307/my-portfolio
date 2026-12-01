import { useRef, useState } from "react";
import { motion } from "motion/react";

import {
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  Send,
  Sparkles,
  Orbit,
  Zap,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";

import { FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";

import { EMAIL, GITHUB_URL, INSTAGRAM_URL } from "../Data/links";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_EMAIL = EMAIL;
const FOOTER_DEPTH = 14;

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: GITHUB_URL,
    handle: "Explore my work",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: INSTAGRAM_URL,
    handle: "Follow my journey",
  },
  {
    name: "Email",
    icon: FaEnvelope,
    url: `mailto:${CONTACT_EMAIL}`,
    handle: CONTACT_EMAIL,
    copyable: true,
  },
];

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const formRef = useRef(null);
  const footerTextRef = useRef(null);

  const emptyForm = { name: "", email: "", projectType: "", message: "" };

  const [formData, setFormData] = useState(emptyForm);

  // idle | sending | success | error
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // "Other" select hone par user khud type kar sakta hai
  const [customType, setCustomType] = useState("");
  const isOtherType = formData.projectType === "Other";
  const finalProjectType = isOtherType
    ? customType.trim() || "Other"
    : formData.projectType;

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard?.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleBackToTop = (e) => {
    e.preventDefault();
    const heroEl =
      document.getElementById("hero") || document.getElementById("home");
    window.scrollTo({
      top: heroEl ? heroEl.offsetTop : 0,
      behavior: "smooth",
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (status === "success" || status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // PRIMARY: Web3Forms (mail seedha inbox me aata hai)
  const sendToWeb3Forms = async (payload, signal) => {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal,
      body: JSON.stringify({
        access_key: "4e8bbefd-b2db-417a-bbb5-2b9d367f194d",
        ...payload,
      }),
    });
    const text = await res.text();
    let data = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
    if (!(res.ok && Boolean(data?.success))) {
      console.error("Web3Forms response:", res.status, data || text);
    }
    return res.ok && Boolean(data?.success);
  };

  // BACKUP: FormSubmit.co (pehli baar activation mail aayegi, "Activate" dabana)
  const sendToFormSubmit = async (payload, signal) => {
    const res = await fetch(
      "https://formsubmit.co/ajax/yasiraman29@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal,
        body: JSON.stringify({
          _subject: payload.subject,
          name: payload.name,
          email: payload.email,
          project_type: payload.project_type,
          message: payload.message,
          _template: "table",
        }),
      },
    );
    const data = await res.json().catch(() => null);
    return res.ok && (data?.success === true || data?.success === "true");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const payload = {
      subject: `Portfolio Inquiry — ${finalProjectType || "General"}`,
      from_name: formData.name?.trim() || "Portfolio Visitor",
      name: formData.name?.trim() || "",
      email: formData.email?.trim() || "",
      replyto: formData.email?.trim() || "",
      project_type: finalProjectType || "",
      message: formData.message?.trim() || "",
    };

    setStatus("sending");
    setErrorMessage("");

    // Har service ka apna alag timeout
    const trySend = async (fn) => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);
      try {
        return await fn(payload, controller.signal);
      } catch (err) {
        console.error("Send failed:", err);
        return false;
      } finally {
        clearTimeout(timeoutId);
      }
    };

    const ok =
      (await trySend(sendToWeb3Forms)) || (await trySend(sendToFormSubmit));

    if (ok) {
      setStatus("success");
      setFormData(emptyForm);
      setCustomType("");
    } else {
      setStatus("error");
      setErrorMessage(
        "Direct send block ho raha hai. Neeche button se direct mail bhej sakta hai:",
      );
    }
  };

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const revealElements = gsap.utils.toArray(
        "[data-contact-reveal]",
        section,
      );

      revealElements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 35,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          },
        );
      });

      const headingLines = gsap.utils.toArray("[data-heading-line]", section);

      gsap.fromTo(
        headingLines,
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );

      const formFields = gsap.utils.toArray(
        "[data-form-field]",
        formRef.current,
      );

      gsap.fromTo(
        formFields,
        {
          y: 18,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        },
      );

      gsap.fromTo(
        footerTextRef.current,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerTextRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        },
      );
    },
    {
      scope: sectionRef,
      dependencies: [],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-section relative isolate overflow-hidden bg-[#07090D] px-5 pb-8 pt-28 text-white sm:px-8 lg:px-16 lg:pt-36"
    >
      {/* GLOBAL LIQUID CHROME BACKGROUND */}

      <div className="chrome-universe pointer-events-none absolute inset-0">
        <div className="chrome-base absolute inset-0" />

        <div className="chrome-aura aura-one" />
        <div className="chrome-aura aura-two" />
        <div className="chrome-aura aura-three" />

        <div className="chrome-liquid liquid-one" />
        <div className="chrome-liquid liquid-two" />
        <div className="chrome-liquid liquid-three" />

        <div className="chrome-orb orb-one" />
        <div className="chrome-orb orb-two" />

        <div className="chrome-particles">
          {Array.from({ length: 12 }).map((_, index) => (
            <span
              key={index}
              className={`chrome-particle particle-${index % 7}`}
              style={{
                left: `${(index * 31) % 100}%`,
                top: `${(index * 19) % 100}%`,
                animationDelay: `${index * -0.7}s`,
                animationDuration: `${9 + (index % 6) * 2}s`,
                "--particle-size": `${2 + (index % 3)}px`,
              }}
            />
          ))}
        </div>

        <div className="chrome-grid" />
        <div className="chrome-noise" />
        <div className="chrome-vignette" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* HEADING */}

        <div className="mb-16">
          <div data-contact-reveal className="mb-8 flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B9D8E8] opacity-40" />

              <span className="relative h-2.5 w-2.5 rounded-full bg-[#DCE8F2] shadow-[0_0_18px_#B9D8E8]" />
            </span>

            <span className="text-xs font-bold tracking-[0.3em] text-[#B8C9D9]">
              LET'S CONNECT
            </span>

            <span className="h-px w-12 bg-gradient-to-r from-[#C5D3E0] to-transparent" />

            <Sparkles size={13} className="text-[#91B9CE]" />
          </div>

          <div className="flex flex-col justify-between gap-9 lg:flex-row lg:items-end">
            <h2
              ref={headingRef}
              className="chrome-heading text-5xl font-black uppercase leading-[0.92] tracking-[-0.075em] sm:text-7xl lg:text-8xl"
            >
              <span className="block overflow-hidden pb-1">
                <span data-heading-line className="block">
                  HAVE A
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span data-heading-line className="block">
                  PROJECT
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span data-heading-line className="block chrome-heading-accent">
                  IN MIND?
                </span>
              </span>
            </h2>

            <div data-contact-reveal className="max-w-sm">
              <p className="text-sm leading-7 text-[#929BA8] sm:text-base">
                Have an interesting idea, a creative project or just want to say
                hello? My inbox is always open for good conversations.
              </p>

              <motion.a
                href={`mailto:${CONTACT_EMAIL}`}
                whileHover={{ x: 7 }}
                whileTap={{ scale: 0.97 }}
                className="group mt-7 inline-flex items-center gap-4 border-b border-[#AFC1D2]/40 pb-3 text-sm font-bold tracking-wider"
              >
                LET'S TALK
                <motion.span
                  whileHover={{ rotate: 45, scale: 1.08 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B8C9D9]/40 bg-[#AFC1D2]/10 text-[#D6E2ED] transition-colors group-hover:bg-[#D4E0EB] group-hover:text-[#10151D]"
                >
                  <ArrowUpRight size={18} />
                </motion.span>
              </motion.a>
            </div>
          </div>
        </div>

        {/* CONTACT CARDS */}

        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT SIDE */}

          <div className="flex flex-col gap-6">
            {/* AVAILABILITY CARD */}

            <motion.div
              data-contact-reveal
              whileHover={{ y: -5 }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 18,
              }}
              className="chrome-card availability-card group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#10141B] p-7 sm:p-9"
            >
              <div className="card-liquid chrome-liquid-one" />
              <div className="card-liquid chrome-liquid-two" />
              <div className="card-reflection" />
              <div className="card-particles" />
              <div className="card-glass" />
              <div className="card-edge" />

              <div className="relative z-10">
                <div className="mb-9 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />

                      <span className="relative h-3 w-3 rounded-full bg-green-500 shadow-[0_0_15px_#22c55e]" />
                    </span>

                    <span className="text-[10px] font-bold tracking-[0.2em] text-green-400">
                      AVAILABLE FOR PROJECTS
                    </span>
                  </div>

                  <span className="text-[10px] tracking-widest text-white/25">
                    01 / 03
                  </span>
                </div>

                <div className="chrome-icon mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C6D4E2]/25 bg-gradient-to-br from-[#D9E5F0]/15 to-[#70879C]/5 text-[#DCE8F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_35px_rgba(170,200,220,0.08)]">
                  <Sparkles size={27} strokeWidth={1.4} />
                </div>

                <h3 className="max-w-sm text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Let's create something that stands out.
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-7 text-[#929BA8]">
                  Good ideas deserve great execution. Let's turn yours into
                  something people remember.
                </p>

                <div className="mt-10 flex items-center justify-between border-t border-white/[0.1] pt-5">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-gradient-to-r from-[#DCE8F2] to-[#8CA7BC]" />

                    <span className="text-[9px] font-semibold tracking-[0.2em] text-[#929BA8]">
                      OPEN TO COLLABORATION
                    </span>
                  </div>

                  <Zap
                    size={17}
                    className="text-[#BFD3E3] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            </motion.div>

            {/* SOCIAL CARD */}

            <motion.div
              data-contact-reveal
              whileHover={{ y: -5 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 18,
              }}
              className="chrome-card social-card group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#10141B] p-7 sm:p-9"
            >
              <div className="card-liquid social-liquid-one" />
              <div className="card-liquid social-liquid-two" />
              <div className="card-reflection" />
              <div className="card-particles" />
              <div className="card-glass" />
              <div className="card-edge" />

              <div className="relative z-10">
                <div className="mb-7 flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-[0.25em] text-[#929BA8]">
                    FIND ME ONLINE
                  </p>

                  <Orbit
                    size={18}
                    className="text-[#C7D6E4] transition-transform duration-700 group-hover:rotate-90"
                  />
                </div>

                <div className="flex flex-col">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target={social.copyable ? undefined : "_blank"}
                        rel={social.copyable ? undefined : "noopener noreferrer"}
                        whileHover={{ x: 7 }}
                        className="group/link relative flex items-center justify-between gap-3 overflow-hidden border-b border-white/[0.08] py-4 last:border-0"
                      >
                        <span className="social-row-highlight" />

                        <div className="relative z-10 flex min-w-0 items-center gap-4">
                          <motion.div
                            whileHover={{
                              y: -4,
                              rotate: [0, -8, 8, 0],
                            }}
                            transition={{ duration: 0.4 }}
                            className="social-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-[#C7D6E4] transition-colors duration-300 group-hover/link:border-[#C7D6E4]/40 group-hover/link:bg-white/[0.09]"
                          >
                            <Icon size={19} />
                          </motion.div>

                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#D6DCE5] transition-colors group-hover/link:text-white">
                              {social.name}
                            </p>

                            <p className="mt-1 truncate text-[10px] text-[#788391]">
                              {social.handle}
                            </p>
                          </div>
                        </div>

                        <div className="relative z-10 flex shrink-0 items-center gap-2">
                          {social.copyable && (
                            <button
                              type="button"
                              onClick={handleCopyEmail}
                              data-cursor="hover"
                              aria-label="Copy email address"
                              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[9px] font-bold tracking-[0.14em] text-[#D6E2ED] transition-colors hover:border-[#C7D6E4]/50 hover:bg-white/[0.12]"
                            >
                              {copiedEmail ? (
                                <>
                                  <Check size={11} className="text-green-400" />
                                  COPIED
                                </>
                              ) : (
                                <>
                                  <Copy size={11} />
                                  COPY
                                </>
                              )}
                            </button>
                          )}

                          <ArrowUpRight
                            size={17}
                            className="text-[#718092] transition-all duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-hover/link:text-[#E0EAF4]"
                          />
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: FORM */}

          <motion.div
            data-contact-reveal
            whileHover={{
              borderColor: "rgba(190,210,230,0.28)",
            }}
            className="chrome-card form-card relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#10141B] p-6 sm:p-10"
          >
            <div className="card-liquid form-liquid-one" />
            <div className="card-liquid form-liquid-two" />
            <div className="form-grid" />
            <div className="card-reflection form-reflection" />
            <div className="card-edge" />

            <div className="relative z-10">
              <div className="mb-10 flex items-center justify-between gap-4">
                <div>
                  <span className="mb-3 block text-[10px] font-bold tracking-[0.25em] text-[#B9C9D9]">
                    START A CONVERSATION
                  </span>

                  <h3 className="text-2xl font-bold sm:text-3xl">
                    Tell me about it.
                  </h3>

                  <p className="mt-2 text-xs text-[#8993A0]">
                    Have an idea? Let's make it real.
                  </p>
                </div>

                <div className="chrome-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C6D4E2]/25 bg-gradient-to-br from-[#D9E5F0]/15 to-[#70879C]/5 text-[#DCE8F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_0_30px_rgba(170,200,220,0.07)]">
                  <Mail size={23} />
                </div>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-7">
                <div className="grid gap-7 sm:grid-cols-2">
                  <div data-form-field className="contact-field">
                    <label htmlFor="contact-name" className="contact-label">
                      YOUR NAME
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      autoComplete="name"
                      required
                      className="contact-input"
                    />
                  </div>

                  <div data-form-field className="contact-field">
                    <label htmlFor="contact-email" className="contact-label">
                      YOUR EMAIL
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      autoComplete="email"
                      required
                      className="contact-input"
                    />
                  </div>
                </div>

                <div data-form-field className="contact-field">
                  <label htmlFor="contact-project" className="contact-label">
                    PROJECT TYPE
                  </label>

                  <select
                    id="contact-project"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="contact-input cursor-pointer"
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>

                    <option value="Website Development">
                      Website Development
                    </option>

                    <option value="Portfolio Website">Portfolio Website</option>

                    <option value="Business / Company Website">
                      Business / Company Website
                    </option>

                    <option value="E-commerce Website">
                      E-commerce Website
                    </option>

                    <option value="Landing Page">Landing Page</option>

                    <option value="Web Application">Web Application</option>

                    <option value="Creative Portfolio">
                      Creative Portfolio
                    </option>

                    <option value="UI / UX Design">UI / UX Design</option>

                    <option value="Website Redesign">Website Redesign</option>

                    <option value="Animation / Motion Website">
                      Animation / Motion Website
                    </option>

                    <option value="Bug Fix / Maintenance">
                      Bug Fix / Maintenance
                    </option>

                    <option value="Other">Other (type your own)</option>
                  </select>
                </div>

                {isOtherType && (
                  <div data-form-field className="contact-field">
                    <label htmlFor="contact-custom" className="contact-label">
                      YOUR PROJECT TYPE
                    </label>

                    <input
                      id="contact-custom"
                      type="text"
                      value={customType}
                      onChange={(e) => setCustomType(e.target.value)}
                      placeholder="Type your project type..."
                      maxLength={80}
                      required
                      className="contact-input"
                    />
                  </div>
                )}

                <div data-form-field className="contact-field">
                  <label htmlFor="contact-message" className="contact-label">
                    TELL ME ABOUT YOUR IDEA
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about your project..."
                    rows={4}
                    required
                    className="contact-input resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  data-cursor="hover"
                  disabled={status === "sending"}
                  className="contact-submit group relative flex w-full items-center justify-between overflow-hidden rounded-xl px-6 py-5 text-sm font-bold tracking-wider text-[#10151C] disabled:cursor-wait disabled:opacity-70"
                >
                  <span className="submit-chrome" />
                  <span className="submit-shine" />

                  <span className="relative z-10">
                    {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
                  </span>

                  <motion.span
                    whileHover={{ x: 5, y: -4 }}
                    className="relative z-10"
                  >
                    {status === "sending" ? (
                      <Loader2 size={19} className="animate-spin" />
                    ) : (
                      <Send size={19} />
                    )}
                  </motion.span>
                </motion.button>

                <div aria-live="polite" className="min-h-[2.5rem]">
                  {status === "success" && (
                    <p className="flex items-center justify-center gap-2 text-center text-[11px] leading-5 text-[#7ee2a8]">
                      <CheckCircle2 size={15} />
                      Message sent! I will reply to you soon.
                    </p>
                  )}

                  {status === "error" && (
                    <div className="mt-3 space-y-2 text-xs text-red-400">
                      <p>{errorMessage}</p>
                      <a
                        href={`mailto:yasiraman29@gmail.com?subject=${encodeURIComponent(
                          `Portfolio Inquiry — ${finalProjectType || "General"}`,
                        )}&body=${encodeURIComponent(
                          `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
                        )}`}
                        className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-semibold text-white hover:border-[#E32636]"
                      >
                        Open Mail App → yasiraman29@gmail.com
                      </a>
                    </div>
                  )}

                  {(status === "idle" || status === "sending") && (
                    <p className="text-center text-[10px] leading-5 text-[#788391]">
                      Your message goes straight to my inbox.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* FOOTER */}

        <div className="relative mt-28 overflow-hidden border-t border-white/[0.09] pt-9 sm:mt-36">
          <div className="mb-7 flex items-center justify-between">
            <span className="text-[10px] tracking-[0.2em] text-[#788391]">
              THANKS FOR SCROLLING
            </span>

            <motion.a
              href="#hero"
              onClick={handleBackToTop}
              whileHover={{ y: -5 }}
              className="group flex items-center gap-2 text-xs font-semibold text-[#929BA8] transition-colors hover:text-[#DCE8F2]"
            >
              BACK TO TOP
              <ArrowDownRight
                size={16}
                className="-rotate-90 transition-transform duration-300 group-hover:-translate-y-1"
              />
            </motion.a>
          </div>

          <div className="overflow-hidden">
            <h2
              ref={footerTextRef}
              className="chrome-footer select-none whitespace-nowrap text-center text-[17vw] font-black leading-none tracking-[-0.09em]"
            >
              <span className="footer-3d" aria-label="YASIR.">
                {Array.from({ length: FOOTER_DEPTH + 1 }, (_, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={`footer-3d-layer ${
                      i === 0
                        ? "footer-3d-front"
                        : i === FOOTER_DEPTH
                          ? "footer-3d-back"
                          : "footer-3d-side"
                    }`}
                    style={{ "--i": i }}
                  >
                    YASIR.
                  </span>
                ))}
              </span>
            </h2>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/[0.09] py-6 sm:flex-row sm:items-center">
            <p className="text-[10px] tracking-[0.15em] text-[#788391]">
              © 2026 YASIR. ALL RIGHTS RESERVED.
            </p>

            <p className="text-[10px] tracking-[0.15em] text-[#788391]">
              DESIGNED WITH INTENT. BUILT WITH PASSION.
            </p>
          </div>
        </div>
      </div>

      {/* LIQUID CHROME ANIMATION ENGINE */}

      <style>{`
        .contact-section {
          isolation: isolate;
          background: #07090d;
        }

        .chrome-universe {
          overflow: hidden;
          contain: paint;
        }

        /* GLOBAL BASE */

        .chrome-base {
          background:
            radial-gradient(
              ellipse at 48% 18%,
              rgba(112, 139, 164, 0.11),
              transparent 46%
            ),
            radial-gradient(
              ellipse at 90% 62%,
              rgba(77, 104, 131, 0.08),
              transparent 42%
            ),
            linear-gradient(
              180deg,
              #080a0f 0%,
              #090d13 48%,
              #07090d 100%
            );
        }

        /* AMBIENT LIGHT FIELDS */

        .chrome-aura {
          position: absolute;
          width: 85vw;
          height: 85vw;
          max-width: 1100px;
          max-height: 1100px;
          border-radius: 50%;
          filter: blur(100px);
          mix-blend-mode: screen;
          will-change: transform;
        }

        .aura-one {
          top: -35%;
          left: -35%;
          background: conic-gradient(
            from 0deg,
            transparent,
            rgba(184, 205, 224, 0.1),
            transparent 28%,
            rgba(95, 140, 170, 0.1),
            transparent 70%
          );
          animation: auraDriftOne 34s ease-in-out infinite alternate;
        }

        .aura-two {
          top: 20%;
          right: -45%;
          background: conic-gradient(
            from 180deg,
            transparent,
            rgba(117, 148, 180, 0.12),
            transparent 35%,
            rgba(178, 191, 209, 0.08),
            transparent
          );
          animation: auraDriftTwo 40s ease-in-out infinite alternate;
        }

        .aura-three {
          bottom: -45%;
          left: 10%;
          background: conic-gradient(
            from 80deg,
            transparent,
            rgba(128, 157, 183, 0.1),
            transparent 45%,
            rgba(180, 192, 207, 0.08),
            transparent
          );
          animation: auraDriftOne 46s ease-in-out infinite alternate-reverse;
        }

        @keyframes auraDriftOne {
          from {
            transform: translate3d(-30px, -20px, 0);
          }
          to {
            transform: translate3d(80px, 70px, 0);
          }
        }

        @keyframes auraDriftTwo {
          from {
            transform: translate3d(50px, -40px, 0);
          }
          to {
            transform: translate3d(-80px, 60px, 0);
          }
        }

        /* GLOBAL LIQUID RIBBONS */

        .chrome-liquid {
          position: absolute;
          width: 150%;
          height: 220px;
          left: -25%;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(2px);
          opacity: 0.48;
          will-change: transform;
        }

        .liquid-one {
          top: 14%;
          border-top: 1px solid rgba(218, 232, 245, 0.24);
          box-shadow:
            0 -12px 40px -18px rgba(191, 213, 231, 0.3),
            0 -35px 90px -45px rgba(119, 159, 189, 0.2);
          animation: liquidTravelOne 18s ease-in-out infinite alternate;
        }

        .liquid-two {
          top: 48%;
          border-top: 1px solid rgba(123, 169, 198, 0.2);
          box-shadow: 0 -20px 60px -30px rgba(123, 169, 198, 0.2);
          animation: liquidTravelTwo 23s ease-in-out infinite alternate;
        }

        .liquid-three {
          bottom: 4%;
          border-top: 1px solid rgba(213, 223, 235, 0.16);
          animation: liquidTravelOne 26s ease-in-out infinite alternate-reverse;
        }

        @keyframes liquidTravelOne {
          from {
            transform: translate3d(-3%, 20px, 0) rotate(-13deg);
            opacity: 0.2;
          }
          to {
            transform: translate3d(3%, -22px, 0) rotate(9deg);
            opacity: 0.6;
          }
        }

        @keyframes liquidTravelTwo {
          from {
            transform: translate3d(3%, -20px, 0) rotate(11deg);
            opacity: 0.18;
          }
          to {
            transform: translate3d(-3%, 25px, 0) rotate(-7deg);
            opacity: 0.55;
          }
        }

        /* CHROME LIGHT ORBS */

        .chrome-orb {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          filter: blur(95px);
          will-change: transform;
        }

        .orb-one {
          top: 8%;
          left: 20%;
          background: rgba(151, 185, 211, 0.13);
          animation: orbDriftOne 16s ease-in-out infinite alternate;
        }

        .orb-two {
          right: 12%;
          bottom: 8%;
          width: 400px;
          height: 400px;
          background: rgba(102, 126, 156, 0.13);
          animation: orbDriftTwo 20s ease-in-out infinite alternate;
        }

        @keyframes orbDriftOne {
          from { transform: translate3d(-50px, -25px, 0); }
          to { transform: translate3d(80px, 65px, 0); }
        }

        @keyframes orbDriftTwo {
          from { transform: translate3d(50px, 30px, 0); }
          to { transform: translate3d(-75px, -55px, 0); }
        }

        /* FLOATING PARTICLES */

        .chrome-particles {
          position: absolute;
          inset: 0;
        }

        .chrome-particle {
          position: absolute;
          width: var(--particle-size);
          height: var(--particle-size);
          border-radius: 50%;
          background: #dce9f4;
          box-shadow:
            0 0 8px rgba(205, 226, 242, 0.9),
            0 0 18px rgba(145, 187, 217, 0.5);
          animation: chromeParticleFloat linear infinite;
          will-change: transform, opacity;
        }

        .particle-1,
        .particle-4 {
          background: #8ed8ef;
          box-shadow: 0 0 14px rgba(142, 216, 239, 0.8);
        }

        .particle-2,
        .particle-5 {
          background: #b8aaff;
          box-shadow: 0 0 14px rgba(184, 170, 255, 0.65);
        }

        .particle-3 {
          background: #ffffff;
        }

        @keyframes chromeParticleFloat {
          0% {
            transform: translate3d(0, 45px, 0);
            opacity: 0;
          }
          20% { opacity: 0.7; }
          50% {
            transform: translate3d(50px, -105px, 0);
            opacity: 0.6;
          }
          80% { opacity: 0.3; }
          100% {
            transform: translate3d(-35px, -260px, 0);
            opacity: 0;
          }
        }

        /* GRID */

        .chrome-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(207, 222, 237, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(207, 222, 237, 0.035) 1px, transparent 1px);
          background-size: 68px 68px;
          mask-image: linear-gradient(
            to bottom,
            transparent,
            black 15%,
            black 85%,
            transparent
          );
          animation: chromeGridTravel 48s linear infinite;
        }

        @keyframes chromeGridTravel {
          from { background-position: 0 0; }
          to { background-position: 68px 68px; }
        }

        .chrome-noise {
          position: absolute;
          inset: 0;
          opacity: 0.1;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E");
          mix-blend-mode: screen;
        }

        .chrome-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            transparent 15%,
            rgba(0, 0, 0, 0.55) 100%
          );
        }

        /* HEADING CHROME TEXT */

        .chrome-heading-accent {
          color: transparent;
          background: linear-gradient(
            105deg,
            #f4f7fb 0%,
            #9cabbc 23%,
            #f7fbff 42%,
            #86b3cd 60%,
            #dce8f3 78%,
            #8c9bac 100%
          );
          background-size: 220% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          animation: headingChromeFlow 9s ease-in-out infinite alternate;
        }

        @keyframes headingChromeFlow {
          from { background-position: 0% 50%; }
          to { background-position: 100% 50%; }
        }

        /* CARD BASE */

        .chrome-card {
          isolation: isolate;
          transform: translateZ(0);
          background: linear-gradient(
            145deg,
            rgba(23, 29, 38, 0.96),
            rgba(11, 15, 21, 0.98)
          );
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.055),
            0 18px 65px rgba(0, 0, 0, 0.18);
        }

        /*
          Card particle texture.
          Moves only through background-position.
        */

        .card-particles {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0.3;
          background-image:
            radial-gradient(circle, rgba(224, 237, 248, 0.65) 1px, transparent 1.8px),
            radial-gradient(circle, rgba(133, 188, 218, 0.55) 1px, transparent 2px);
          background-size: 75px 85px, 115px 125px;
          background-position: 0 0, 35px 45px;
          animation: cardParticleFlow 30s linear infinite;
          mask-image: linear-gradient(135deg, black, transparent 85%);
        }

        @keyframes cardParticleFlow {
          from {
            background-position: 0 0, 35px 45px;
          }
          to {
            background-position: 150px -170px, -80px 180px;
          }
        }

        /* CARD LIQUID LAYERS */

        .card-liquid {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-size: 220% 220%;
          filter: blur(35px);
          will-change: background-position;
        }

        .chrome-liquid-one {
          background-image:
            radial-gradient(
              ellipse at 18% 20%,
              rgba(199, 218, 237, 0.18),
              transparent 48%
            ),
            radial-gradient(
              ellipse at 85% 78%,
              rgba(98, 155, 190, 0.17),
              transparent 45%
            );
          animation: cardLiquidFlowOne 17s ease-in-out infinite alternate;
        }

        .chrome-liquid-two {
          background-image:
            radial-gradient(
              ellipse at 80% 10%,
              rgba(160, 174, 201, 0.13),
              transparent 44%
            ),
            radial-gradient(
              ellipse at 10% 90%,
              rgba(110, 147, 179, 0.13),
              transparent 48%
            );
          animation: cardLiquidFlowTwo 21s ease-in-out infinite alternate;
        }

        @keyframes cardLiquidFlowOne {
          from { background-position: 0% 20%; }
          to { background-position: 100% 80%; }
        }

        @keyframes cardLiquidFlowTwo {
          from { background-position: 100% 0%; }
          to { background-position: 0% 100%; }
        }

        /* MOVING METALLIC REFLECTION */

        .card-reflection {
          position: absolute;
          z-index: 1;
          top: -30%;
          bottom: -30%;
          left: -85%;
          width: 65%;
          pointer-events: none;
          background: linear-gradient(
            105deg,
            transparent 0%,
            rgba(255, 255, 255, 0.015) 34%,
            rgba(213, 231, 245, 0.13) 49%,
            rgba(136, 183, 213, 0.08) 54%,
            transparent 100%
          );
          filter: blur(9px);
          animation: chromeReflectionSweep 12s ease-in-out infinite;
        }

        @keyframes chromeReflectionSweep {
          0%, 15% {
            left: -85%;
            opacity: 0;
          }
          30% { opacity: 1; }
          75% { opacity: 0.8; }
          100% {
            left: 130%;
            opacity: 0;
          }
        }

        /* GLASS LAYER */

        .card-glass {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.055),
            transparent 35%,
            rgba(255, 255, 255, 0.012) 70%,
            rgba(0, 0, 0, 0.16)
          );
        }

        /* CHROME EDGE */

        .card-edge {
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: inherit;
          padding: 1px;
          pointer-events: none;
          background: linear-gradient(
            115deg,
            rgba(255, 255, 255, 0.18),
            rgba(255, 255, 255, 0.025) 28%,
            rgba(135, 181, 211, 0.24) 52%,
            rgba(255, 255, 255, 0.035) 75%,
            rgba(255, 255, 255, 0.15)
          );
          background-size: 240% 100%;
          animation: chromeEdgeFlow 14s linear infinite;

          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }

        @keyframes chromeEdgeFlow {
          from { background-position: 100% 50%; }
          to { background-position: -140% 50%; }
        }

        /* SOCIAL CARD ROW */

        .social-row-highlight {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0;
          transform: translateX(-12%);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(196, 217, 235, 0.09),
            rgba(119, 165, 196, 0.055),
            transparent
          );
          transition:
            opacity 0.45s ease,
            transform 0.65s ease;
        }

        .group\\/link:hover .social-row-highlight {
          opacity: 1;
          transform: translateX(0);
        }

        /* FORM CARD LIQUID */

        .form-liquid-one {
          background:
            radial-gradient(
              ellipse at 90% 8%,
              rgba(184, 207, 228, 0.17),
              transparent 42%
            ),
            radial-gradient(
              ellipse at 5% 85%,
              rgba(92, 143, 179, 0.16),
              transparent 45%
            );
          animation: cardLiquidFlowOne 20s ease-in-out infinite alternate;
        }

        .form-liquid-two {
          background:
            radial-gradient(
              ellipse at 50% 100%,
              rgba(143, 158, 190, 0.11),
              transparent 55%
            );
          animation: cardLiquidFlowTwo 18s ease-in-out infinite alternate;
        }

        .form-grid {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(220, 233, 245, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(220, 233, 245, 0.035) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: linear-gradient(to bottom right, black, transparent 85%);
          opacity: 0.45;
          animation: chromeGridTravel 40s linear infinite;
        }

        .form-reflection {
          animation-duration: 15s;
          animation-delay: -5s;
        }

        /* ICONS */

        .chrome-icon {
          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            background 0.35s ease;
        }

        .chrome-card:hover .chrome-icon {
          border-color: rgba(215, 232, 246, 0.5);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.25),
            0 0 35px rgba(159, 196, 222, 0.13);
        }

        .social-icon {
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        /* FORM INPUTS */

        .contact-label {
          display: block;
          margin-bottom: 12px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #8995A4;
          transition: color 0.3s ease;
        }

        .contact-field:focus-within .contact-label {
          color: #C9D9E8;
        }

        .contact-input {
          width: 100%;
          border: none;
          border-bottom: 1px solid rgba(207, 222, 237, 0.17);
          background: transparent;
          padding: 12px 0;
          color: white;
          font-size: 13px;
          outline: none;
          transition:
            border-color 0.35s ease,
            padding 0.35s ease,
            box-shadow 0.35s ease;
        }

        .contact-input::placeholder {
          color: #626D7B;
        }

        .contact-input:focus {
          border-bottom-color: #BBD2E5;
          padding-left: 8px;
          box-shadow: 0 8px 18px -15px rgba(166, 204, 231, 0.8);
        }

        .contact-input option {
          background: #111821;
          color: white;
        }

        /* CHROME SUBMIT BUTTON */

        .contact-submit {
          isolation: isolate;
          background: linear-gradient(
            110deg,
            #8F9EAE,
            #EDF4FA,
            #A9C1D4,
            #E8EEF5,
            #8496A8
          );
          background-size: 260% 100%;
          animation: buttonChromeFlow 8s ease-in-out infinite;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.8),
            0 8px 28px rgba(140, 174, 201, 0.12);
        }

        @keyframes buttonChromeFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .submit-shine {
          position: absolute;
          z-index: 1;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            110deg,
            transparent 25%,
            rgba(255, 255, 255, 0.72) 50%,
            transparent 75%
          );
          transform: translateX(-120%);
          animation: submitChromeShine 5s ease-in-out infinite;
        }

        @keyframes submitChromeShine {
          0%, 25% { transform: translateX(-120%); }
          70%, 100% { transform: translateX(120%); }
        }

        .submit-chrome {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.35),
            transparent 50%,
            rgba(39, 57, 75, 0.08)
          );
          pointer-events: none;
        }

        /* FOOTER */

        /* 3D OUTLINE FOOTER NAME */
.chrome-footer {
  font-family: Arial, Helvetica, "Liberation Sans", sans-serif;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.footer-3d {
  position: relative;
  display: inline-block;
  padding: 0 2.4vw 2.4vw 0;
}

.footer-3d-layer {
  --step: 0.16vw;
  display: block;
  white-space: nowrap;
  -webkit-text-fill-color: #07090d;
  transform: translate(
    calc(var(--i) * var(--step)),
    calc(var(--i) * var(--step))
  );
}

.footer-3d-layer:not(.footer-3d-front) {
  position: absolute;
  left: 0;
  top: 0;
}

.footer-3d-front {
  position: relative;
  z-index: 20;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.5);
}

.footer-3d-side {
  -webkit-text-fill-color: #0d1218;
  -webkit-text-stroke: 1px rgba(150, 170, 195, 0.1);
}

.footer-3d-back {
  -webkit-text-fill-color: #0a0e13;
  -webkit-text-stroke: 2px rgba(150, 170, 195, 0.28);
}

.footer-3d-layer:nth-child(2) { z-index: 19; }
.footer-3d-layer:nth-child(3) { z-index: 18; }
.footer-3d-layer:nth-child(4) { z-index: 17; }
.footer-3d-layer:nth-child(5) { z-index: 16; }
.footer-3d-layer:nth-child(6) { z-index: 15; }
.footer-3d-layer:nth-child(7) { z-index: 14; }
.footer-3d-layer:nth-child(8) { z-index: 13; }
.footer-3d-layer:nth-child(9) { z-index: 12; }
.footer-3d-layer:nth-child(10) { z-index: 11; }
.footer-3d-layer:nth-child(11) { z-index: 10; }
.footer-3d-layer:nth-child(12) { z-index: 9; }
.footer-3d-layer:nth-child(13) { z-index: 8; }
.footer-3d-layer:nth-child(14) { z-index: 7; }
.footer-3d-layer:nth-child(15) { z-index: 6; }

@media (max-width: 640px) {
  .footer-3d-front,
  .footer-3d-back {
    -webkit-text-stroke-width: 1.2px;
  }
}

        /* MOBILE */

        @media (max-width: 640px) {
          .chrome-aura {
            filter: blur(75px);
          }

          .chrome-liquid {
            opacity: 0.25;
          }

          .chrome-orb {
            filter: blur(75px);
          }

          .card-liquid {
            filter: blur(42px);
          }

          .card-reflection {
            opacity: 0.65;
          }

          .chrome-grid {
            background-size: 48px 48px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .chrome-universe *,
          .chrome-card *,
          .contact-submit,
          .chrome-heading-accent,
          .contact-section *::before,
          .contact-section *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }


        /* PERFORMANCE OPTIMIZATION (60fps smooth scroll, same visual look) */

        .contact-section {
          content-visibility: auto;
          contain-intrinsic-size: auto 1100px;
        }

        .contact-section .chrome-universe {
          contain: strict;
        }

        /* Static soft radial auras & orbs = exact same glow, 0% GPU cost */
        .contact-section .chrome-aura {
          filter: none;
          mix-blend-mode: normal;
          animation: none !important;
          will-change: auto;
          opacity: 1;
          background: radial-gradient(
            circle,
            rgba(150, 185, 212, 0.13) 0%,
            rgba(95, 140, 170, 0.06) 38%,
            transparent 68%
          ) !important;
        }

        .contact-section .aura-two {
          background: radial-gradient(
            circle,
            rgba(117, 148, 180, 0.14) 0%,
            rgba(178, 191, 209, 0.05) 40%,
            transparent 68%
          ) !important;
        }

        .contact-section .chrome-orb {
          filter: none;
          animation: none !important;
          will-change: auto;
          opacity: 1;
        }

        .contact-section .orb-one {
          background: radial-gradient(
            circle,
            rgba(151, 185, 211, 0.2),
            transparent 68%
          );
        }

        .contact-section .orb-two {
          background: radial-gradient(
            circle,
            rgba(102, 126, 156, 0.2),
            transparent 68%
          );
        }

        /* Static ribbons without heavy blur/box-shadow repaint */
        .contact-section .chrome-liquid {
          filter: none;
          box-shadow: none;
          animation: none !important;
          will-change: auto;
          opacity: 0.22;
        }

        /* Global film grain already exists in index.css — hide duplicate */
        .contact-section .chrome-noise {
          display: none;
        }

        /* Stop heavy background-position repaints on cards, text & giant footer */
        .contact-section .card-liquid,
        .contact-section .card-particles,
        .contact-section .chrome-grid,
        .contact-section .form-grid,
        .contact-section .card-edge,
        .contact-section .chrome-heading-accent,
        .contact-section .contact-submit,
        .contact-section .chrome-footer {
          animation: none !important;
          will-change: auto;
        }

        .contact-section .card-liquid {
          filter: none !important;
          opacity: 0.4;
        }

        .contact-section .card-particles {
          opacity: 0.16;
        }

        /* Particles & reflections: lightweight or hover-only */
        .contact-section .chrome-particles {
          display: none;
        }

        .contact-section .card-reflection {
          display: none;
        }

        .contact-section .submit-shine {
          animation: none;
          opacity: 0;
          transition: transform 0.7s ease, opacity 0.3s ease;
        }

        .contact-section .contact-submit:hover .submit-shine {
          opacity: 1;
          transform: translateX(120%);
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-section *,
          .contact-section *::before,
          .contact-section *::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;