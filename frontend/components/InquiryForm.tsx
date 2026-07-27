"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { destinations } from "@/content/destinations";
import { Container } from "@/components/ui/Container";

const budgetBands = ["₹10-25L", "₹25-50L", "₹50-75L", "₹75L+"];

export default function InquiryForm({ initialDestination = "" }: { initialDestination?: string }) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    destination: initialDestination,
    guestCount: 100,
    budget: "",
    month: "",
    name: "",
    phone: "",
    whatsappOptIn: true
  });

  // Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.destination) newErrors.destination = "Please select a destination to continue.";
    } else if (currentStep === 3) {
      if (!formData.budget) newErrors.budget = "Please select an estimated budget band.";
    } else if (currentStep === 4) {
      if (!formData.month) newErrors.month = "Please provide an estimated event month.";
      if (!formData.name.trim()) newErrors.name = "Please provide your name.";
      if (!formData.phone.trim()) newErrors.phone = "Please provide a contact number.";
      else if (formData.phone.length < 10) newErrors.phone = "Please provide a valid phone number.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setDirection(1);
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setIsSuccess(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="inquiry" className="py-section-lg bg-secondary/10 relative overflow-hidden">
      <Container className="max-w-3xl">
        <div className="text-center mb-12">
          <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
            Chapter 6
          </span>
          <h2 className="text-h2 md:text-h1 font-serif text-foreground">
            Start Your Story
          </h2>
          {!isSuccess && (
            <div className="mt-8 flex justify-center gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className={`h-1.5 w-12 rounded-full transition-colors duration-500 ${step >= i ? 'bg-primary' : 'bg-primary/20'}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="bg-card rounded-card shadow-xl border border-secondary/20 p-8 md:p-12 min-h-[450px] relative flex flex-col justify-between">
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center h-full my-auto"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={40} className="text-primary" />
              </div>
              <h3 className="font-serif text-h3 mb-4">Your Story Begins Now</h3>
              <p className="text-body text-muted/80 max-w-md mb-8">
                Thank you, {formData.name}. We have received your inquiry. Our planning specialists will reach out to you on WhatsApp within the next 24 hours to begin designing your dream wedding.
              </p>
              <a 
                href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi, I just submitted an inquiry on the website for a wedding in ${formData.destination}!`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-button bg-primary px-8 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors"
              >
                <MessageCircle size={20} />
                Message us on WhatsApp now
              </a>
            </motion.div>
          ) : (
            <>
              <div className="flex-1">
                <AnimatePresence custom={direction} mode="wait">
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
                    className="w-full"
                  >
                    {/* Step 1: Destination */}
                    {step === 1 && (
                      <div className="flex flex-col">
                        <h3 className="font-serif text-h4 mb-6">Where is your dream destination?</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {destinations.map((dest) => (
                            <button
                              key={dest.slug}
                              type="button"
                              onClick={() => {
                                setFormData({ ...formData, destination: dest.name });
                                setErrors({});
                              }}
                              className={`p-4 rounded-button border text-center transition-all ${
                                formData.destination === dest.name 
                                  ? 'border-primary bg-primary text-white shadow-md' 
                                  : 'border-secondary/30 hover:border-primary/50 text-foreground'
                              }`}
                            >
                              {dest.name}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, destination: "Undecided" });
                              setErrors({});
                            }}
                            className={`p-4 rounded-button border text-center transition-all ${
                              formData.destination === "Undecided" 
                                ? 'border-primary bg-primary text-white shadow-md' 
                                : 'border-secondary/30 hover:border-primary/50 text-foreground'
                            }`}
                          >
                            Undecided
                          </button>
                        </div>
                        {errors.destination && <p className="text-red-500 text-small mt-4">{errors.destination}</p>}
                      </div>
                    )}

                    {/* Step 2: Guest Count */}
                    {step === 2 && (
                      <div className="flex flex-col">
                        <h3 className="font-serif text-h4 mb-2">How many guests are you expecting?</h3>
                        <p className="text-small text-muted/80 mb-12">Drag the slider to estimate your guest count.</p>
                        
                        <div className="px-4">
                          <input 
                            type="range" 
                            min="50" 
                            max="1000" 
                            step="50"
                            value={formData.guestCount}
                            onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value) })}
                            aria-label="Estimated guest count"
                            className="w-full h-2 bg-secondary/30 rounded-lg appearance-none cursor-pointer accent-primary"
                          />
                          <div className="mt-8 text-center">
                            <span className="text-h1 font-serif text-primary">{formData.guestCount}</span>
                            <span className="text-h5 text-muted/80 ml-2">Guests</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Budget */}
                    {step === 3 && (
                      <div className="flex flex-col">
                        <h3 className="font-serif text-h4 mb-2">What is your estimated budget?</h3>
                        <p className="text-small text-muted/80 mb-8">This helps us recommend the right venues and experiences.</p>
                        
                        <div className="flex flex-col gap-4">
                          {budgetBands.map((band) => (
                            <button
                              key={band}
                              type="button"
                              onClick={() => {
                                setFormData({ ...formData, budget: band });
                                setErrors({});
                              }}
                              className={`p-4 rounded-button border text-left transition-all ${
                                formData.budget === band 
                                  ? 'border-primary bg-primary text-white shadow-md' 
                                  : 'border-secondary/30 hover:border-primary/50 text-foreground'
                              }`}
                            >
                              <span className="text-body font-medium">{band}</span>
                            </button>
                          ))}
                        </div>
                        {errors.budget && <p className="text-red-500 text-small mt-4">{errors.budget}</p>}
                      </div>
                    )}

                    {/* Step 4: Details */}
                    {step === 4 && (
                      <div className="flex flex-col">
                        <h3 className="font-serif text-h4 mb-6">Let's make it official.</h3>
                        
                        <form id="inquiry-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
                          <div>
                            <label htmlFor="month" className="block text-small font-medium text-foreground/80 mb-2">Estimated Event Month</label>
                            <input 
                              type="month" 
                              id="month"
                              value={formData.month}
                              onChange={(e) => {
                                setFormData({ ...formData, month: e.target.value });
                                setErrors({ ...errors, month: "" });
                              }}
                              className={`w-full p-4 rounded-button border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.month ? 'border-red-500' : 'border-secondary/30'}`}
                            />
                            {errors.month && <p className="text-red-500 text-small mt-2">{errors.month}</p>}
                          </div>
                          
                          <div>
                            <label htmlFor="name" className="block text-small font-medium text-foreground/80 mb-2">Your Name</label>
                            <input 
                              type="text" 
                              id="name"
                              placeholder="e.g. Aisha & Rohan"
                              value={formData.name}
                              onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                setErrors({ ...errors, name: "" });
                              }}
                              className={`w-full p-4 rounded-button border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.name ? 'border-red-500' : 'border-secondary/30'}`}
                            />
                            {errors.name && <p className="text-red-500 text-small mt-2">{errors.name}</p>}
                          </div>

                          <div>
                            <label htmlFor="phone" className="block text-small font-medium text-foreground/80 mb-2">WhatsApp Number</label>
                            <input 
                              type="tel" 
                              id="phone"
                              placeholder="+91 98765 43210"
                              value={formData.phone}
                              onChange={(e) => {
                                setFormData({ ...formData, phone: e.target.value });
                                setErrors({ ...errors, phone: "" });
                              }}
                              className={`w-full p-4 rounded-button border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.phone ? 'border-red-500' : 'border-secondary/30'}`}
                            />
                            {errors.phone && <p className="text-red-500 text-small mt-2">{errors.phone}</p>}
                          </div>

                          <label className="flex items-start gap-3 mt-2 cursor-pointer group">
                            <div className="relative flex items-center justify-center mt-1">
                              <input 
                                type="checkbox" 
                                checked={formData.whatsappOptIn}
                                onChange={(e) => setFormData({ ...formData, whatsappOptIn: e.target.checked })}
                                className="sr-only"
                              />
                              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.whatsappOptIn ? 'bg-primary border-primary text-white' : 'border-secondary/50 group-hover:border-primary bg-background'}`}>
                                {formData.whatsappOptIn && <CheckCircle2 size={14} />}
                              </div>
                            </div>
                            <span className="text-small text-muted/80 leading-relaxed">
                              I agree to receive communications via WhatsApp regarding my inquiry. (We will never spam you).
                            </span>
                          </label>
                        </form>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Footer */}
              <div className="pt-8 mt-8 border-t border-secondary/20 flex items-center justify-between z-10">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`inline-flex items-center gap-2 font-medium text-button transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-foreground/60 hover:text-primary'}`}
                >
                  <ArrowLeft size={18} />
                  Back
                </button>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-button bg-primary px-6 py-3 text-button font-medium text-white hover:bg-primary-hover transition-colors"
                  >
                    Next Step
                    <ArrowRight size={18} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="inquiry-form"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-button bg-primary px-8 py-3 text-button font-medium text-white hover:bg-primary-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
