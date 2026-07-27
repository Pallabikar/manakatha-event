import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export default function StyleGuidePage() {
  return (
    <Container className="py-section-md">
      <SectionHeading title="Style Guide" subtitle="Manakatha Events" />

      <section className="mb-section-sm">
        <h3 className="text-h4 font-serif mb-6 border-b border-muted pb-2">Color Palette</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <ColorSwatch name="Background" color="bg-background" hex="#F9F6F0" />
          <ColorSwatch name="Foreground" color="bg-foreground" hex="#1A1A1A" textClass="text-background" />
          <ColorSwatch name="Primary" color="bg-primary" hex="#8C3A27" textClass="text-white" />
          <ColorSwatch name="Primary Hover" color="bg-primary-hover" hex="#A34A36" textClass="text-white" />
          <ColorSwatch name="Secondary" color="bg-secondary" hex="#E8DFD5" />
          <ColorSwatch name="Muted" color="bg-muted" hex="#E3E0D8" />
          <ColorSwatch name="Card" color="bg-card" hex="#FFFFFF" />
        </div>
      </section>

      <section className="mb-section-sm">
        <h3 className="text-h4 font-serif mb-6 border-b border-muted pb-2">Typography</h3>
        <div className="space-y-8">
          <div>
            <p className="text-muted/80 text-small mb-2">Heading 1 - Fraunces</p>
            <h1 className="text-h1">The quick brown fox</h1>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Heading 2 - Fraunces</p>
            <h2 className="text-h2">The quick brown fox</h2>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Heading 3 - Fraunces</p>
            <h3 className="text-h3">The quick brown fox</h3>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Heading 4 - Fraunces</p>
            <h4 className="text-h4">The quick brown fox</h4>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Heading 5 - Fraunces</p>
            <h5 className="text-h5">The quick brown fox</h5>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Heading 6 - Fraunces</p>
            <h6 className="text-h6">The quick brown fox</h6>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Body - Inter</p>
            <p className="text-body max-w-2xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Small - Inter</p>
            <p className="text-small">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
          <div>
            <p className="text-muted/80 text-small mb-2">Caption - Inter</p>
            <p className="text-caption">
              Lorem ipsum dolor sit amet.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-h4 font-serif mb-6 border-b border-muted pb-2">Buttons</h3>
        <div className="flex flex-wrap gap-8 items-center bg-card p-8 rounded-card shadow-card">
          <div className="flex flex-col gap-4">
            <p className="text-small text-muted/80">Primary</p>
            <Button variant="primary" size="md">Plan Your Wedding</Button>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-small text-muted/80">Secondary</p>
            <Button variant="secondary" size="md">View Portfolio</Button>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-small text-muted/80">Outline</p>
            <Button variant="outline" size="md">Contact Us</Button>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-small text-muted/80">Sizes</p>
            <div className="flex items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}

function ColorSwatch({ name, color, hex, textClass = "text-foreground" }: { name: string, color: string, hex: string, textClass?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`h-24 rounded-card shadow-card flex items-end p-4 ${color}`}>
        <span className={`text-small font-medium ${textClass}`}>{hex}</span>
      </div>
      <p className="text-small font-medium">{name}</p>
    </div>
  );
}
