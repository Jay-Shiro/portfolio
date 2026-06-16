import { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Reset form on success
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      // handle error if needed
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background text-on-surface antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <Navbar active="contact" />

      {/* Hero Section */}
      <header className="relative w-full h-[80vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero Background"
            className="w-full h-full object-cover grayscale opacity-90"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbpN3iu5qKL0ZsSaIxcwbgJ4pXrF6y62UKr27YB2InZX0jubDkaXwcBWSqFt-mMXQJjp5AqStJg7qxC6LAYnpK8lZM9rm-ii0qnN2nn-6WfmHnj_Lfso2SgJ3S87VsMU6b7geGWv2ij9Co9Ci_Sh7sM_GdmtdA2p3a3tD2IOdqO8DaZvIHU3jrNW3tygfvWvqj_Ocfc5IAYrwOem8KBO9t6-VRcQ3a9jeq46dO_DiHIuzEsI1gqxfbMrJ5_3CkRxdjKhF_ceh2izwV"
          />
          <div className="absolute inset-0 bg-slate-950/65" />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-section-gap w-full">
          <div className="max-w-3xl text-white">
            <span className="font-label-caps text-label-caps tracking-widest text-white/75 mb-4 block">GET IN TOUCH</span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-6">Let's Work Together</h1>
            <p className="font-body-lg text-body-lg text-white/80 leading-relaxed">
              Have a project in mind? I'd love to hear about it. Get in touch and let's create something amazing together.
            </p>
          </div>
        </div>
      </header>

      {/* Contact Content Section */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Left Column: Contact Info */}
          <div className="md:col-span-4 flex flex-col gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase tracking-widest">Contact Details</h3>
                <div className="space-y-6">
                  <a className="flex items-center gap-4 group" href="mailto:olutayo.joshajayi@gmail.com">
                    <span className="material-symbols-outlined text-primary group-hover:text-secondary transition-colors">mail</span>
                    <span className="font-body-md text-body-md text-on-surface border-b border-transparent group-hover:border-secondary transition-all">olutayo.joshajayi@gmail.com</span>
                  </a>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-primary">location_on</span>
                    <span className="font-body-md text-body-md text-on-surface">Lagos, Nigeria</span>
                  </div>
                  <a className="flex items-center gap-4 group" href="https://ajayi.dev">
                    <span className="material-symbols-outlined text-primary group-hover:text-secondary transition-colors">language</span>
                    <span className="font-body-md text-body-md text-on-surface border-b border-transparent group-hover:border-secondary transition-all">ajayi.dev</span>
                  </a>
                </div>
              </div>

              {/* Availability Card */}
              <div className="bg-primary text-on-primary p-8 rounded-DEFAULT shadow-xl">
                <h4 className="font-label-caps text-label-caps mb-6 opacity-60 tracking-widest uppercase">Current Status</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent-yellow animate-pulse"></span>
                    <span className="font-label-sm text-label-sm">Available for freelance projects</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent-yellow animate-pulse"></span>
                    <span className="font-label-sm text-label-sm">Open to full-time roles</span>
                  </li>
                  <li className="mt-8 pt-6 border-t border-white/10">
                    <span className="font-label-sm text-label-sm opacity-60">Response time:</span>
                    <span className="font-label-sm text-label-sm font-bold block mt-1">24-48 hours</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Middle/Right Column: Contact Form */}
          <div className="md:col-span-8">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-10" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="name">Full Name</label>
                <input className="bg-transparent border-t-0 border-x-0 border-b border-stroke-subtle py-4 px-0 font-body-md text-body-md text-on-surface placeholder:text-outline-variant transition-all focus:ring-0" id="name" name="name" type="text" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="email">Email Address</label>
                <input className="bg-transparent border-t-0 border-x-0 border-b border-stroke-subtle py-4 px-0 font-body-md text-body-md text-on-surface placeholder:text-outline-variant transition-all focus:ring-0" id="email" name="email" type="email" placeholder="hello@example.com" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="subject">Subject</label>
                <input className="bg-transparent border-t-0 border-x-0 border-b border-stroke-subtle py-4 px-0 font-body-md text-body-md text-on-surface placeholder:text-outline-variant transition-all focus:ring-0" id="subject" name="subject" type="text" placeholder="Project Inquiry" value={formData.subject} onChange={handleChange} required />
              </div>
              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="message">Message</label>
                <textarea className="bg-transparent border-t-0 border-x-0 border-b border-stroke-subtle py-4 px-0 font-body-md text-body-md text-on-surface placeholder:text-outline-variant transition-all focus:ring-0 resize-none" id="message" name="message" placeholder="Tell me about your project..." rows={5} value={formData.message} onChange={handleChange} required />
              </div>
              <div className="md:col-span-2 pt-4">
                <button className="group bg-primary text-on-primary px-10 py-5 font-label-caps text-label-caps flex items-center justify-center gap-4 transition-all hover:bg-secondary active:scale-[0.98]" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-on-primary border-t-transparent" />
                      SENDING...
                    </>
                  ) : (
                    <>
                      SEND MESSAGE
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Secondary Section: Direct Reach Out */}
      <section className="bg-white py-section-gap border-t border-stroke-subtle">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="font-headline-md text-headline-md text-primary mb-4">Reach out directly</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Prefer using your own client? No problem. Click the button or use the email link below.</p>
            <a className="font-display-lg-mobile md:font-headline-md text-primary mt-6 block break-all font-bold hover:text-secondary transition-colors" href="mailto:olutayo.joshajayi@gmail.com">olutayo.joshajayi@gmail.com</a>
          </div>
          <a className="inline-flex items-center gap-3 font-label-caps text-label-caps text-secondary border-2 border-secondary px-10 py-5 hover:bg-secondary hover:text-white transition-all" href="mailto:olutayo.joshajayi@gmail.com">
            SEND EMAIL
            <span className="material-symbols-outlined">alternate_email</span>
          </a>
        </div>
      </section>

      <Footer variant="simple" />
    </div>
  );
}
