"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    month: "",
    location: "",
    venueDecided: "No",
    whatsappOptIn: true
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Box */}
          <motion.div
            className="relative z-10 w-full max-w-lg bg-background rounded-card shadow-2xl border border-white/20 overflow-hidden flex flex-col max-h-[90vh]"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-primary/10 bg-secondary/5">
              <div>
                <h2 className="text-h4 font-serif text-foreground">Start your story</h2>
                <p className="text-small text-muted-foreground mt-1">Fill in your details and we&apos;ll be in touch.</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-black/5 text-muted-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 overflow-y-auto">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={32} className="text-primary" />
                  </div>
                  <h3 className="font-serif text-h4 mb-3">Request Received</h3>
                  <p className="text-body text-muted-foreground mb-6">
                    Thank you, {formData.name}. Our planning specialists will reach out to you on WhatsApp shortly.
                  </p>
                  <button
                    onClick={onClose}
                    className="rounded-button bg-primary px-8 py-3 text-button font-medium text-white hover:bg-primary-hover transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-small font-medium text-foreground/80 mb-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Enter your Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-4 rounded-button border border-secondary/30 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-small"
                    />
                  </div>

                  <div>
                    <label className="block text-small font-medium text-foreground/80 mb-2">WhatsApp Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+91 Enter Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-4 rounded-button border border-secondary/30 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-small"
                    />
                  </div>

                  <div>
                    <label className="block text-small font-medium text-foreground/80 mb-2">Event Month</label>
                    <input 
                      required
                      type="month" 
                      value={formData.month}
                      onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                      className="w-full p-4 rounded-button border border-secondary/30 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-small"
                    />
                  </div>

                  <div>
                    <label className="block text-small font-medium text-foreground/80 mb-2">Event Location</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Select or type a Location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full p-4 rounded-button border border-secondary/30 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-small"
                    />
                  </div>

                  <div>
                    <label className="block text-small font-medium text-foreground/80 mb-3">Have you already decided the venue?</label>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer text-small">
                        <input 
                          type="radio" 
                          name="venueDecided" 
                          value="Yes"
                          checked={formData.venueDecided === "Yes"}
                          onChange={(e) => setFormData({ ...formData, venueDecided: e.target.value })}
                          className="w-4 h-4 text-primary focus:ring-primary border-secondary/30"
                        />
                        Yes
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-small">
                        <input 
                          type="radio" 
                          name="venueDecided" 
                          value="No"
                          checked={formData.venueDecided === "No"}
                          onChange={(e) => setFormData({ ...formData, venueDecided: e.target.value })}
                          className="w-4 h-4 text-primary focus:ring-primary border-secondary/30"
                        />
                        No
                      </label>
                    </div>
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
                      I agree to receive communications via WhatsApp regarding my inquiry.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4 rounded-button bg-primary px-6 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Get a consultation'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
