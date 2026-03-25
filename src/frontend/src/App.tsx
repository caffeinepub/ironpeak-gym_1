import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Dumbbell,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Save,
  Settings,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

type FormState = {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  language: string;
};

type ContactInfo = {
  address: string;
  phone: string;
  email: string;
};

const INITIAL_FORM: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  address: "",
  language: "",
};

const INITIAL_CONTACT: ContactInfo = {
  address: "",
  phone: "",
  email: "",
};

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const { actor } = useActor();

  // Contact info state
  const [contactInfo, setContactInfo] = useState<ContactInfo>(INITIAL_CONTACT);

  // Admin panel state
  const [isAdmin] = useState(
    () => new URLSearchParams(window.location.search).get("admin") === "1",
  );
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminForm, setAdminForm] = useState<ContactInfo>(INITIAL_CONTACT);
  const [adminSaving, setAdminSaving] = useState(false);

  // Fetch contact info on mount
  useEffect(() => {
    if (!actor) return;
    actor.getContactInfo().then((info) => {
      setContactInfo(info);
      setAdminForm(info);
    });
  }, [actor]);

  const refetchContactInfo = async () => {
    if (!actor) return;
    const info = await actor.getContactInfo();
    setContactInfo(info);
    setAdminForm(info);
  };

  const scrollToForm = () => {
    document
      .getElementById("join-form")
      ?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.language) {
      setError("Please select a language.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      if (!actor) throw new Error("Not connected");
      await actor.submit(form);
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (_err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminSave = async () => {
    if (!actor) return;
    setAdminSaving(true);
    try {
      await actor.setContactInfo(adminForm);
      await refetchContactInfo();
      setAdminOpen(false);
      toast.success("Contact info updated successfully!");
    } catch (_err) {
      toast.error("Failed to save. Please try again.");
    } finally {
      setAdminSaving(false);
    }
  };

  const field = (key: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const adminField = (key: keyof ContactInfo, value: string) =>
    setAdminForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" />

      {/* STICKY NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gym-darker/95 backdrop-blur border-b border-gym-border">
        <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Dumbbell className="w-6 h-6 text-gym-blue" />
            <span className="font-heading text-xl font-bold tracking-widest text-white uppercase">
              Iron<span className="text-gym-blue">Peak</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "HOME", id: "hero" },
              { label: "FACILITIES", id: "facilities" },
              { label: "EQUIPMENT", id: "equipment" },
              { label: "JOIN US", id: "join-form" },
            ].map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={`nav.${link.id}.link`}
                onClick={() => scrollTo(link.id)}
                className="font-heading text-sm font-medium tracking-widest text-gym-muted hover:text-white transition-colors uppercase"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              data-ocid="nav.join_now.primary_button"
              onClick={scrollToForm}
              className="hidden sm:flex bg-gym-blue hover:bg-gym-blue-bright text-white font-heading tracking-widest uppercase text-sm px-5 rounded-full shadow-blue transition-all"
            >
              JOIN NOW
            </Button>
            <button
              type="button"
              data-ocid="nav.mobile_menu.toggle"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden text-white p-1"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden md:hidden bg-gym-darker border-t border-gym-border"
            >
              <nav className="flex flex-col px-6 py-4 gap-4">
                {[
                  { label: "HOME", id: "hero" },
                  { label: "FACILITIES", id: "facilities" },
                  { label: "EQUIPMENT", id: "equipment" },
                  { label: "JOIN US", id: "join-form" },
                ].map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="font-heading text-sm font-medium tracking-widest text-gym-muted hover:text-white transition-colors uppercase text-left"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  onClick={scrollToForm}
                  className="bg-gym-blue hover:bg-gym-blue-bright text-white font-heading tracking-widest uppercase text-sm rounded-full w-full"
                >
                  JOIN NOW
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/assets/generated/gym-hero.dim_1400x800.jpg')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-heading text-gym-blue tracking-[0.4em] uppercase text-sm mb-4 font-medium">
                Welcome to IronPeak
              </p>
              <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight text-white leading-none mb-6">
                Unleash Your <span className="text-gym-blue">Potential</span>
              </h1>
              <p className="font-heading text-xl sm:text-2xl text-gym-muted tracking-widest uppercase mb-10">
                Transform. Strengthen. Perform.
              </p>
              <Button
                data-ocid="hero.join.primary_button"
                onClick={scrollToForm}
                size="lg"
                className="bg-gym-blue hover:bg-gym-blue-bright text-white font-heading tracking-widest uppercase px-10 py-6 text-base rounded-full shadow-blue-lg transition-all hover:scale-105"
              >
                Start Your Journey
              </Button>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("facilities")}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gym-muted hover:text-white animate-bounce"
          >
            <ChevronDown className="w-8 h-8" />
          </button>
        </section>

        {/* FACILITIES SECTION */}
        <section id="facilities" className="py-24 bg-gym-dark">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="font-heading text-gym-blue tracking-[0.4em] uppercase text-sm mb-3">
                World Class
              </p>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase text-white tracking-tight">
                Our Elite Facilities
              </h2>
              <div className="w-16 h-1 bg-gym-blue mx-auto mt-6" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  img: "/assets/generated/gym-training.dim_900x600.jpg",
                  title: "Strength & Weights",
                  desc: "Olympic lifting platforms, squat racks, and a full range of free weights for serious strength training.",
                },
                {
                  img: "/assets/generated/gym-cardio.dim_900x600.jpg",
                  title: "Cardio Zone",
                  desc: "State-of-the-art treadmills, ellipticals, and bikes with personal screens and tracking technology.",
                },
                {
                  img: "/assets/generated/gym-hero.dim_1400x800.jpg",
                  title: "Functional Training",
                  desc: "Open floor space with TRX, kettlebells, battle ropes and more for full-body functional workouts.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  data-ocid={`facilities.item.${i + 1}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="group relative overflow-hidden rounded-lg bg-gym-card border border-gym-border"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-heading text-xl font-bold uppercase tracking-widest text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gym-muted text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EQUIPMENT / ACCESSORIES SECTION */}
        <section id="equipment" className="relative py-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/assets/generated/gym-accessories.dim_900x600.jpg')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/60" />

          <div className="relative z-10 container mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="max-w-xl"
            >
              <p className="font-heading text-gym-blue tracking-[0.4em] uppercase text-sm mb-3">
                Best In Class
              </p>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase text-white tracking-tight leading-none mb-6">
                Premium Equipment <span className="text-gym-blue">&</span>{" "}
                Accessories
              </h2>
              <p className="text-gym-muted leading-relaxed mb-8 text-base">
                We invest in top-grade fitness equipment and accessories to
                ensure every member trains with the best gear available. From
                Olympic barbells to resistance bands — everything you need to
                reach peak performance is here.
              </p>
              <Button
                data-ocid="equipment.learn_more.secondary_button"
                onClick={scrollToForm}
                variant="outline"
                className="border-gym-blue text-gym-blue hover:bg-gym-blue hover:text-white font-heading tracking-widest uppercase rounded-full px-8"
              >
                Get Started
              </Button>
            </motion.div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="py-24 bg-gym-card">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="font-heading text-gym-blue tracking-[0.4em] uppercase text-sm mb-3">
                Why Choose Us
              </p>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase text-white tracking-tight">
                The IronPeak Advantage
              </h2>
              <div className="w-16 h-1 bg-gym-blue mx-auto mt-6" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Clock,
                  title: "24/7 Access",
                  desc: "Train on your schedule. Our facility is open around the clock, every day of the year, for maximum flexibility.",
                },
                {
                  icon: Users,
                  title: "Expert Coaches",
                  desc: "Our certified trainers are dedicated to helping you reach your goals with personalized programs and guidance.",
                },
                {
                  icon: Dumbbell,
                  title: "Top Equipment",
                  desc: "Industry-leading machines and free weights, maintained to perfection for the safest and most effective workouts.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  data-ocid={`benefits.item.${i + 1}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center p-8 bg-background rounded-lg border border-gym-border hover:border-gym-blue/50 transition-colors group"
                >
                  <div className="w-16 h-16 rounded-full bg-gym-blue/10 border border-gym-blue/30 flex items-center justify-center mb-6 group-hover:bg-gym-blue/20 transition-colors">
                    <item.icon className="w-7 h-7 text-gym-blue" />
                  </div>
                  <h3 className="font-heading text-xl font-bold uppercase tracking-widest text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gym-muted text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* REGISTRATION FORM */}
        <section id="join-form" className="py-24 bg-gym-dark">
          <div className="container mx-auto px-4 sm:px-6 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <p className="font-heading text-gym-blue tracking-[0.4em] uppercase text-sm mb-3">
                  Ready to Start?
                </p>
                <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase text-white tracking-tight">
                  Join the Elite
                </h2>
                <div className="w-16 h-1 bg-gym-blue mx-auto mt-6" />
              </div>

              <div className="bg-gym-card border border-gym-border rounded-xl p-8 shadow-blue">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      data-ocid="form.success_state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center text-center py-12 gap-4"
                    >
                      <CheckCircle2 className="w-16 h-16 text-green-400" />
                      <h3 className="font-heading text-2xl font-bold uppercase tracking-widest text-white">
                        You're In!
                      </h3>
                      <p className="text-gym-muted">
                        Welcome to IronPeak! We'll be in touch with you shortly.
                      </p>
                      <Button
                        onClick={() => setSubmitted(false)}
                        variant="outline"
                        className="border-gym-blue text-gym-blue hover:bg-gym-blue hover:text-white font-heading tracking-widest uppercase rounded-full mt-4"
                      >
                        Register Another
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted">
                            First Name *
                          </Label>
                          <Input
                            data-ocid="form.first_name.input"
                            required
                            placeholder="John"
                            value={form.firstName}
                            onChange={(e) => field("firstName", e.target.value)}
                            className="bg-input border-gym-border text-white placeholder:text-gym-muted/50 focus:border-gym-blue focus:ring-gym-blue"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted">
                            Last Name *
                          </Label>
                          <Input
                            data-ocid="form.last_name.input"
                            required
                            placeholder="Doe"
                            value={form.lastName}
                            onChange={(e) => field("lastName", e.target.value)}
                            className="bg-input border-gym-border text-white placeholder:text-gym-muted/50 focus:border-gym-blue focus:ring-gym-blue"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted">
                          Phone Number *
                        </Label>
                        <Input
                          data-ocid="form.phone.input"
                          required
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={form.phone}
                          onChange={(e) => field("phone", e.target.value)}
                          className="bg-input border-gym-border text-white placeholder:text-gym-muted/50 focus:border-gym-blue focus:ring-gym-blue"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted">
                          Address *
                        </Label>
                        <Textarea
                          data-ocid="form.address.textarea"
                          required
                          placeholder="123 Main Street, City, Country"
                          value={form.address}
                          onChange={(e) => field("address", e.target.value)}
                          rows={3}
                          className="bg-input border-gym-border text-white placeholder:text-gym-muted/50 focus:border-gym-blue focus:ring-gym-blue resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted">
                          Preferred Language *
                        </Label>
                        <Select
                          value={form.language}
                          onValueChange={(v) => field("language", v)}
                          required
                        >
                          <SelectTrigger
                            data-ocid="form.language.select"
                            className="bg-input border-gym-border text-white focus:border-gym-blue focus:ring-gym-blue"
                          >
                            <SelectValue placeholder="Select your language" />
                          </SelectTrigger>
                          <SelectContent className="bg-gym-card border-gym-border text-white">
                            {[
                              "English",
                              "French",
                              "Spanish",
                              "Arabic",
                              "German",
                              "Portuguese",
                              "Chinese",
                              "Other",
                            ].map((lang) => (
                              <SelectItem
                                key={lang}
                                value={lang}
                                className="focus:bg-gym-blue/20 focus:text-white"
                              >
                                {lang}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {error && (
                        <p
                          data-ocid="form.error_state"
                          className="text-red-400 text-sm"
                        >
                          {error}
                        </p>
                      )}

                      <Button
                        data-ocid="form.submit_button"
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-gym-blue hover:bg-gym-blue-bright text-white font-heading tracking-[0.3em] uppercase py-6 text-base rounded-lg shadow-blue transition-all hover:shadow-blue-lg disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          "Take Part"
                        )}
                      </Button>

                      {submitting && (
                        <div data-ocid="form.loading_state" className="sr-only">
                          Submitting your registration...
                        </div>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gym-darker border-t border-gym-border py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Dumbbell className="w-5 h-5 text-gym-blue" />
                <span className="font-heading text-lg font-bold tracking-widest text-white uppercase">
                  Iron<span className="text-gym-blue">Peak</span>
                </span>
              </div>
              <p className="text-gym-muted text-sm leading-relaxed mb-6">
                Where champions are made. Your premier destination for fitness
                excellence and transformation.
              </p>
              <div className="flex items-center gap-4">
                {["Instagram", "Facebook", "Twitter"].map((label) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-gym-border flex items-center justify-center text-gym-muted hover:text-white hover:border-gym-blue transition-colors text-xs font-heading"
                  >
                    {label[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-widest text-white mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "Home", id: "hero" },
                  { label: "Facilities", id: "facilities" },
                  { label: "Equipment", id: "equipment" },
                  { label: "Join Us", id: "join-form" },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="text-gym-muted hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact — dynamic */}
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-widest text-white mb-6">
                Contact
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-gym-blue mt-0.5 shrink-0" />
                  {contactInfo.address ? (
                    <span className="text-gym-muted whitespace-pre-line">
                      {contactInfo.address}
                    </span>
                  ) : (
                    <span className="text-gym-muted/40 italic">
                      Not set yet
                    </span>
                  )}
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-gym-blue shrink-0" />
                  {contactInfo.phone ? (
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="text-gym-muted hover:text-white transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  ) : (
                    <span className="text-gym-muted/40 italic">
                      Not set yet
                    </span>
                  )}
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-gym-blue shrink-0" />
                  {contactInfo.email ? (
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-gym-muted hover:text-white transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  ) : (
                    <span className="text-gym-muted/40 italic">
                      Not set yet
                    </span>
                  )}
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gym-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gym-muted text-sm">
              &copy; {new Date().getFullYear()} IronPeak Gym. All rights
              reserved.
            </p>
            <p className="text-gym-muted text-sm">
              Built with <span className="text-gym-blue">♥</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ADMIN PANEL (only visible when ?admin=1) */}
      {isAdmin && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          <AnimatePresence>
            {adminOpen && (
              <motion.div
                data-ocid="admin.panel"
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-80 bg-gym-darker border border-gym-blue/40 rounded-xl shadow-2xl overflow-hidden"
              >
                {/* Panel header */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-gym-border bg-gym-blue/10">
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-gym-blue" />
                    <span className="font-heading text-sm font-bold uppercase tracking-widest text-white">
                      Admin Panel
                    </span>
                  </div>
                  <button
                    type="button"
                    data-ocid="admin.close_button"
                    onClick={() => setAdminOpen(false)}
                    className="text-gym-muted hover:text-white transition-colors"
                    aria-label="Close admin panel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Panel body */}
                <div className="p-5 space-y-4">
                  <p className="text-gym-muted text-xs tracking-wide">
                    Update gym contact details displayed in the footer.
                  </p>

                  <div className="space-y-2">
                    <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-gym-blue" /> Gym Address
                    </Label>
                    <Textarea
                      data-ocid="admin.address.textarea"
                      placeholder="Enter gym address…"
                      value={adminForm.address}
                      onChange={(e) => adminField("address", e.target.value)}
                      rows={3}
                      className="bg-input border-gym-border text-white placeholder:text-gym-muted/40 focus:border-gym-blue focus:ring-gym-blue resize-none text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-gym-blue" /> Phone Number
                    </Label>
                    <Input
                      data-ocid="admin.phone.input"
                      type="tel"
                      placeholder="+1 (800) 000-0000"
                      value={adminForm.phone}
                      onChange={(e) => adminField("phone", e.target.value)}
                      className="bg-input border-gym-border text-white placeholder:text-gym-muted/40 focus:border-gym-blue focus:ring-gym-blue text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="font-heading text-xs uppercase tracking-widest text-gym-muted flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-gym-blue" /> Email Address
                    </Label>
                    <Input
                      data-ocid="admin.email.input"
                      type="email"
                      placeholder="info@yourgym.com"
                      value={adminForm.email}
                      onChange={(e) => adminField("email", e.target.value)}
                      className="bg-input border-gym-border text-white placeholder:text-gym-muted/40 focus:border-gym-blue focus:ring-gym-blue text-sm"
                    />
                  </div>

                  <Button
                    data-ocid="admin.save_button"
                    onClick={handleAdminSave}
                    disabled={adminSaving}
                    className="w-full bg-gym-blue hover:bg-gym-blue-bright text-white font-heading tracking-widest uppercase text-sm rounded-lg"
                  >
                    {adminSaving ? (
                      <>
                        <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-3.5 w-3.5" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating toggle button */}
          <button
            type="button"
            data-ocid="admin.open_modal_button"
            onClick={() => setAdminOpen((v) => !v)}
            className="flex items-center gap-2 bg-gym-blue hover:bg-gym-blue-bright text-white font-heading text-xs uppercase tracking-widest px-4 py-2.5 rounded-full shadow-blue transition-all hover:scale-105"
            aria-label="Toggle admin panel"
          >
            <Settings className="w-4 h-4" />
            Admin
          </button>
        </div>
      )}
    </div>
  );
}
