"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bricolage_Grotesque } from "next/font/google";
// The conference section documents live code rather than transcribing it, so
// these can't drift. Each conference year owns its own theme — this imports
// 2026's; a future year gets its own section.
import { TYPE as CONF_2026_TYPE } from "@/app/(conference)/conference/2026/theme";
import { ConferenceButton } from "@/app/(conference)/conference/2026/_components/ConferenceButton";
import { AgendaSection } from "@/app/(conference)/conference/2026/_components/AgendaSection";
import { AGENDA_2026 } from "@/app/(conference)/conference/2026/agenda";
import { TestimonialCarousel } from "@/app/(conference)/conference/2026/_components/TestimonialCarousel";
import { TESTIMONIALS_2026 } from "@/app/(conference)/conference/2026/testimonials";
import { ShakaIcon, ArrowRightIcon } from "@/app/(conference)/conference/2026/_components/icons";
import { PrimaryCTA } from "@/components/ui/PrimaryCTA";
import { ArrowIcon, ExternalLinkIcon, PlusIcon, MinusIcon, ChevronDownIcon, SendIcon } from "@/components/ui/icons";
import { InfoBox } from "@/components/ui/InfoBox";
import { LinkCard } from "@/components/ui/LinkCard";
import { ArrowLinkButton } from "@/components/ui/ArrowLinkButton";
import { QuickLinkPill } from "@/components/ui/QuickLinkPill";
import { InlineLink } from "@/components/ui/InlineLink";
import { SpotIllustrationCard } from "@/components/ui/cards";
import { StatComparison } from "@/components/report/StatComparison";
import { DistributionBars } from "@/components/report/DistributionBars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { SectionIcon } from "@/components/ui/SectionIcon";
import { LogoGrid } from "@/components/ui/LogoGrid";
import { BulletPoint } from "@/components/ui/BulletPoint";
import { SocialGlyph } from "@/components/ui/SocialGlyph";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { MobileTooltip } from "@/components/ui/MobileTooltip";
import { MissionStatement } from "@/components/ui/MissionStatement";
import { PrincipleList } from "@/components/ui/PrincipleList";
import { Pagination } from "@/components/ui/Pagination";
import { Container } from "@/components/ui/Container";
import { MemberCard } from "@/components/directory";
import { TeamCard } from "@/components/sections/team";
import { Navbar, MobileNavbar, HamburgerButton } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { MembershipForm } from "@/components/forms/MembershipForm";
import { DirectorySubmitForm } from "@/components/forms/DirectorySubmitForm";
import { FormAlert, FieldError, FormSuccess } from "@/components/ui/FormFeedback";
import { ErrorScreen } from "@/components/ui/ErrorScreen";
import { PressMention } from "@/components/ui/PressMention";
import { BentoPhoto } from "@/components/ui/BentoPhoto";
import {
  FormLabel,
  FormInput,
  FormTextarea,
  FormRadio,
  FormCheckbox,
  FormSelect,
  FormFileUpload,
  FormHelpText,
  FormAgreement,
  FormSubmitButton,
} from "@/components/ui/form-elements";

// Navigation structure
// Loaded so the conference type samples below render in the face they were
// designed for. Docs-only — the main site does not use Bricolage.
//
// Weights must match conferences/2026/layout.tsx exactly. next/font keys its
// cache on the full request, so a different weight list fetches a different
// subset instead of reusing the one the conference already ships.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-bricolage-docs",
});

// Wraps a demo in the conference typeface.
function ConfType({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`${bricolage.variable} ${className ?? ""}`}
      style={{ fontFamily: "var(--font-bricolage-docs), sans-serif" }}
    >
      {children}
    </div>
  );
}

const navigationItems = [
  {
    category: "Navigation",
    items: [
      { id: "nav-desktop", label: "Desktop Navbar" },
      { id: "nav-mobile", label: "Mobile Navbar" },
      { id: "nav-footer", label: "Footer" },
    ],
  },
  {
    category: "Foundation",
    items: [
      { id: "typography-fonts", label: "Font Families" },
      { id: "typography-headings", label: "Headings" },
      { id: "typography-body", label: "Body Text" },
      { id: "typography-wrapping", label: "Text Wrapping" },
      { id: "typography-special", label: "Special Styles" },
      { id: "typography-bulletpoint", label: "Bullet Point" },
      { id: "typography-eyebrow", label: "Section Eyebrow" },
      { id: "typography-sectionheading", label: "Section Heading" },
      { id: "layout-herosection", label: "Hero Section" },
      { id: "typography-sectionlead", label: "Section Lead" },
      { id: "typography-sectionicon", label: "Section Icon" },
    ],
  },
  {
    category: "Colors",
    items: [
      { id: "colors-teal", label: "Primary — Teal" },
      { id: "colors-purple", label: "Secondary — Purple" },
      { id: "colors-gray", label: "Gray Scale" },
      { id: "colors-beige", label: "Beige" },
      { id: "colors-skin", label: "Skin" },
      { id: "colors-orange", label: "Orange" },
      { id: "colors-yellow", label: "Yellow" },
      { id: "colors-neutral", label: "Neutral" },
      { id: "colors-semantic", label: "Semantic Colors" },
    ],
  },
  {
    category: "Buttons",
    items: [
      { id: "button-primarycta", label: "Primary CTA" },
      { id: "button-arrowlink", label: "Arrow Link Button" },
      { id: "button-inlinelink", label: "Inline Link" },
      { id: "button-quicklink", label: "Quick Link Pill" },
      { id: "button-css", label: "CSS Utility Classes" },
    ],
  },
  {
    category: "Cards & Modules",
    items: [
      { id: "card-spotillustration", label: "Spot Illustration Card" },
      { id: "card-logogrid", label: "Logo Grid" },
      { id: "card-carousel", label: "Carousel Testimonial" },
      { id: "card-link", label: "Link Card" },
      { id: "card-principles", label: "Principle List" },
      { id: "card-infobox", label: "Info Box" },
      { id: "card-pressmention", label: "Press Mention" },
      { id: "card-bentophoto", label: "Bento Photo" },
      { id: "card-upcomingevent", label: "Upcoming Event" },
      { id: "card-member", label: "Member Card" },
      { id: "card-team", label: "Team Card" },
    ],
  },
  {
    category: "Data & Reporting",
    items: [
      { id: "data-statcomparison", label: "Stat Comparison" },
      { id: "data-distributionbars", label: "Distribution Bars" },
    ],
  },
  {
    category: "Forms",
    items: [
      { id: "form-input", label: "Text Input" },
      { id: "form-textarea", label: "Textarea" },
      { id: "form-radio", label: "Radio Button" },
      { id: "form-checkbox", label: "Checkbox" },
      { id: "form-select", label: "Select Dropdown" },
      { id: "form-file", label: "File Upload" },
      { id: "form-helptext", label: "Help Text" },
      { id: "form-agreement", label: "Agreement" },
      { id: "form-submit", label: "Submit Button" },
      { id: "form-inquiry", label: "Inquiry Form" },
      { id: "form-membership", label: "Membership Form" },
      { id: "form-directory", label: "Directory Submission Form" },
    ],
  },
  {
    category: "Alerts & Feedback",
    items: [
      { id: "feedback-alert", label: "Form Alert" },
      { id: "feedback-fielderror", label: "Field Error" },
      { id: "feedback-success", label: "Form Success" },
      { id: "feedback-errorscreen", label: "Error Screen" },
    ],
  },
  {
    category: "Interactive",
    items: [
      { id: "interactive-accordion", label: "FAQ Accordion" },
      { id: "interactive-dropdown", label: "Dropdown Menu" },
      { id: "interactive-search", label: "Search Input" },
      { id: "interactive-filter-dropdown", label: "Filter Dropdown" },
      { id: "interactive-toggle", label: "Toggle Button" },
      { id: "interactive-tooltip", label: "Mobile Tooltip" },
      { id: "interactive-mission", label: "Mission Statement" },
      { id: "interactive-pagination", label: "Pagination" },
    ],
  },
  {
    category: "Layout",
    items: [
      { id: "layout-herocontent", label: "Hero Content" },
      { id: "layout-container", label: "Container" },
      { id: "layout-sanityimage", label: "Sanity Image" },
      { id: "layout-grids", label: "Image Grids" },
      { id: "layout-spacing", label: "Spacing & Container" },
      { id: "layout-radius", label: "Border Radius" },
    ],
  },
  {
    category: "Icons",
    items: [
      { id: "icons-all", label: "Icon Library" },
      { id: "icons-social", label: "Social Glyph" },
    ],
  },
  // A year, not a family. Each conference year is a full redesign sharing only
  // the parent palette, so "Conference > 2026" would imply a conference system
  // that 2026 is a variant of — and there is no such thing. 2027 gets its own
  // section beside this one, which is why the ids carry the year too.
  {
    category: "2026 Conference",
    items: [
      { id: "conference-2026-tokens", label: "Theme Tokens" },
      { id: "conference-2026-type", label: "Type Roles" },
      { id: "conference-2026-link", label: "Inline Link" },
      { id: "conference-2026-button", label: "Button" },
      { id: "conference-2026-agenda", label: "Agenda" },
      { id: "conference-2026-testimonials", label: "Testimonial Carousel" },
    ],
  },
];

// Color swatch component
function ColorSwatch({
  name,
  value,
  textColor = "text-gray-140",
  compact = false,
  badge,
}: {
  name: string;
  value: string;
  textColor?: string;
  compact?: boolean;
  badge?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={copyToClipboard}
      className="text-left group"
    >
      <div
        className={`relative w-full ${compact ? "aspect-[3/1]" : "aspect-[4/3]"} rounded-xl mb-2 transition-transform group-hover:scale-105 ${textColor}`}
        style={{ backgroundColor: value }}
      >
        {badge && (
          <span className="absolute bottom-1.5 left-1.5 bg-white/90 text-gray-140 text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md leading-tight">
            {badge}
          </span>
        )}
      </div>
      <p className="font-medium text-sm text-gray-140">{name}</p>
      <p className="text-xs text-gray-100 font-mono">
        {copied ? "Copied!" : value}
      </p>
    </button>
  );
}

// FAQ Accordion Demo
function FAQAccordionDemo() {
  const [openId, setOpenId] = useState<string | null>("1");

  const demoFaqs = [
    { id: "1", question: "What is UXHI?", answer: "UXHI is a community for aloha-centered design, connecting designers, researchers, and product professionals across the islands." },
    { id: "2", question: "How can I get involved?", answer: "You can join our events, volunteer, speak at meetups, or become a sponsor. Visit our Get Involved page for more details." },
    { id: "3", question: "Are events free?", answer: "Most of our community events are free to attend. Some workshops and the UXHI Conference may have a fee." },
  ];

  return (
    <div className="space-y-3 max-w-xl">
      {demoFaqs.map((faq) => (
        <div
          key={faq.id}
          className={`overflow-hidden transition-all duration-300 ${
            openId === faq.id ? "rounded-2xl bg-teal-60" : "rounded-[2rem] bg-white shadow-sm"
          }`}
        >
          <button
            onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
            className={`w-full px-6 py-4 flex items-center justify-between text-left transition-colors ${
              openId === faq.id ? "text-gray-120" : "text-gray-130"
            }`}
          >
            <h4 className="font-medium pr-4">{faq.question}</h4>
            <span className="flex-shrink-0">
              {openId === faq.id ? (
                <MinusIcon className="w-5 h-5" />
              ) : (
                <PlusIcon className="w-5 h-5 text-teal-90" />
              )}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openId === faq.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <div className="px-6 pb-4 text-gray-120 text-base">{faq.answer}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

// Dropdown Demo
function DropdownDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        className="flex items-center gap-2 px-5 py-2.5 text-nav text-gray-120 hover:text-gray-140 transition-colors font-medium border border-gray-30 rounded-full bg-white"
      >
        Dropdown Example
        <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-56"
          >
            <div className="absolute left-6 -top-[7px] w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white z-10" />
            <div className="bg-white rounded-xl shadow-lg border border-gray-20 overflow-hidden py-2">
              {["Option One", "Option Two", "Option Three"].map((item, i) => (
                <button
                  key={i}
                  className="block w-full px-4 py-3 text-left hover:bg-gray-10 transition-colors"
                >
                  <span className="block text-nav font-medium text-gray-140">{item}</span>
                  <span className="block text-sm text-gray-100 mt-0.5">Description text</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(4);
  return (
    <div className="space-y-4">
      <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />
      <p className="text-center text-sm text-gray-100">
        Showing page {page} of 12
      </p>
    </div>
  );
}

// Content wrapper for each item
function ContentSection({
  title,
  description,
  componentPath,
  children
}: {
  title: string;
  description?: string;
  componentPath?: string | string[];
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="font-display text-2xl md:text-3xl text-purple-140 mb-2">{title}</h2>
        {description && <p className="text-gray-110">{description}</p>}
        {componentPath && (
          <div className="mt-2">
            {Array.isArray(componentPath) ? (
              componentPath.map((path) => (
                <p key={path} className="text-xs text-gray-80 font-mono">
                  {path}
                </p>
              ))
            ) : (
              <p className="text-xs text-gray-80 font-mono">{componentPath}</p>
            )}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

// Demo nav items for design system (simplified)
const demoNavItems = [
  { key: "directory", label: "Find Experts", href: "#" },
  {
    key: "get-involved",
    label: "Get Involved",
    href: "#",
    dropdown: [
      { label: "Volunteer", href: "#", description: "Help grow our community" },
      { label: "Become a Speaker", href: "#", description: "Share your expertise" },
    ],
  },
  { key: "events", label: "Events", href: "#" },
  { key: "conference", label: "Conference", href: "#", external: true },
  {
    key: "resources",
    label: "Resources",
    href: "#",
    dropdown: [
      { label: "UX for Students", href: "#", description: "Start your UX journey" },
      { label: "State of UX Report", href: "#", description: "Industry insights" },
    ],
  },
  { key: "shop", label: "Shop", href: "#" },
  {
    key: "about",
    label: "About",
    href: "#",
    dropdown: [
      { label: "Team", href: "#", description: "Meet our volunteers" },
      { label: "FAQs", href: "#", description: "Common questions" },
    ],
  },
];

// Mobile Navbar Demo with state
function MobileNavbarDemo() {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="max-w-md">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-100">Toggle to see animation:</span>
        <HamburgerButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
      </div>
      <MobileNavbar
        items={demoNavItems}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}

// All content components mapped by ID
// Real marks with their measured optical weights, so the demo shows the
// evening-out the component exists to do rather than a tidy fake.
const demoLogos = [
  { weight: 1.39, name: "Hub Coworking Hawaii", src: "/images/company_logos/hub-logo.png", width: 360, height: 144 },
  { weight: 1.30, name: "Purple Mai'a", src: "/images/company_logos/purple-maia.png", width: 288, height: 128 },
  { weight: 1.01, name: "Entrepreneurs Sandbox", src: "/images/company_logos/sandbox-logo.svg", width: 400, height: 128 },
  { weight: 1.00, name: "HTDC", src: "/images/company_logos/htdc-logo.svg", width: 320, height: 128 },
  { weight: 0.87, name: "Adobe", src: "/images/company_logos/adobe-logo.svg", width: 360, height: 144 },
  { weight: 0.65, name: "Servco", src: "/images/company_logos/servco.svg", width: 320, height: 96 },
  { weight: 0.61, name: "Mantle", src: "/images/company_logos/mantle-logo.svg", width: 360, height: 128 },
];

const contentComponents: Record<string, React.ReactNode> = {
  // Navigation
  "nav-desktop": (
    <ContentSection
      title="Desktop Navbar"
      description="Main navigation links with dropdowns, used in the site header. It carries no ground of its own — the Header draws one capsule behind the logo and the nav together once the page scrolls, so a pill here would read as a seam inside that one. That capsule is glass: white at 70% over a medium backdrop blur, so the page reads through it rather than stopping at it. The labels are black, which measures 11:1 on the composite even over purple-140, the darkest ground that scrolls beneath it."
      componentPath="components/layout/Navbar.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-white border border-beige-50 rounded-full px-8 py-2 overflow-x-auto shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04),0px_6px_20px_0px_rgba(0,0,0,0.06)]">
            <Navbar items={demoNavItems} />
          </div>
          <p className="text-xs text-gray-100 mt-3">
            Shown inside a stand-in for the Header capsule, since the nav no longer draws one.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Container</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>No background, radius or padding — the <span className="font-mono text-xs bg-gray-20 px-1 rounded">Header</span> capsule provides them</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-4</span> → <span className="font-mono text-xs bg-gray-20 px-1 rounded">xl:gap-8</span> between items</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">whitespace-nowrap</span> so items never wrap</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Typography</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-base</span> (16px) font size</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">font-medium</span> weight</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-black</span> default color</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">hover:text-gray-120</span> hover</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Icons</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">w-5 h-5</span> (20px) chevron icons</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">rotate-180</span> on dropdown open</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">opacity-60</span> external link icon</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">CTA Button</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)]</span></p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">pl-5 pr-2 py-2</span> padding</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">w-[30px] h-[30px]</span> yellow circle</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-yellow-80</span> → <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-yellow-100</span></p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Link Types</h4>
          <div className="flex flex-wrap gap-6 items-center p-4 bg-beige-30 rounded-xl">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-100">Standard Link</span>
              <span className="text-base font-medium text-black">Events</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-100">With Dropdown</span>
              <span className="flex items-center gap-0.5 text-base font-medium text-black">
                Get Involved
                <ChevronDownIcon className="w-5 h-5" />
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-100">External Link</span>
              <span className="flex items-center gap-0.5 text-base font-medium text-black">
                Conference
                <ExternalLinkIcon className="w-5 h-5 opacity-60" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "nav-mobile": (
    <ContentSection
      title="Mobile Navbar"
      description="Collapsible mobile navigation with accordion-style dropdowns. In the site header it opens over a light scrim, and a tap anywhere outside the panel (or Escape) closes it — the X is not the only way out."
      componentPath="components/layout/Navbar.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <MobileNavbarDemo />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Hamburger Button</h4>
          <div className="flex gap-8 items-center p-4 bg-beige-30 rounded-xl">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-100">Closed</span>
              <div className="p-2 bg-white rounded-lg">
                <div className="w-6 h-5 flex flex-col justify-between">
                  <span className="h-0.5 w-full bg-gray-140 rounded" />
                  <span className="h-0.5 w-full bg-gray-140 rounded" />
                  <span className="h-0.5 w-full bg-gray-140 rounded" />
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-100">Open (X)</span>
              <div className="p-2 bg-white rounded-lg">
                <div className="w-6 h-5 flex flex-col justify-center relative">
                  <span className="h-0.5 w-full bg-gray-140 rounded rotate-45 absolute" />
                  <span className="h-0.5 w-full bg-gray-140 rounded -rotate-45 absolute" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Container</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white</span> background</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-2xl</span> border radius</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">border border-gray-30</span></p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">py-4 px-6</span> padding</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Links</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-base</span> (16px)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">font-medium</span></p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-gray-120</span> default</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">hover:text-teal-90</span></p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Dropdown Items</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">pl-4 ml-2</span> indent</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">border-l-2 border-gray-20</span></p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-gray-110</span></p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Animation</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">framer-motion</span></p>
                <p>Height: 0 → auto</p>
                <p>Opacity: 0 → 1</p>
                <p>Duration: 0.2s (menu), 0.15s (dropdown)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "nav-footer": (
    <ContentSection
      title="Footer"
      description="Site-wide footer with headline, logo, copyright, and 4-column navigation grid. Its ground is beige-50 — the one region on the site that keeps a ground of its own, because it is site meta and the end of the document rather than content that continues. Not the beige-30 plane itself: four pages already end on a beige-30 section, and the footer would have had no edge at all. It was teal-50 until the grounds unified and the headings moved to purple, which left it the only shout on the page."
      componentPath="components/layout/Footer.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="rounded-xl overflow-hidden">
            <Footer />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Container</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-teal-50</span> (#7DDFE9)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">px-6 py-12</span> (48px vertical) padding</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">max-w-[1300px]</span> content width</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">items-start justify-between</span></p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Headline</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">font-semibold</span> Nunito</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-xl</span> (20px)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">leading-[45px]</span> line height</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-gray-120</span></p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-14</span> (56px) to logo row</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Logo + Copyright</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>UXHI logo: <span className="font-mono text-xs bg-gray-20 px-1 rounded">76px × 24px</span></p>
                <p>Copyright: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-sm</span> (14px)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-2</span> between logo and text</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">items-end</span> alignment</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Nav Grid</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>4 columns, <span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-12</span> (48px), <span className="font-mono text-xs bg-gray-20 px-1 rounded">flex-nowrap</span></p>
                <p>Items: <span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-3</span> (12px) vertical</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-base</span> (16px), font-normal</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-gray-120</span></p>
                <p>Social icons: <span className="font-mono text-xs bg-gray-20 px-1 rounded">w-4 h-4</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-1.5</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  // Typography
  "typography-fonts": (
    <ContentSection title="Font Families" description="The two font families used throughout the site.">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 bg-beige-30 rounded-xl">
          <p className="text-sm text-gray-100 mb-2">Display — Dela Gothic One</p>
          <p className="font-display text-3xl text-purple-140">The quick brown fox jumps over the lazy dog</p>
        </div>
        <div className="p-6 bg-beige-30 rounded-xl">
          <p className="text-sm text-gray-100 mb-2">Body — Nunito</p>
          <p className="font-body text-xl text-gray-120">The quick brown fox jumps over the lazy dog</p>
        </div>
      </div>
    </ContentSection>
  ),
  "typography-headings": (
    <ContentSection title="Heading Hierarchy" description="Responsive heading sizes. h1-h3 use display font, h4-h5 use body font.">
      <div className="space-y-6 p-6 bg-beige-30 rounded-xl">
        <div>
          <span className="text-xs text-gray-100 font-mono">h1 — font-display text-4xl/5xl/6xl (responsive)</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-purple-140">Heading One</h1>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">h2 — font-display text-3xl/4xl/5xl (responsive)</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-purple-140">Heading Two</h2>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">h3 — font-display text-2xl/3xl/4xl (responsive) — for callouts, mission statements</span>
          <h3 className="font-display text-2xl md:text-3xl lg:text-4xl text-purple-140">Heading Three</h3>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">h4 — text-xl font-semibold</span>
          <h4 className="font-semibold text-xl text-purple-140">Heading Four</h4>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">h5 — text-lg font-semibold</span>
          <h5 className="font-semibold text-lg text-purple-140">Heading Five</h5>
        </div>
      </div>
    </ContentSection>
  ),
  "typography-body": (
    <ContentSection title="Body Text" description="Body text sizes using the Nunito font.">
      <div className="space-y-4 p-6 bg-beige-30 rounded-xl">
        <div>
          <span className="text-xs text-gray-100 font-mono">Extra Large — text-xl (20px)</span>
          <p className="text-xl text-gray-110">UXHI is a community for aloha-centered design, connecting designers and researchers.</p>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">Large — text-lg (18px)</span>
          <p className="text-lg text-gray-110">UXHI is a community for aloha-centered design, connecting designers and researchers.</p>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">Medium — text-md (16px, same as base)</span>
          <p className="text-base text-gray-110">UXHI is a community for aloha-centered design, connecting designers and researchers across the islands.</p>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">Base — text-base (16px)</span>
          <p className="text-base text-gray-110">UXHI is a community for aloha-centered design, connecting designers and researchers across the islands.</p>
        </div>
        <div>
          <span className="text-xs text-gray-100 font-mono">Small — text-sm (14px)</span>
          <p className="text-sm text-gray-110">UXHI is a community for aloha-centered design, connecting designers and researchers across the islands.</p>
        </div>
      </div>
    </ContentSection>
  ),
  "typography-wrapping": (
    <ContentSection
      title="Text Wrapping"
      description="Where lines are allowed to break. Handled entirely in CSS and entirely at the component level — no page hand-tunes a break, because a break fixed at one viewport is a break broken at the next."
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Headings — text-balance</h4>
          {/* Both columns are pinned to 380px, measured rather than guessed: at
              this width greedy wrapping puts this heading on 340 / 313 / 128px
              lines and balance evens them to 226 / 287 / 268. The pair only
              teaches anything at a width where greedy actually strands a word,
              and a fluid column reaches that width on some screens, not others. */}
          <div className="flex flex-wrap gap-8 p-6 bg-beige-30 rounded-xl">
            <div className="w-[380px]">
              <span className="text-xs text-gray-100 font-mono">balanced — what SectionHeading does</span>
              <SectionHeading size="sm">Together, we shape the future of UX in Hawai&#699;i</SectionHeading>
            </div>
            <div className="w-[380px]">
              <span className="text-xs text-gray-100 font-mono">unbalanced — for comparison only</span>
              {/* A plain h3 with an inline style, not SectionHeading: the
                  component's own text-balance and a `[text-wrap:normal]` class
                  are the same property from the same layer, and the utility
                  Tailwind emits last wins — which is text-balance. An inline
                  style is the only reliable way to show the before. Nothing
                  outside this specimen should ever turn balance off. */}
              <h3
                className="font-display text-xl md:text-3xl text-black"
                style={{ textWrap: "normal" }}
              >
                Together, we shape the future of UX in Hawai&#699;i
              </h3>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Body — text-pretty</h4>
          <div className="p-6 bg-beige-30 rounded-xl">
            <p className="text-base text-gray-110 max-w-[46ch]">
              Every <code>&lt;p&gt;</code>, <code>&lt;li&gt;</code> and <code>&lt;dd&gt;</code> on the
              site gets <code>text-wrap: pretty</code> from a base rule in globals.css, which asks the
              browser to avoid leaving one word alone on a last line. Nothing needs to opt in.
            </p>
          </div>
        </div>
        <div className="text-xs text-gray-100 space-y-2 max-w-[80ch]">
          <p>
            <strong>The rule:</strong> balance headings, pretty body copy, and control the measure.
            A print widow — a paragraph&apos;s last line stranded at the top of the next page or
            column — cannot happen here; the web has neither. What survives is the runt, a lone word
            on a last line, and it only matters in proportion to type size: obvious under a 72px
            display heading, invisible in 16px card copy.
          </p>
          <p>
            <strong>Why CSS and not markup:</strong> both properties re-solve at every viewport,
            where an <code>&amp;nbsp;</code> or a hard <code>&lt;br&gt;</code> fixes one width and
            breaks another — and <code>&amp;nbsp;</code> can force overflow on a phone. Hard breaks
            are legitimate only inside a container whose width cannot change, which is why the
            fixed-width pills on the homepage still carry them.
          </p>
          <p>
            <strong>Measure does the rest.</strong> Constrain a prose block to roughly 45–75
            characters and the rag becomes predictable on its own. Both properties are ignored by
            browsers that do not support them, so neither is load-bearing.
          </p>
        </div>
      </div>
    </ContentSection>
  ),
  "typography-special": (
    <ContentSection title="Special Styles" description="Badges, eyebrows, and link styles.">
      <div className="flex flex-wrap gap-4 items-center p-6 bg-beige-30 rounded-xl">
        <span className="inline-flex items-center gap-2 bg-teal-30 text-teal-120 px-4 py-2 rounded-full text-sm font-bold">
          <span className="w-2 h-2 bg-teal-90 rounded-full animate-pulse" />
          Badge / Eyebrow
        </span>
        <span className="text-purple-140 font-bold uppercase tracking-wider text-sm">
          EYEBROW TEXT
        </span>
        <InlineLink href="#">Link Style (Teal)</InlineLink>
        <InlineLink href="#">Link Style (Purple)</InlineLink>
      </div>
    </ContentSection>
  ),
  "icons-social": (
    <ContentSection
      title="Social Glyph"
      description="LinkedIn, Instagram and website (globe, for portfolios) marks: gray at rest, full colour on hover — purple-140 for the globe, which has no brand. Colour is revealed by group-hover, so the hover target is whatever ancestor carries `group` — the link around it, or a button or row it sits inside."
      componentPath="components/ui/SocialGlyph.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Hover to reveal colour</h4>
          <div className="flex items-center gap-6">
            <a href="#" className="group inline-flex items-center gap-2 text-gray-120">
              <SocialGlyph network="linkedin" size={24} />
              LinkedIn
            </a>
            <a href="#" className="group inline-flex items-center gap-2 text-gray-120">
              <SocialGlyph network="instagram" size={24} />
              Instagram
            </a>
            <a href="#" className="group inline-flex items-center gap-2 text-gray-120">
              <SocialGlyph network="website" size={24} />
              Website
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Sizes</h4>
          <div className="flex items-end gap-6">
            {[16, 20, 24, 32].map((size) => (
              <div key={size} className="group flex flex-col items-center gap-2">
                <SocialGlyph network="linkedin" size={size} />
                <span className="text-xs text-gray-100">{size}px</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-100 max-w-[62ch]">
          The marks fill one square box at one weight, so they read as a set; the
          globe is the one the 2026 conference uses for speaker websites, used in the
          member directory for portfolios. The reveal cross-fades two files rather than filtering one: the resting
          gray is a chosen neutral, not a desaturation of either brand colour.
          LinkedInLink wraps this for profile links.
        </p>
      </div>
    </ContentSection>
  ),
  "typography-bulletpoint": (
    <ContentSection
      title="Bullet Point"
      description="Styled bullet dot for list items. Teal variant for light backgrounds, yellow for dark/purple backgrounds."
      componentPath="components/ui/BulletPoint.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Teal (default)</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <BulletPoint />
              <span className="text-gray-120">List item on a light background</span>
            </li>
            <li className="flex items-start gap-3">
              <BulletPoint />
              <span className="text-gray-120">Another list item example</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Yellow (dark backgrounds)</h4>
          <div className="bg-purple-140 rounded-xl p-6">
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <BulletPoint variant="yellow" />
                <span className="text-white">List item on a dark background</span>
              </li>
              <li className="flex items-start gap-3">
                <BulletPoint variant="yellow" />
                <span className="text-white">Another list item example</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "typography-eyebrow": (
    <ContentSection
      title="Section Eyebrow"
      description="Uppercase label used above section content. 20px, bold, wide tracking. Renders as h4 by default; as=&quot;p&quot; when it sits above a higher-level heading. variant=&quot;light&quot; (default) is purple-120 for beige and white grounds; variant=&quot;dark&quot; is purple-30 for the purple-140 bands, e.g. &quot;Next step&quot; above step 2 of the join form."
      componentPath="components/ui/SectionEyebrow.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Default</h4>
          <SectionEyebrow>Our Committees</SectionEyebrow>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Centered</h4>
          <SectionEyebrow className="text-center">Successful Partnerships</SectionEyebrow>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Dark (variant=&quot;dark&quot;, as=&quot;p&quot;)</h4>
          <div className="bg-purple-140 rounded-xl p-6 text-center">
            <SectionEyebrow as="p" variant="dark" className="mb-3">Next step</SectionEyebrow>
            <SectionHeading as="h3" size="md" color="white">Join our member directory</SectionHeading>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "typography-sectionheading": (
    <ContentSection
      title="Section Heading"
      description="Display heading for page sections. Uses Dela Gothic One with responsive sizing. Supports size variants (display, hero, xl, lg, md, sm, card), two colour variants (purple for light grounds, white for dark), and heading tags (h1-h3). Every size carries text-balance, so a heading never leaves one word alone on its last line at any viewport."
      componentPath="components/ui/SectionHeading.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Size Variants</h4>
          <div className="space-y-4 p-6 bg-beige-30 rounded-xl">
            <div>
              <span className="text-xs text-gray-100 font-mono">display — homepage hero only (36 → 60 → 72px)</span>
              <SectionHeading as="h1" size="display">Display Title</SectionHeading>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">hero — interior page h1 (32px → 4xl → 5xl)</span>
              <SectionHeading as="h1" size="hero">Hero Title</SectionHeading>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">xl — large CTA headings (28px → 5xl → 6xl; leading-tight, 64px at 6xl)</span>
              <SectionHeading size="xl">Extra Large</SectionHeading>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">lg — primary section headings (28px → 5xl, leading-tight)</span>
              <SectionHeading size="lg">Large Heading</SectionHeading>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">md (default) — standard section headings (2xl → 4xl)</span>
              <SectionHeading>Medium Heading</SectionHeading>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">sm — subsection headings (xl → 3xl)</span>
              <SectionHeading size="sm">Small Heading</SectionHeading>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">card — a title inside a card (xl → 2xl)</span>
              <SectionHeading as="h3" size="card">Card Title</SectionHeading>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">statement — the mission sentence (phone: Nunito bold 24px, leading 1.35; md+: Dela 3xl → 4xl, leading-tight)</span>
              <SectionHeading size="statement">A sentence set in display type, which is why it starts a step below sm although it ends in the same place.</SectionHeading>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Line Height</h4>
          <div className="p-6 bg-beige-30 rounded-xl text-sm text-gray-110 space-y-3 mb-8">
            <p>
              <strong className="text-gray-130">The size variant owns the leading — never set it inline.</strong>{" "}
              Tailwind&apos;s default line-height falls to 1.0 by{" "}
              <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-5xl</span>, which reads as
              cramped on display type, so <span className="font-mono text-xs bg-gray-20 px-1 rounded">xl</span>{" "}
              and <span className="font-mono text-xs bg-gray-20 px-1 rounded">lg</span> pin their own{" "}
              <span className="font-mono text-xs bg-gray-20 px-1 rounded">leading-tight</span> rather than
              inherit it. A one-off{" "}
              <span className="font-mono text-xs bg-gray-20 px-1 rounded">leading-*</span> in a consumer&apos;s
              className is how the two large sizes drifted apart in the first place.
            </p>
          </div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Spacing Convention</h4>
          <div className="p-6 bg-beige-30 rounded-xl text-sm text-gray-110 space-y-3">
            <p>
              <strong className="text-gray-130">24px sits between a heading and the content beneath it</strong>{" "}
              — site-wide, in every instance.
            </p>
            <p>
              It is applied one of two ways depending on the layout:{" "}
              <span className="font-mono text-xs bg-gray-20 px-1 rounded">mb-6</span> on the heading
              in normal flow, or{" "}
              <span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-6</span> on a flex
              parent (which is how every page hero is built). Both resolve to the same 24px.
            </p>
            <p>
              <strong className="text-gray-130">Do not add a default margin to the component.</strong>{" "}
              The seven page heroes space via their parent&rsquo;s{" "}
              <span className="font-mono text-xs bg-gray-20 px-1 rounded">gap-6</span>, so a built-in{" "}
              <span className="font-mono text-xs bg-gray-20 px-1 rounded">mb-6</span> would stack on
              top of it and double their spacing to 48px.
            </p>
            <p>
              Larger gaps (<span className="font-mono text-xs bg-gray-20 px-1 rounded">mb-12</span>)
              are reserved for headings that sit above a grid or card row, where more air is
              deliberate. A heading that ends its block takes no margin at all.
            </p>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Color Variants</h4>
          <div className="space-y-4">
            <div className="p-4 bg-beige-30 rounded-xl">
              <SectionHeading>Purple (default) &mdash; every heading on a light ground</SectionHeading>
            </div>
            <div className="p-4 bg-purple-140 rounded-xl">
              <SectionHeading color="white">White &mdash; every heading on a dark one</SectionHeading>
            </div>
            <p className="text-xs text-gray-100 max-w-[80ch]">
              <strong className="text-gray-130">Two colours, and the union enforces it.</strong> There
              were four: <code>black</code> on the eight page h1s, <code>gray-130</code> on the
              homepage mission statement, and a hand-rolled h2 on /about giving that same sentence
              <code> purple-120</code> — so the identical sentence appeared in two colours across two
              pages, and a page title sat in a third. <code>black</code> and <code>gray</code> are
              gone from <code>HeadingColor</code>, which turns a future <code>color=&quot;black&quot;</code>
              into a type error rather than a decision nobody notices for six months.
            </p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "layout-herosection": (
    <ContentSection
      title="Hero Section"
      description="Outer wrapper for interior page heroes. Caps at 1400px and centres. It is the positioned ancestor the hero art anchors to, so capping it brings both halves in together — text and art — rather than leaving them pinned to opposite screen edges. It also paints the hero ground, beige-30, so every interior hero matches the homepage’s."
      componentPath="components/ui/HeroSection.tsx"
    >
      <div className="space-y-4 text-sm text-gray-110">
        <div className="p-6 bg-beige-30 rounded-xl space-y-3">
          <p>
            <strong className="text-gray-130">Why it exists.</strong> Before this component,
            the same wrapper markup was inline on all seven interior pages, the hero text sat
            96px from the viewport edge, and the body content below sat in a centred
            1280&ndash;1400px column. The two agreed at roughly 1592px wide and diverged past
            it — 164px apart at 1920, 544px at 2560, with over half the screen empty between
            the heading and the art.
          </p>
          <p>
            <strong className="text-gray-130">Below 1400px nothing changes.</strong> The cap
            only engages once the viewport exceeds it, so laptop and mobile layouts are
            untouched.
          </p>
          <p>
            <strong className="text-gray-130">It owns the hero ground,</strong>{" "}
            <span className="font-mono text-xs bg-gray-20 px-1 rounded">beige-30</span> — the same
            ground the homepage hero shows. Interior pages used to set{" "}
            <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-beige-10</span> on{" "}
            <span className="font-mono text-xs bg-gray-20 px-1 rounded">&lt;main&gt;</span>, a step
            lighter, and every beige ground on the site has since moved to beige-30 — two beiges
            that close together read as a smudge across a section edge rather than as two bands.
            Keeping the colour here makes the hero&apos;s ground a fact about the component instead
            of a line each page has to get right. It is painted on a full-width box inside the
            component, not on the capped one: a background on a 1400px box stops at 1400px, and a
            page whose <span className="font-mono text-xs bg-gray-20 px-1 rounded">&lt;main&gt;</span>{" "}
            ever set a different ground would show it as gutters either side.
          </p>
          <p>
            Pairs with <span className="font-mono text-xs bg-gray-20 px-1 rounded">HeroContent</span>{" "}
            for the left column. The homepage does not use either — it has its own centred hero,
            which shows the page ground rather than painting one.
          </p>
        </div>
      </div>
    </ContentSection>
  ),

  "typography-sectionlead": (
    <ContentSection
      title="Section Lead"
      description="Supporting paragraph that sits directly beneath a heading, including the lead in every page hero. Pairs with SectionHeading — use size=&quot;hero&quot; under a display/hero heading, size=&quot;md&quot; under smaller section headings, and size=&quot;lg&quot; for a short one-liner that md leaves looking undersized. Every size owns a responsive ramp; a lead pinned to a single value is a lead that has stopped responding. Keeps subheadline type out of page files. hero and lg balance their lines; md is running copy and takes the site-wide text-pretty instead."
      componentPath="components/ui/SectionLead.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Size Variants</h4>
          <div className="space-y-5 p-6 bg-beige-30 rounded-xl">
            <div>
              <span className="text-xs text-gray-100 font-mono">hero — under a display/hero heading (lg → xl → 2xl)</span>
              <SectionLead>
                A Hawai&#699;i-rooted approach to human-centered design, grounded in care for
                people, culture, community, and place.
              </SectionLead>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">lg — a short one-line lead (lg → xl)</span>
              <SectionLead size="lg">
                UXHI is the perfect place to learn, network, and grow your skills.
              </SectionLead>
            </div>
            <div>
              <span className="text-xs text-gray-100 font-mono">md — under a section heading (base → lg)</span>
              <SectionLead size="md">
                Supporting copy that introduces a section without competing with its heading.
              </SectionLead>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Color Variants</h4>
          <div className="space-y-4">
            <div className="p-4 bg-beige-30 rounded-xl">
              <SectionLead size="md">Gray (default) &mdash; every lead on a light ground</SectionLead>
            </div>
            <div className="p-4 bg-purple-140 rounded-xl">
              <SectionLead size="md" color="white">White &mdash; every lead on a dark one</SectionLead>
            </div>
            <p className="text-xs text-gray-100 max-w-[80ch]">
              Two colours, as with <code>SectionHeading</code>. <code>black</code> is gone: the only
              things using it were the seven interior hero leads, each an inline{" "}
              <code>&lt;p&gt;</code> repeating this component&apos;s job, and the only leads on the
              site that were not gray-120. They go through <code>size=&quot;lg&quot;</code> now.
            </p>

          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "typography-sectionicon": (
    <ContentSection
      title="Section Icon"
      description="Centered icon above a section intro. Wraps Next.js Image with fill + object-contain. Default is the 80px mark that opens a section on its own, and is what every section intro uses; it steps down to 64px on phones (below md). sm is 56px, for an icon that labels what follows rather than opening a section; it has no caller today (FormSuccess moved up to the default 80px). lg is 96px and exists for exactly one mark: the UXHI conference icon on the events page, a logo standing in for the conference rather than a spot illustration, which reads as undersized at 80. A deliberate exception, not a tier — a second caller would mean the default is wrong."
      componentPath="components/ui/SectionIcon.tsx"
    >
      <div className="flex gap-8 items-end">
        <div className="text-center">
          <SectionIcon src="/images/icons/icon-community.svg" alt="Community" />
          <span className="text-xs text-gray-100 font-mono">Default (64px phone → 80px md+)</span>
        </div>
        <div className="text-center">
          <SectionIcon src="/images/icons/icon-community.svg" alt="Community" size="sm" />
          <span className="text-xs text-gray-100 font-mono">sm (56px)</span>
        </div>
        <div className="text-center">
          <SectionIcon src="/images/icons/icon-community.svg" alt="Community" size="lg" />
          <span className="text-xs text-gray-100 font-mono">lg (96px)</span>
        </div>
      </div>
    </ContentSection>
  ),

  // Colors
  "colors-teal": (
    <ContentSection title="Primary — Teal" description="Primary brand color palette (15-step scale from Figma). Click any swatch to copy its hex value.">
      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        <ColorSwatch name="10" value="#F1FDFB" />
        <ColorSwatch name="20" value="#D4F5F7" />
        <ColorSwatch name="30" value="#B7EEF2" />
        <ColorSwatch name="40" value="#9AE6EE" />
        <ColorSwatch name="50" value="#7DDFE9" />
        <ColorSwatch name="60" value="#60D7E5" />
        <ColorSwatch name="70" value="#43CFE0" />
        <ColorSwatch name="80" value="#26C8DC" />
        <ColorSwatch name="90" value="#09C0D7" textColor="text-white" badge="Brand" />
        <ColorSwatch name="100" value="#08A5B8" textColor="text-white" />
        <ColorSwatch name="110" value="#06899A" textColor="text-white" />
        <ColorSwatch name="120" value="#056E7B" textColor="text-white" />
        <ColorSwatch name="130" value="#04525C" textColor="text-white" />
        <ColorSwatch name="140" value="#03373D" textColor="text-white" />
        <ColorSwatch name="150" value="#011B1F" textColor="text-white" />
      </div>
    </ContentSection>
  ),
  "colors-purple": (
    <ContentSection title="Secondary — Purple" description="Secondary brand color palette (15-step scale from Figma). Click any swatch to copy its hex value.">
      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        <ColorSwatch name="10" value="#EBE9FA" />
        <ColorSwatch name="20" value="#D7D2F5" />
        <ColorSwatch name="30" value="#C4BCF0" />
        <ColorSwatch name="40" value="#B0A5EB" />
        <ColorSwatch name="50" value="#9C8FE6" />
        <ColorSwatch name="60" value="#8879E1" />
        <ColorSwatch name="70" value="#7562DD" />
        <ColorSwatch name="80" value="#614CD8" textColor="text-white" />
        <ColorSwatch name="90" value="#4D35D3" textColor="text-white" />
        <ColorSwatch name="100" value="#412BC2" textColor="text-white" />
        <ColorSwatch name="110" value="#4424A7" textColor="text-white" badge="Brand" />
        <ColorSwatch name="120" value="#392092" textColor="text-white" />
        <ColorSwatch name="130" value="#2E1B7E" textColor="text-white" />
        <ColorSwatch name="140" value="#231769" textColor="text-white" badge="Brand" />
        <ColorSwatch name="150" value="#120C35" textColor="text-white" />
      </div>
    </ContentSection>
  ),
  "colors-gray": (
    <ContentSection title="Gray Scale" description="Neutral gray palette (15-step scale from Figma). Click any swatch to copy its hex value.">
      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        <ColorSwatch name="10" value="#F8F9FA" />
        <ColorSwatch name="20" value="#ECEEF0" />
        <ColorSwatch name="30" value="#DFE2E6" />
        <ColorSwatch name="40" value="#D3D7DC" />
        <ColorSwatch name="50" value="#C6CCD1" />
        <ColorSwatch name="60" value="#BAC0C7" />
        <ColorSwatch name="70" value="#ADB5BD" />
        <ColorSwatch name="80" value="#969DA4" textColor="text-white" />
        <ColorSwatch name="90" value="#7E858C" textColor="text-white" />
        <ColorSwatch name="100" value="#676D73" textColor="text-white" />
        <ColorSwatch name="110" value="#50555A" textColor="text-white" />
        <ColorSwatch name="120" value="#383D42" textColor="text-white" />
        <ColorSwatch name="130" value="#212529" textColor="text-white" />
        <ColorSwatch name="140" value="#16191B" textColor="text-white" />
        <ColorSwatch name="150" value="#0B0C0E" textColor="text-white" />
      </div>
    </ContentSection>
  ),
  "colors-beige": (
    <ContentSection title="Beige" description="Warm neutral palette (15-step scale). Click any swatch to copy its hex value.">
      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        <ColorSwatch name="10" value="#FDFBF7" />
        <ColorSwatch name="20" value="#F9F5ED" />
        <ColorSwatch name="30" value="#F4F1EA" />
        <ColorSwatch name="40" value="#EDE8DD" />
        <ColorSwatch name="50" value="#E5DED0" />
        <ColorSwatch name="60" value="#DCD3C2" />
        <ColorSwatch name="70" value="#D0C5B0" />
        <ColorSwatch name="80" value="#C0B49B" />
        <ColorSwatch name="90" value="#ADA084" textColor="text-white" />
        <ColorSwatch name="100" value="#968A6D" textColor="text-white" />
        <ColorSwatch name="110" value="#7B7159" textColor="text-white" />
        <ColorSwatch name="120" value="#625A47" textColor="text-white" />
        <ColorSwatch name="130" value="#4A4335" textColor="text-white" />
        <ColorSwatch name="140" value="#332E25" textColor="text-white" />
        <ColorSwatch name="150" value="#1C1A14" textColor="text-white" />
      </div>
      <p className="text-xs text-gray-100 mt-4 max-w-[80ch]">
        <strong className="text-gray-130">beige-30 is the plane. White is what sits on it.</strong>{" "}
        Every page and section ground on the site is beige-30 — cards, tiles, filter bars and
        inputs are white. Two rules fell out of one idea: a change of ground should mark a change
        in kind, not simply the next section. beige-10 over beige-30 read as a smudge across the
        edge rather than two bands, four points of luminance apart; white over beige read as a
        hard cut through content that was still continuing. Purple is the exception that proves
        it — a CTA band genuinely is a different kind of thing.{" "}
        <strong className="text-gray-130">The lighter steps are for surfaces, never grounds:</strong>{" "}
        beige-10 is the LinkCard hover and the merch product tile. beige-50 is the exception that
        keeps the rule — the footer, the one region that ends the document rather than continuing
        it, plus the hairline rule inside a card. This documentation page is the one white ground left, and deliberately: the specimens
        on it are themselves beige-30, and would dissolve into a beige page.
      </p>
    </ContentSection>
  ),
  "colors-skin": (
    <ContentSection title="Skin" description="Peach-to-umber palette for spot illustrations (not UI). 15-step scale covering a range of skin tones. Click any swatch to copy its hex value.">
      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        <ColorSwatch name="10" value="#FDF0EA" />
        <ColorSwatch name="20" value="#F8DFD2" />
        <ColorSwatch name="30" value="#F0CBBA" />
        <ColorSwatch name="40" value="#E5B5A1" />
        <ColorSwatch name="50" value="#D9A08A" />
        <ColorSwatch name="60" value="#CB8B74" />
        <ColorSwatch name="70" value="#BA7560" textColor="text-white" />
        <ColorSwatch name="80" value="#A5614E" textColor="text-white" />
        <ColorSwatch name="90" value="#8E4F3E" textColor="text-white" />
        <ColorSwatch name="100" value="#774030" textColor="text-white" />
        <ColorSwatch name="110" value="#613325" textColor="text-white" />
        <ColorSwatch name="120" value="#4C271C" textColor="text-white" />
        <ColorSwatch name="130" value="#381C14" textColor="text-white" />
        <ColorSwatch name="140" value="#26130D" textColor="text-white" />
        <ColorSwatch name="150" value="#140A07" textColor="text-white" />
      </div>
    </ContentSection>
  ),
  "colors-neutral": (
    <ContentSection title="Neutral" description="Background and accent colors. Click any swatch to copy its hex value.">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <ColorSwatch name="White" value="#ffffff" />
        <ColorSwatch name="Beige-10" value="#FDFBF7" badge="Background" />
        <ColorSwatch name="Black" value="#000000" textColor="text-white" />
      </div>
    </ContentSection>
  ),
  "colors-semantic": (
    <ContentSection title="Semantic Colors" description="Maps raw scale values to their semantic roles. These are not new CSS variables — they reference the scale tokens above. Use these mappings when choosing colors by purpose.">
      <div className="space-y-10">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Background</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <ColorSwatch name="Background" value="#FDFBF7" badge="beige-10" />
            <ColorSwatch name="Background Elevated" value="#FFFFFF" badge="white" />
            <ColorSwatch name="Background Subtle" value="#F8F9FA" badge="gray-10" />
            <ColorSwatch name="Background Accent" value="#F1FDFB" badge="teal-10" />
            <ColorSwatch name="Background Inverse" value="#231769" textColor="text-white" badge="purple-140" />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Text</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <ColorSwatch name="Text Primary" value="#16191B" textColor="text-white" badge="gray-140" />
            <ColorSwatch name="Text Secondary" value="#50555A" textColor="text-white" badge="gray-110" />
            <ColorSwatch name="Text Tertiary" value="#676D73" textColor="text-white" badge="gray-100" />
            <ColorSwatch name="Text Inverse" value="#FFFFFF" badge="white" />
            <ColorSwatch name="Text Inverse Secondary" value="#9C8FE6" badge="purple-50" />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Foreground (Icons & Accents)</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <ColorSwatch name="Foreground Primary" value="#231769" textColor="text-white" badge="purple-140" />
            <ColorSwatch name="Foreground Secondary" value="#09C0D7" textColor="text-white" badge="teal-90" />
            <ColorSwatch name="Foreground Inverse" value="#FFFFFF" badge="white" />
            <ColorSwatch name="Foreground Muted" value="#969DA4" textColor="text-white" badge="gray-80" />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Dividers & Borders</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <ColorSwatch name="Border Default" value="#DFE2E6" badge="gray-30" />
            <ColorSwatch name="Border Subtle" value="#ECEEF0" badge="gray-20" />
            <ColorSwatch name="Border Inverse" value="rgba(255,255,255,0.2)" badge="white/20" />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Status</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <ColorSwatch name="Warning" value="#FF6933" textColor="text-white" badge="orange-90" />
            <ColorSwatch name="Warning Subtle" value="var(--color-warning-subtle)" badge="warning-subtle" />
            <ColorSwatch name="Success" value="#09C0D7" textColor="text-white" badge="teal-90" />
            <ColorSwatch name="Danger" value="#F34100" textColor="text-white" badge="orange-110" />
            <ColorSwatch name="Info" value="#9C8FE6" badge="purple-50" />
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "colors-orange": (
    <ContentSection title="Orange" description="Orange color palette (15-step scale from Figma). Click any swatch to copy its hex value.">
      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        <ColorSwatch name="10" value="#FFE7DE" />
        <ColorSwatch name="20" value="#FFD7C8" />
        <ColorSwatch name="30" value="#FFCBB8" />
        <ColorSwatch name="40" value="#FFBFA8" />
        <ColorSwatch name="50" value="#FFB398" />
        <ColorSwatch name="60" value="#FFA787" />
        <ColorSwatch name="70" value="#FF9B77" />
        <ColorSwatch name="80" value="#FF9066" badge="Brand" />
        <ColorSwatch name="90" value="#FF6933" textColor="text-white" />
        <ColorSwatch name="100" value="#FF571A" textColor="text-white" />
        <ColorSwatch name="110" value="#F34100" textColor="text-white" />
        <ColorSwatch name="120" value="#CC3600" textColor="text-white" />
        <ColorSwatch name="130" value="#A62D00" textColor="text-white" />
        <ColorSwatch name="140" value="#802200" textColor="text-white" />
        <ColorSwatch name="150" value="#4D1400" textColor="text-white" />
      </div>
    </ContentSection>
  ),
  "colors-yellow": (
    <ContentSection title="Yellow" description="Yellow color palette (15-step scale from Figma). Click any swatch to copy its hex value.">
      <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
        <ColorSwatch name="10" value="#FFF4D7" />
        <ColorSwatch name="20" value="#FFEDBC" />
        <ColorSwatch name="30" value="#FFE8A8" />
        <ColorSwatch name="40" value="#FFE293" />
        <ColorSwatch name="50" value="#FFDD7F" />
        <ColorSwatch name="60" value="#FFD76B" />
        <ColorSwatch name="70" value="#FFD257" />
        <ColorSwatch name="80" value="#FFCC40" badge="Brand" />
        <ColorSwatch name="90" value="#FFC420" />
        <ColorSwatch name="100" value="#FCB900" />
        <ColorSwatch name="110" value="#DBA000" textColor="text-white" />
        <ColorSwatch name="120" value="#B88700" textColor="text-white" />
        <ColorSwatch name="130" value="#966800" textColor="text-white" />
        <ColorSwatch name="140" value="#735400" textColor="text-white" />
        <ColorSwatch name="150" value="#2E2200" textColor="text-white" />
      </div>
    </ContentSection>
  ),

  // Buttons
  "button-primarycta": (
    <ContentSection
      title="Primary CTA"
      description="Pill button with arrow circle. Variants: default (yellow circle), subdued (gray circle, for secondary CTAs), dark (for dark backgrounds). Internal links use right arrow, external links use up-right arrow. An optional shortLabel swaps in shorter wording below md, for a label that survives a desktop line but not a phone's. A same-page anchor (an href starting with #) renders as a plain <a> rather than Next's Link, which ignores a click on the hash already in the URL; the browser re-scrolls every time."
      componentPath="components/ui/PrimaryCTA.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Default Variant</h4>
          <div className="flex flex-wrap gap-4 items-center">
            <PrimaryCTA href="#">Join us</PrimaryCTA>
            <PrimaryCTA href="#" external>External Link</PrimaryCTA>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Subdued Variant</h4>
          <div className="flex flex-wrap gap-4 items-center">
            <PrimaryCTA href="#" variant="subdued">Secondary action</PrimaryCTA>
            <PrimaryCTA href="#" external variant="subdued">External Subdued</PrimaryCTA>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Short label below md (<code>shortLabel</code>)</h4>
          <div className="flex flex-wrap gap-4 items-center">
            <PrimaryCTA href="#" shortLabel="aloha-centered design">What is aloha-centered design?</PrimaryCTA>
          </div>
          <p className="text-xs text-gray-100 mt-3">
            Narrow the window past md to see it swap. Both labels are in the markup and one is
            <code> display:none</code>, so a screen reader is only offered the one on screen.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Dark Variant</h4>
          <div className="flex flex-wrap gap-4 items-center p-6 bg-purple-140 rounded-xl">
            <PrimaryCTA href="#" variant="dark">Dark Variant</PrimaryCTA>
            <PrimaryCTA href="#" external variant="dark">External Dark</PrimaryCTA>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "button-arrowlink": (
    <ContentSection
      title="Arrow Link Button"
      description="Text with an arrow in a pill. Dark (default, for purple backgrounds) and light (for white/beige backgrounds) draw the pill only under the cursor — they are links that reward a hover. Below md, where there is no hover, both wear their pill at rest: dark looks like solid, light takes PrimaryCTA’s white pill with a gray-30 border. Solid wears the pill at rest, for the one CTA a purple panel is actually asking to be clicked; its fill and border are PrimaryCTA’s dark variant, so the two filled things the site puts on purple agree. All three take an optional leading icon."
      componentPath="components/ui/ArrowLinkButton.tsx"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-6 items-center p-6 bg-purple-140 rounded-xl">
          <ArrowLinkButton href="#">Dark (default)</ArrowLinkButton>
          <ArrowLinkButton href="#" variant="solid">Solid</ArrowLinkButton>
        </div>
        <div className="flex flex-wrap gap-6 items-center p-6 bg-white rounded-xl border border-gray-30">
          <ArrowLinkButton href="#" variant="light">Light</ArrowLinkButton>
        </div>
        <div className="flex flex-wrap gap-6 items-center p-6 bg-beige-30 rounded-xl">
          <ArrowLinkButton href="#" external variant="light" icon={<SocialGlyph network="instagram" size={20} />}>
            Follow @uxhicommunity
          </ArrowLinkButton>
          <ArrowLinkButton href="#" external variant="light" icon={<SocialGlyph network="linkedin" size={20} />}>
            Follow @uxhi
          </ArrowLinkButton>
        </div>
        <p className="text-xs text-gray-100">
          An optional <code>icon</code> sits before the label. The link carries <code>group</code>,
          so a <code>SocialGlyph</code> passed here does its grey-to-colour reveal on the link&apos;s
          own hover with nothing wired up.
        </p>
      </div>
    </ContentSection>
  ),
  "button-inlinelink": (
    <ContentSection
      title="Inline Link"
      description="A link in running copy takes the colour of the copy it sits in — no colour of its own, font-medium against the paragraph's normal, and a dotted rule beneath. Weight and rule do the marking. There used to be two variants, teal-90 at semibold and purple-140, and both were markers stacked on a marker: the rule already says link, and a coloured word pulls the eye off the sentence it belongs to. One treatment now reads correctly on the beige plane, on the purple bands and inside a dark card, with no variant for each. The rule is drawn in the text's own colour at 40% rather than a fixed grey, so the relationship holds on every ground; hover fades the link rather than recolouring it. The 2026 conference site was already here; the two share no code, so the decision has to be made in both places and can drift. A same-page anchor (an href starting with #) renders as a plain <a> rather than Next's Link, which ignores a click on the hash already in the URL; the browser re-scrolls every time."
      componentPath="components/ui/InlineLink.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">On the beige plane</h4>
          <p className="text-base text-gray-110 mb-4">Gray-120 body copy, so the links are gray-120. External ones carry the icon.</p>
          <div className="p-6 bg-beige-30 rounded-xl">
            <p className="text-base text-gray-120 leading-relaxed">
              Learn more about our community on the{" "}
              <InlineLink href="/about">About page</InlineLink>{" "}
              or visit the{" "}
              <InlineLink href="https://uxhicon.com">UXHI Conference website</InlineLink>.
            </p>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">On a purple band</h4>
          <p className="text-base text-gray-110 mb-4">The same component, unchanged. White copy, so the links are white &mdash; this is the case the teal variant used to shout on.</p>
          <div className="p-6 bg-purple-140 rounded-xl">
            <p className="text-base text-white leading-relaxed">
              Propose a topic as a presenter at our{" "}
              <InlineLink href="https://uxhicon.com">UXHI Conference</InlineLink>{" "}
              or{" "}
              <InlineLink href="/events">local events</InlineLink>.
            </p>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Icon Control</h4>
          <p className="text-base text-gray-110 mb-4">You can override the default icon behavior with showIcon prop.</p>
          <div className="p-6 bg-beige-30 rounded-xl space-y-3">
            <p className="text-base text-gray-120">
              External with icon (default):{" "}
              <InlineLink href="https://example.com">Example Link</InlineLink>
            </p>
            <p className="text-base text-gray-120">
              External without icon:{" "}
              <InlineLink href="https://example.com" showIcon={false}>Example Link</InlineLink>
            </p>
            <p className="text-base text-gray-120">
              Internal with icon:{" "}
              <InlineLink href="/about" showIcon>About Page</InlineLink>
            </p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "button-quicklink": (
    <ContentSection
      title="Quick Link Pill"
      description="Pill with icon, label, and subtitle. Used on hero sections (/get-involved, /resources, /about). A same-page anchor (an href starting with #) renders as a plain <a> rather than Next's Link, which ignores a click on the hash already in the URL; the browser re-scrolls every time."
      componentPath="components/ui/QuickLinkPill.tsx"
    >
      <div className="flex flex-wrap gap-4">
        <QuickLinkPill
          href="#"
          icon={
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
              <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
              <path d="m2 15 6 6" />
              <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
            </svg>
          }
          label="Volunteer"
          subtitle="Help grow our community"
        />
        <QuickLinkPill
          href="#"
          icon={
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" />
              <circle cx="16" cy="7" r="5" />
            </svg>
          }
          label="Become a Speaker"
          subtitle="Share your expertise"
        />
      </div>
    </ContentSection>
  ),
  "button-css": (
    <ContentSection
      title="CSS Utility Classes"
      description="CSS classes that are not component-based, defined in globals.css."
      componentPath="globals.css"
    >
      <div className="space-y-8">
        <div className="flex flex-wrap gap-4 items-center">
          <button className="btn-primary">btn-primary</button>
          <button className="btn-primary-arrow">
            <span className="text-white">btn-primary-arrow</span>
            <span className="w-8 h-8 rounded-full bg-yellow-80 flex items-center justify-center">
              <ArrowIcon className="w-4 h-4 text-gray-140" />
            </span>
          </button>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">scrollbar-visible</h4>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="text-sm text-gray-110 mb-3">With the class &mdash; the bar is there before you touch it.</p>
              <div className="scrollbar-visible h-32 overflow-y-auto rounded-xl border border-gray-30 bg-white p-4 text-base text-gray-120">
                A box whose content is cut off mid-sentence has to say so. macOS hides overlay
                scrollbars until a scroll begins, which is fine on a page — the content obviously
                continues — and wrong here, because nothing on screen tells the reader there is
                more and they have to guess and try. This utility forces a real, space-taking bar.
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-110 mb-3">Without it &mdash; the same box, no affordance until you scroll.</p>
              <div className="h-32 overflow-y-auto rounded-xl border border-gray-30 bg-white p-4 text-base text-gray-120">
                A box whose content is cut off mid-sentence has to say so. macOS hides overlay
                scrollbars until a scroll begins, which is fine on a page — the content obviously
                continues — and wrong here, because nothing on screen tells the reader there is
                more and they have to guess and try. This utility forces a real, space-taking bar.
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-100 mt-4 max-w-[80ch]">
            Two syntaxes, and the split matters. Giving{" "}
            <code>::-webkit-scrollbar</code> a width is what opts an element out of overlay
            scrollbars in Safari and Chrome. The standard <code>scrollbar-width</code> does not —
            it defers to the OS setting, and in Blink it <em>wins</em> over the pseudo-element, so
            declaring it unconditionally is what keeps the bar hidden. It sits behind{" "}
            <code>@supports not selector(::-webkit-scrollbar)</code> so it reaches Firefox and
            nothing else. Used on the team card bios, where a scrolling box is only 300px tall.
          </p>
        </div>
      </div>
    </ContentSection>
  ),

  // Data & Reporting
  "card-principles": (
    <ContentSection
      title="Principle List"
      description="A set of named ideas, each with a short definition, rendered as a description list — the term is the thing being defined and the sentence defines it. Deliberately has no icons: these are concepts rather than features, and a decorative icon per term reads as filler next to words doing real work. Each term takes a teal rule above it so the set reads at a glance without boxing each one in a card. tone=&quot;dark&quot; is for purple grounds; size=&quot;sm&quot; is one column with h5-style terms (Nunito semibold) and no teal rules, as inside the form agreement panel."
      componentPath="components/ui/PrincipleList.tsx"
    >
      <PrincipleList
        principles={[
          { term: "People", description: "Every design decision starts with genuine care for the humans affected by it — not just their needs, but their dignity." },
          { term: "Culture", description: "Honoring the values, language, and ways of knowing that make Hawaiʻi's communities distinct, rather than importing frameworks wholesale." },
          { term: "Community", description: "Designing in relationship, not isolation — building pilina with the people and communities our work touches." },
          { term: "Place", description: "Recognizing that context matters. What works elsewhere doesn't always translate here." },
        ]}
      />
      <div className="bg-purple-140 rounded-2xl p-8 mt-10 max-w-md">
        <PrincipleList
          tone="dark"
          size="sm"
          principles={[
            { term: "People", description: "Leading with genuine care for the people affected by our decisions." },
            { term: "Place", description: "Recognizing how the land, history, and local context shape what good design looks like." },
          ]}
        />
      </div>
    </ContentSection>
  ),

  "data-statcomparison": (
    <ContentSection
      title="Stat Comparison"
      description="Two headline figures set against each other at equal weight with a separator between them, each carrying its own provenance note — the shape the State of UX report uses for nearly every finding. Both sit on the orange ramp the report uses for data; the comparison takes the darker step so the pair still has a reading order. Figures animate up on scroll and use tabular numerals."
      componentPath="components/report/StatComparison.tsx"
    >
      <StatComparison
        prefix="$"
        primary={{
          value: 110203,
          label: "Average in Hawaiʻi",
          source: "Based on 3 salaries taken from job postings on Indeed within a 36-month period (updated November 19, 2025).",
        }}
        comparison={{
          value: 121196,
          label: "National Average",
          source: "Based on 968 salaries taken from job postings on Indeed within a 36-month period (updated December 8, 2025).",
        }}
      />
    </ContentSection>
  ),

  "data-distributionbars": (
    <ContentSection
      title="Distribution Bars"
      description="An ordered percentage distribution. Renders as a 100% stacked bar on desktop, matching how the State of UX report encodes ordered bands, and reflows to labelled rows below md where six segments cannot share a line. Colour runs a sequential orange ramp aliased from the orange-* tokens. The data is exposed once to assistive tech as a table, so the reflow costs nothing in meaning."
      componentPath="components/report/DistributionBars.tsx"
    >
      <DistributionBars
        caption="Salary range of survey respondents working in UX, by percentage of respondents"
        bands={[
          { label: "Under $25,000", value: 10 },
          { label: "$25,000–$49,999", value: 10 },
          { label: "$50,000–$74,999", value: 15 },
          { label: "$75,000–$99,999", value: 15 },
          { label: "$100,000–$124,999", value: 10 },
          { label: "$125,000+", value: 40 },
        ]}
      />
    </ContentSection>
  ),

  // Cards
  "card-spotillustration": (
    <ContentSection
      title="Spot Illustration Card"
      description="One card in three arrangements. Stacked leads with a 96px illustration over centred prose and an optional footer link. Anchored leads with a 56px icon on the card's left edge, above the title, everything left-aligned beneath it and the footer link pinned to the bottom so a row of links ends level. Detail also uses the 56px icon but moves it into a header row beside the title, so a reader scanning a grid meets the name before the art, and passes the body as data — a lead, a hero stat, bullets, or a ranking — rather than as markup, which is what keeps size and colour decisions inside the component. Each ground pairs with one layout in practice: dark is anchored, white is stacked and detail, translucent is detail. The beige variant has no call site left — the committee cards it was built for moved to white when the section grounds became beige-30, since a card has to be lighter than the plane it sits on. It stays for a card nested on a white surface."
      componentPath="components/ui/cards/SpotIllustrationCard.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Anchored, dark — home features</h4>
          <div className="bg-purple-140 rounded-xl p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <SpotIllustrationCard
                layout="anchored"
                variant="dark"
                imageSrc="/images/icons/icon-membership.svg"
                imageAlt="Membership illustration"
                title="Free Membership"
                description="The 56px illustration leads the card from its left edge, above the title, with everything left-aligned beneath it."
                footer={<ArrowLinkButton href="#">Join free</ArrowLinkButton>}
              />
              <SpotIllustrationCard
                layout="anchored"
                variant="dark"
                imageSrc="/images/icons/icon-events.svg"
                imageAlt="Events illustration"
                title="Events"
                description="Cards are h-full and the body grows, so however unevenly the copy fills a row the footer links still end on one line."
                footer={<ArrowLinkButton href="#">View events</ArrowLinkButton>}
              />
              <SpotIllustrationCard
                layout="anchored"
                variant="dark"
                imageSrc="/images/icons/icon-resources.svg"
                imageAlt="Resources illustration"
                title="Resources"
                description="The dark title takes a phone step of its own — 20px below md, 24 above — so it stays a level under the section heading it sits beneath."
                footer={<ArrowLinkButton href="#">Browse resources</ArrowLinkButton>}
              />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Stacked, white — values cards</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <SpotIllustrationCard
              variant="white"
              imageSrc="/images/icons/icon-education-findings.svg"
              imageAlt="Education findings illustration"
              title="White"
              description="A 96px icon centred over centred prose. For beige grounds. Body copy is gray-110, which clears AAA on white."
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Detail, beige — lead + bullets (no call site; see note below)</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <SpotIllustrationCard
              layout="detail"
              variant="beige"
              imageSrc="/images/icons/icon-community-engagement.svg"
              imageAlt="Community engagement illustration"
              title="Community Engagement"
              lead="Keeps the community welcoming and active."
              bullets={[
                "Organize social events and networking opportunities",
                "Run member spotlights",
                "Welcome new members and keep participation active",
              ]}
            />
            <SpotIllustrationCard
              layout="detail"
              variant="beige"
              imageSrc="/images/icons/icon-conference.svg"
              imageAlt="Conference illustration"
              title="Conference"
              description="A committee whose description carries no bullets falls back to prose in the body, rather than pushing a long sentence into the header row beside the icon. Body copy is gray-120 here — a step darker than on white, because beige-30 is a warm ground and gray-110 lands on it under AAA."
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Detail, translucent — hero stat and ranking (report findings)</h4>
          <div className="bg-purple-140 rounded-xl p-6">
            <div className="grid md:grid-cols-3 gap-5">
              <SpotIllustrationCard
                layout="detail"
                variant="translucent"
                imageSrc="/images/icons/icon-education-findings.svg"
                imageAlt="Education findings illustration"
                title="Education Findings"
                stat={{ value: "75%", caption: "of individual contributors hold a bachelor\u2019s degree or higher" }}
                bullets={[
                  <><strong>42%</strong> of managers have a master&apos;s degree or higher</>,
                  <><strong>40%</strong> of VPs, Directors, and C-level founders top out at a bachelor&apos;s</>,
                ]}
              />
              <SpotIllustrationCard
                layout="detail"
                variant="translucent"
                imageSrc="/images/icons/icon-career-findings.svg"
                imageAlt="Career findings illustration"
                title="Career Findings"
                stat={{ value: "$110,203", caption: <>average local salary, versus <strong>$121,196</strong> nationally</> }}
                bullets={[
                  <><strong>33%</strong> live on the islands but work for companies outside Hawai&apos;i</>,
                ]}
              />
              <SpotIllustrationCard
                layout="detail"
                variant="translucent"
                imageSrc="/images/icons/icon-challenges.svg"
                imageAlt="Top challenges illustration"
                title="Top Challenges"
                ranked={[
                  "Many business leaders do not know what UX is",
                  "UX is not prioritized or funded",
                  "The UX job market in Hawai\u2019i is limited",
                ]}
              />
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-100">
          A card with a <code>stat</code> draws a hairline rule beneath it before the bullets, so the
          number reads as the card&apos;s headline rather than as its first list item. Pass emphasis
          as a plain <code>&lt;strong&gt;</code> — the card colours it per ground, so a page marking
          up an inline figure never reaches for a colour class of its own. <code>bullets</code> and
          <code> ranked</code> are alternatives; a card takes one or the other. Anchored and detail
          cards are <code>h-full</code> so a row ends level — anchored needs it for the footer links to
          line up at all. Stacked cards are not, since the grid it sits in never asked for equal
          heights.
        </p>
      </div>
    </ContentSection>
  ),
  "card-logogrid": (
    <ContentSection
      title="Logo Grid"
      description="Partner/sponsor logos in a bordered tile grid. Muted by default, full colour on hover. Cells are transparent, so the grid sits on the page ground rather than introducing a panel. Sizes by optical volume, not height."
      componentPath="components/ui/LogoGrid.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Default (md)</h4>
          <LogoGrid logos={demoLogos} />
          <p className="text-xs text-gray-100 mt-3">Hover a tile to bring its logo up in full colour.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Full colour (<code>tone=&quot;colour&quot;</code>)</h4>
          <LogoGrid logos={demoLogos} tone="colour" />
          <p className="text-xs text-gray-100 mt-3">
            Marks as drawn, so hover is inert — there is nothing held back to reveal. Use with care
            on a wall mixing monochrome wordmarks with polychrome badges: a saturated mark advances
            and a black wordmark recedes however carefully the two were matched for size, which is
            the variable muting exists to remove. Note the optical weights are measured on
            luminance, so they describe the muted rendering; a saturated mark reads heavier here
            than its measured ink implies.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Small, on a beige ground</h4>
          <div className="bg-beige-30 p-6 rounded-xl">
            <LogoGrid logos={demoLogos} size="sm" />
          </div>
        </div>
        <p className="text-xs text-gray-100">
          Base logo heights: <code>sm</code> 28px, <code>md</code> 36px, <code>lg</code> 44px — each
          logo&apos;s <code>weight</code> scales that so marks even out by ink volume rather than by
          height (see <code>lib/logoWeights.ts</code>). Grid is 2 columns, 3 from{" "}
          <code>sm</code>, 5 from <code>lg</code>. Logos without an image fall back to their name as
          text.
        </p>
        <p className="text-xs text-gray-100">
          Rows are <strong>balanced by weight</strong>, not rendered in source order: the heaviest
          mark goes to whichever row is lightest, then big and small alternate within each row.
          Per-cell sizing alone can still look wrong if the source order happens to group every
          compact badge into one row — that was the partner wall, even at 34 / 55 / 37px row means,
          and balancing brings it to within 3px. Pass <code>preserveOrder</code> when the sequence
          carries meaning (sponsor tiers, a headline partner first); it otherwise overrides the
          CMS &ldquo;Display Order&rdquo; field.
        </p>
        <p className="text-xs text-gray-100">
          Resting tint is <code>grayscale brightness-[1.18] contrast-[.55]</code> — a contrast
          reduction that lifts rather than darkens. Its fixed point sits at luminance 0.64, above
          almost everything in a logo, so filled marks (app icons, colour badges, seals) fade into
          the page instead of collapsing into a dark brick. Reach for this pairing rather than
          <code>opacity</code>, which fades a mark uniformly and leaves thin strokes too weak to read.
        </p>
      </div>
    </ContentSection>
  ),

  "card-carousel": (
    <ContentSection
      title="Carousel Testimonial Card"
      description="Centered large quote with photo and author. Used in testimonial carousels."
      componentPath="Inline pattern (not a separate component)"
    >
      <div className="bg-beige-30 p-8 rounded-2xl">
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg max-w-2xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl text-gray-120 mb-6">
            &ldquo;This is a testimonial carousel card style with larger centered quote text and author attribution below.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gray-30" />
            <div className="text-center">
              <p className="font-semibold text-purple-140">Author Name</p>
              <p className="text-gray-100 text-sm">Role at Company</p>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "card-link": (
    <ContentSection
      title="Link Card"
      description="White card with title, optional purple description, optional leading media slot, and an external link icon. It was beige-10 on a white section until the grounds became beige-30 — at which point its beige-30 hover WAS the ground and the card dissolved into the page under the cursor. Now it is white at rest and beige-10 on hover, a step darker without reaching the plane. The title deliberately holds its colour — it used to turn teal-100, which measured 2.63:1 against the hover background and failed AA. Used for every card on /resources, including the tech-organisation list."
      componentPath="components/ui/LinkCard.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">With Description</h4>
          <div className="max-w-sm">
            <LinkCard
              href="#"
              title="Resource Title"
              description="Description or label"
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Title Only</h4>
          <div className="max-w-sm">
            <LinkCard
              href="#"
              title="External Resource Link"
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Grid Layout (2 columns)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            <LinkCard
              href="#"
              title="With a leading logo"
              description="media slot — used by the tech-organisation list"
              media={<span className="w-8 h-8 rounded bg-teal-60 flex-shrink-0" />}
            />
            <LinkCard href="#" title="Visual Design" description="shiftnudge.com" />
            <LinkCard href="#" title="Interaction Design" description="interaction-design.org" />
            <LinkCard href="#" title="UX Design" description="nngroup.com" />
            <LinkCard href="#" title="Articles" description="uxdesign.cc" />
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "card-infobox": (
    <ContentSection
      title="Info Box"
      description="Teal-50 background with teal-30 border. Used for notes, callouts, and featured content."
      componentPath="components/ui/InfoBox.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Simple Note</h4>
          <InfoBox>
            <p className="text-base text-gray-120 font-medium">Note: This is an informational callout for important notes or disclaimers.</p>
          </InfoBox>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">With Eyebrow Label</h4>
          <InfoBox eyebrow="Featured in Hawai'i Bulletin">
            <p className="text-base text-gray-120 font-medium">Local group explores user experience and interface design</p>
          </InfoBox>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Note with CTA</h4>
          <InfoBox className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-base text-gray-120 font-medium">Do you have more resources to suggest?</p>
            <PrimaryCTA href="#">Email Us</PrimaryCTA>
          </InfoBox>
        </div>
      </div>
    </ContentSection>
  ),
  "card-pressmention": (
    <ContentSection
      title="Press Mention"
      description="Reusable callout for press/media features. Built on InfoBox with standardized eyebrow, title, and CTA layout. Stacked on a phone, the CTA keeps its own width at the left edge rather than stretching across the box."
      componentPath="components/ui/PressMention.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="space-y-4">
            <PressMention
              source="Hawai'i Bulletin"
              title="Local group explores user experience and interface design"
              href="https://www.hawaiibulletin.com/p/local-group-explores-user-experience"
            />
            <PressMention
              source="Hawaii Public Radio"
              title="Bytemarks Cafe — UXHI Conference coverage"
              href="https://www.hawaiipublicradio.org/podcast/bytemarks-cafe"
              ctaLabel="Listen Now"
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Props</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">source</span> — publication name (used in eyebrow)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">title</span> — article headline or description</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">href</span> — link to the article</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">ctaLabel</span> — button text (default: &quot;Read Article&quot;)</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Built on <span className="font-mono text-xs bg-gray-20 px-1 rounded">InfoBox</span></p>
                <p>Eyebrow: <span className="font-mono text-xs bg-gray-20 px-1 rounded">Featured in {"{source}"}</span></p>
                <p>Responsive: stacks on mobile (CTA hugs its label, left-aligned), row on sm+</p>
                <p>CTA: <span className="font-mono text-xs bg-gray-20 px-1 rounded">PrimaryCTA</span> with external link</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "card-bentophoto": (
    <ContentSection
      title="Bento Photo"
      description="One photo in a page's bento grid (/events, /resources, /get-involved). Every grid is two-up on a phone — one photo per row at full width made each photo the whole screen. The page owns placement, aspect and which corners sit on the outside of the grid (rounded-*-[2rem], per breakpoint); the tile owns the frame: rounded-lg, white ground, shadow and a black/5 hairline ring."
      componentPath="components/ui/BentoPhoto.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component — the /events grid</h4>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:grid-rows-2">
            <BentoPhoto src="/images/events/bentogrid-events-1.jpg" alt="UXHI community members posing together" className="aspect-square lg:aspect-auto lg:col-span-2 rounded-tl-[2rem]" />
            <BentoPhoto src="/images/events/bentogrid-events-2.jpg" alt="UXHI meetup audience gathering" className="aspect-square lg:aspect-[3/2] rounded-tr-[2rem]" />
            <BentoPhoto src="/images/events/bentogrid-events-3.jpg" alt="UXHI members at photobooth with sunglasses" className="aspect-square lg:aspect-[3/2] rounded-bl-[2rem]" />
            <BentoPhoto src="/images/events/bentogrid-events-4.jpg" alt="UXHI holiday dinner gathering" className="aspect-square lg:aspect-auto lg:col-span-2 rounded-br-[2rem]" />
          </div>
        </div>
        <div className="p-4 bg-beige-30 rounded-xl space-y-3">
          <p className="text-sm font-semibold text-gray-120">Props</p>
          <div className="text-sm text-gray-110 space-y-1">
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">src</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">alt</span> — the photo</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">className</span> — grid placement, aspect, outer corners</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">sizes</span> — default <span className="font-mono text-xs bg-gray-20 px-1 rounded">(max-width: 1024px) 50vw, 900px</span></p>
            <p>Reveals with <span className="font-mono text-xs bg-gray-20 px-1 rounded">scaleReveal</span>; place inside a staggered <span className="font-mono text-xs bg-gray-20 px-1 rounded">ScrollReveal</span></p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "card-upcomingevent": (
    <ContentSection
      title="Upcoming Event"
      description="Card-style list item for upcoming events. Displays date, title (optionally linked), time, and location with clear visual hierarchy."
      componentPath="app/(site)/events/page.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="max-w-[700px] space-y-4">
            <div className="bg-beige-30 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5">
              <span className="text-teal-90 font-bold text-sm uppercase tracking-wide shrink-0">
                Mar 15, 2026
              </span>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-140">
                  <a href="#" className="underline underline-offset-2 hover:text-teal-90 transition-colors">UX Portfolio Workshop</a>
                </span>
                <span className="text-sm text-gray-100 mt-0.5">6:00 PM HST · Impact Hub Honolulu</span>
              </div>
            </div>
            <div className="bg-beige-30 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5">
              <span className="text-teal-90 font-bold text-sm uppercase tracking-wide shrink-0">
                Apr 5, 2026 (TBC)
              </span>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-140">Design Systems Meetup</span>
                <span className="text-sm text-gray-100 mt-0.5">10:00 AM HST</span>
              </div>
            </div>
            <div className="bg-beige-30 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5">
              <span className="text-teal-90 font-bold text-sm uppercase tracking-wide shrink-0">
                May 20, 2026
              </span>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-140">UXHICon 2026</span>
                <span className="text-sm text-gray-100 mt-0.5">9:00 AM – 5:00 PM · Honolulu Convention Center</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Card: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-beige-30 rounded-2xl px-6 py-5</span></p>
                <p>Date: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-teal-90 font-bold text-sm uppercase</span></p>
                <p>Title: <span className="font-mono text-xs bg-gray-20 px-1 rounded">font-semibold text-gray-140</span></p>
                <p>Meta: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-sm text-gray-100</span></p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Layout</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Stacks vertically on mobile</p>
                <p>Date + content side-by-side on <span className="font-mono text-xs bg-gray-20 px-1 rounded">sm+</span></p>
                <p>Time and location joined with &quot;·&quot; separator</p>
                <p>Title links externally when URL is provided</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "card-member": (
    <ContentSection
      title="Member Card"
      description="Directory member card with photo, badges, tags, and hover overlay. Used on /directory."
      componentPath="components/directory/MemberCard.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Card States</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
            <MemberCard
              member={{
                _id: "1",
                name: "Jane Doe",
                title: "Senior Product Designer",
                photo: { asset: undefined },
                openToWork: true,
                focus: ["product-design", "user-research", "interaction-design"],
                experienceLevel: "5-9-years",
                location: "Honolulu",
                linkedIn: "https://linkedin.com",
                portfolio: "https://example.com",
              }}
            />
            <MemberCard
              member={{
                _id: "2",
                name: "John Smith",
                title: "UX Researcher",
                photo: { asset: undefined },
                openToWork: false,
                focus: ["user-research"],
                experienceLevel: "3-4-years",
                location: "Maui",
              }}
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Key Elements</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl">
              <p className="text-sm font-semibold text-gray-120 mb-2">Open to Work Badge</p>
              <div className="flex items-center gap-1.5 bg-teal-90 text-teal-130 px-3 py-1.5 rounded-full text-xs font-medium w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-130 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-130"></span>
                </span>
                Open to Work
              </div>
              <p className="text-xs text-gray-100 font-mono mt-2">bg-teal-90, rounded-full, animate-ping</p>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl">
              <p className="text-sm font-semibold text-gray-120 mb-2">Focus Tags</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="bg-teal-10 text-teal-120 px-2 py-0.5 rounded-full text-xs">Product Design</span>
                <span className="bg-teal-10 text-teal-120 px-2 py-0.5 rounded-full text-xs">User Research</span>
                <span className="bg-gray-20 text-gray-100 px-2 py-0.5 rounded-full text-xs">+2</span>
              </div>
              <p className="text-xs text-gray-100 font-mono mt-2">bg-teal-10, text-teal-120, rounded-full</p>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "card-team": (
    <ContentSection
      title="Team Card"
      description="Interactive photo card with expand/collapse states. Used on /about#team for the lattice-style team grid. Collapsed shows 4:5 photo with gradient overlay; expanded shows circular photo, bio, and social links."
      componentPath="components/sections/team/TeamCard.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Collapsed State</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            <TeamCard
              member={{ _id: "demo-1", name: "Jane Doe", role: "Co-Founder", photo: { asset: undefined } }}
              isExpanded={false}
              onToggle={() => {}}
            />
            <TeamCard
              member={{ _id: "demo-2", name: "John Smith", role: "Board Member", photo: { asset: undefined }, company: "Acme Inc." }}
              isExpanded={false}
              onToggle={() => {}}
            />
          </div>
          <p className="text-xs text-gray-100 font-mono mt-3">aspect-[4/5], gradient overlay, font-display name, initials fallback</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Expanded State</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            <TeamCard
              member={{ _id: "demo-3", name: "Jane Doe", role: "Co-Founder", bio: "A people-centered designer on a mission to craft solutions for well-being.", company: "UXHI", photo: { asset: undefined }, socialLinks: { linkedin: "#" } }}
              isExpanded={true}
              onToggle={() => {}}
            />
          </div>
          <p className="text-xs text-gray-100 font-mono mt-3">col-span-2, white bg, 56px circle photo, scrollable bio (max-h-[200px]), social links</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Key Details</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl">
              <p className="text-sm font-semibold text-gray-120 mb-2">Accordion Behavior</p>
              <p className="text-sm text-gray-100">Only one card expanded at a time. Clicking another closes the first. Managed by parent TeamSection via expandedId state.</p>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl">
              <p className="text-sm font-semibold text-gray-120 mb-2">Animation</p>
              <p className="text-sm text-gray-100">Framer Motion layout animation (~300ms). AnimatePresence mode=&quot;wait&quot; for content swap with 150ms opacity fade.</p>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  // Form Elements
  "form-input": (
    <ContentSection
      title="Text Input"
      description="Glassmorphic text input for purple form backgrounds. Shared across all forms."
      componentPath="components/ui/form-elements/FormInput.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-4 max-w-md">
            <div>
              <FormLabel htmlFor="demo-text">Default</FormLabel>
              <FormInput type="text" id="demo-text" placeholder="Placeholder text" />
            </div>
            <div>
              <FormLabel htmlFor="demo-text-filled">With Value</FormLabel>
              <FormInput type="text" id="demo-text-filled" defaultValue="John Doe" />
            </div>
            <div>
              <FormLabel htmlFor="demo-email">Email Type</FormLabel>
              <FormInput type="email" id="demo-email" placeholder="you@example.com" />
            </div>
            <div>
              <FormLabel htmlFor="demo-url">URL Type</FormLabel>
              <FormInput type="url" id="demo-url" placeholder="https://" />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Background: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white/10</span></p>
                <p>Border: <span className="font-mono text-xs bg-gray-20 px-1 rounded">border-white/20</span></p>
                <p>Radius: <span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-xl</span></p>
                <p>Placeholder: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-purple-30</span></p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">States</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Focus: <span className="font-mono text-xs bg-gray-20 px-1 rounded">ring-2 ring-teal-90</span></p>
                <p>Text color: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-white</span></p>
                <p>Supports all native input types</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-textarea": (
    <ContentSection
      title="Textarea"
      description="Glassmorphic textarea with vertical resize. Matches FormInput styling."
      componentPath="components/ui/form-elements/FormTextarea.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-4 max-w-md">
            <div>
              <FormLabel htmlFor="demo-textarea">Default</FormLabel>
              <FormTextarea id="demo-textarea" rows={3} placeholder="Type your message..." />
            </div>
            <div>
              <FormLabel htmlFor="demo-textarea-filled">With Value</FormLabel>
              <FormTextarea id="demo-textarea-filled" rows={3} defaultValue="This textarea is resizable vertically. It uses the same glassmorphic styling as FormInput." />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="p-4 bg-beige-30 rounded-xl space-y-3 max-w-md">
            <p className="text-sm font-semibold text-gray-120">Behavior</p>
            <div className="text-sm text-gray-110 space-y-1">
              <p>Inherits all FormInput styles</p>
              <p>Resize: <span className="font-mono text-xs bg-gray-20 px-1 rounded">resize-y</span></p>
              <p>Default rows configurable via props</p>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-radio": (
    <ContentSection
      title="Radio Button"
      description="Custom-styled radio with teal fill and inner white dot. Uses sr-only native input for FormData compatibility and keyboard navigation."
      componentPath="components/ui/form-elements/FormRadio.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-4 max-w-md">
            <FormLabel as="legend">Select an option</FormLabel>
            <div className="space-y-2">
              <FormRadio name="demo-radio" value="option1" label="Option one" defaultChecked />
              <FormRadio name="demo-radio" value="option2" label="Option two" />
              <FormRadio name="demo-radio" value="option3" label="Option three" />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Unchecked: <span className="font-mono text-xs bg-gray-20 px-1 rounded">border-white/30 bg-white/5</span> (emphasis: <span className="font-mono text-xs bg-gray-20 px-1 rounded">border-white</span>)</p>
                <p>Label: purple-30, white on hover (emphasis: always white)</p>
                <p>Checked: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-teal-90 border-teal-90</span></p>
                <p>Inner dot: white, scales in on check</p>
                <p>Label: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-purple-30</span>, white on hover</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Behavior</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Native radio mutual exclusion</p>
                <p>Keyboard navigable (arrow keys)</p>
                <p>Focus ring via <span className="font-mono text-xs bg-gray-20 px-1 rounded">:focus-visible</span></p>
                <p>FormData-compatible (sr-only native input)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-checkbox": (
    <ContentSection
      title="Checkbox"
      description="Custom-styled checkbox with teal fill and SVG checkmark. Matches the directory's custom checkbox rendering. The box aligns to the label's first line, so long labels wrap cleanly; required is passed to the native input. emphasis gives a white box outline and white label, for a lone commitment checkbox (FormAgreement)."
      componentPath="components/ui/form-elements/FormCheckbox.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-4 max-w-md">
            <FormLabel as="legend">Select multiple</FormLabel>
            <div className="space-y-2">
              <FormCheckbox name="demo-cb" value="a" label="Mentorship" defaultChecked />
              <FormCheckbox name="demo-cb" value="b" label="Speaking" />
              <FormCheckbox name="demo-cb" value="c" label="Volunteering" defaultChecked />
              <FormCheckbox name="demo-cb" value="d" label="Content creation" />
            </div>
            <FormCheckbox name="demo-cb-emphasis" label="I agree (emphasis) *" emphasis />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Unchecked: <span className="font-mono text-xs bg-gray-20 px-1 rounded">border-white/30 bg-white/5</span> (emphasis: <span className="font-mono text-xs bg-gray-20 px-1 rounded">border-white</span>)</p>
                <p>Label: purple-30, white on hover (emphasis: always white)</p>
                <p>Checked: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-teal-90 border-teal-90</span></p>
                <p>Checkmark: white SVG stroke</p>
                <p>4px rounded corners</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Behavior</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Click and keyboard toggle</p>
                <p>Hidden native checkbox (sr-only); <span className="font-mono text-xs bg-gray-20 px-1 rounded">required</span> supported</p>
                <p>State managed via React useState</p>
                <p>FormData-compatible</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-select": (
    <ContentSection
      title="Select Dropdown"
      description="Custom dropdown with purple glassmorphic styling. Uses hidden input for FormData compatibility."
      componentPath="components/ui/form-elements/FormSelect.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-4 max-w-md">
            <div>
              <FormLabel>Experience Level</FormLabel>
              <FormSelect
                name="demo-select"
                placeholder="Select..."
                options={[
                  { title: "Student", value: "student" },
                  { title: "Junior (0-2 years)", value: "junior" },
                  { title: "Mid-level (3-5 years)", value: "mid" },
                  { title: "Senior (6-10 years)", value: "senior" },
                  { title: "Lead / Principal (10+ years)", value: "lead" },
                ]}
              />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Trigger: matches FormInput style</p>
                <p>Panel: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-purple-120 border-white/20</span></p>
                <p>Selected: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-teal-90/20 text-teal-60</span></p>
                <p>Chevron rotates on open</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Behavior</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Click-outside to close</p>
                <p>Hidden input for FormData</p>
                <p>Scrollable when many options</p>
                <p>Single-select only</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-helptext": (
    <ContentSection
      title="Help Text"
      description="Quiet note under a field: format hints, privacy notes, &quot;one of these two&quot;. FormFileUpload renders its helpText with it."
      componentPath="components/ui/form-elements/FormHelpText.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 max-w-md">
            <FormLabel htmlFor="demo-helptext-email">Email *</FormLabel>
            <FormInput type="email" id="demo-helptext-email" name="demo-helptext-email" />
            <FormHelpText>Private. Never shown in the directory.</FormHelpText>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="p-4 bg-beige-30 rounded-xl space-y-3 max-w-md">
            <p className="text-sm font-semibold text-gray-120">Styling</p>
            <div className="text-sm text-gray-110 space-y-1">
              <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">text-base text-purple-30 mt-1.5</span></p>
              <p>Sits below the input and above any FieldError</p>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-agreement": (
    <ContentSection
      title="Agreement"
      description="A required commitment at the end of a form, before submit. The heading toggles the background (values, principles) open and closed; the statement being agreed to and its checkbox never fold, so no one agrees to text they can't see. Required natively and on the server. Used by both join and directory forms, with copy from components/forms/commitments.tsx."
      componentPath="components/ui/form-elements/FormAgreement.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 max-w-xl">
            <FormAgreement
              title="Represent Aloha-Centered Design"
              commitmentTitle="Directory commitment"
              commitment="By requesting inclusion in the UXHI Directory, I commit to representing UXHI's values."
              label="I agree to represent UXHI's values."
              name="demo-agreement"
            >
              <p>The background folds away here: context, values, principles.</p>
            </FormAgreement>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Panel: <span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-2xl border-white/20 bg-white/5</span></p>
                <p>Heading: h4 style (<span className="font-mono text-xs bg-gray-20 px-1 rounded">text-xl font-semibold</span>), white; hint in purple-30</p>
                <p>Plus (teal-90) / minus (white), as in the FAQ</p>
                <p>Statement + checkbox below a <span className="font-mono text-xs bg-gray-20 px-1 rounded">border-white/20</span> rule; checkbox uses <span className="font-mono text-xs bg-gray-20 px-1 rounded">emphasis</span> (white box and label)</p>
                <p>Principles inside use PrincipleList size=&quot;sm&quot;: no teal rules</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Behavior</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Collapsed by default; aria-expanded on the toggle</p>
                <p>Height + fade animation (Framer Motion)</p>
                <p>Checkbox is required; server re-checks and shows FieldError</p>
                <p>Agreement time saved to Sanity as commitmentAgreedAt</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-file": (
    <ContentSection
      title="File Upload"
      description="Styled file upload button with optional circular image preview. Hides the native file input. With maxBytes, an image over the limit is scaled down in the browser to fit, and a note under the field gives the before and after sizes; anything that still won't fit is cleared with a field error naming its size and the limit."
      componentPath="components/ui/form-elements/FormFileUpload.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-6 max-w-md">
            <div>
              <FormLabel>With Preview</FormLabel>
              <FormFileUpload
                name="demo-file-preview"
                showPreview
                maxBytes={4_000_000}
                helpText="JPG, PNG, or WebP, up to 4MB. Larger photos are resized for you."
              />
            </div>
            <div>
              <FormLabel>Without Preview</FormLabel>
              <FormFileUpload
                name="demo-file-basic"
                helpText="Upload any supported file."
              />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Button: pill shape, <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white/10 border-white/20</span></p>
                <p>Preview: 80px circle with border</p>
                <p>Help text: <span className="font-mono text-xs bg-gray-20 px-1 rounded">FormHelpText</span> (<span className="font-mono text-xs bg-gray-20 px-1 rounded">text-base text-purple-30</span>)</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Behavior</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Native file input hidden, triggered via ref</p>
                <p>Preview via <span className="font-mono text-xs bg-gray-20 px-1 rounded">URL.createObjectURL</span></p>
                <p>Shows selected filename</p>
                <p>Configurable accept types</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">maxBytes</span>: oversized images re-encoded as JPEG (≤2000px) before submit</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-submit": (
    <ContentSection
      title="Submit Button"
      description="Pill-shaped submit button with icon circle. Two icon variants: send (paper plane) and arrow."
      componentPath="components/ui/form-elements/FormSubmitButton.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-purple-30 uppercase tracking-wide">Send Icon (InquiryForm)</p>
              <FormSubmitButton label="Send message" pendingLabel="Sending..." isPending={false} icon="send" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-purple-30 uppercase tracking-wide">Arrow Icon (Membership / Directory)</p>
              <FormSubmitButton label="Submit application" pendingLabel="Submitting..." isPending={false} icon="arrow" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-purple-30 uppercase tracking-wide">Pending State</p>
              <FormSubmitButton label="Send message" pendingLabel="Sending..." isPending={true} icon="send" />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Shape: <span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-full</span></p>
                <p>Background: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white/10 border-white/30</span></p>
                <p>Icon circle: <span className="font-mono text-xs bg-gray-20 px-1 rounded">w-9 h-9 bg-white/20</span></p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Variants</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">icon=&quot;send&quot;</span> — paper plane (InquiryForm)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">icon=&quot;arrow&quot;</span> — right arrow (default)</p>
                <p>Disabled state: 50% opacity, not-allowed cursor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  // Forms
  "form-inquiry": (
    <ContentSection
      title="Inquiry Form"
      description="Contact form on /about#contact. Saves to Sanity submission + Slack notification. Takes the section intro as an optional intro prop and drops it once a message is sent, so the success card takes the section over. Designed for purple (bg-purple-140) backgrounds."
      componentPath={["components/forms/InquiryForm.tsx", "lib/actions/inquiry.ts"]}
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8">
            <InquiryForm />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Fields</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>First Name, Last Name (required)</p>
                <p>Email (required)</p>
                <p>Role, Company Name (optional)</p>
                <p>Interest type — radio (required). Pre-selectable via <span className="font-mono text-xs bg-gray-20 px-1 rounded">?interest=</span>, e.g. /directory&apos;s &quot;Need to change your listing?&quot; link</p>
                <p>Message — textarea (required)</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Labels: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-purple-30</span></p>
                <p>Inputs: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white/10 border-white/20</span></p>
                <p>Errors: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-yellow-80</span></p>
                <p>Button: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white/10 border-white/30</span></p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Integrations</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Saves to Sanity <span className="font-mono text-xs bg-gray-20 px-1 rounded">submission</span> schema</p>
                <p>Slack notification via webhook</p>
                <p>Honeypot spam protection</p>
                <p>Rate limiting (1/hr per email)</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Pattern</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>React 19 <span className="font-mono text-xs bg-gray-20 px-1 rounded">useActionState</span></p>
                <p>Zod validation (client + server)</p>
                <p>Server Action in <span className="font-mono text-xs bg-gray-20 px-1 rounded">lib/actions/inquiry.ts</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-membership": (
    <ContentSection
      title="Membership Form"
      description="Join form on /join, step 1 of 2. Saves to Sanity membershipApplication + Slack the moment it submits. Ends with the required member commitment (FormAgreement). Then, in the same spot, offers an optional step 2: the directory form, pre-filled, with Skip for now. Designed for purple (bg-purple-140) backgrounds."
      componentPath={["components/forms/MembershipForm.tsx", "lib/actions/membership.ts"]}
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8">
            <MembershipForm />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Fields</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>First Name, Last Name (required)</p>
                <p>Email (required)</p>
                <p>LinkedIn URL (required)</p>
                <p>Experience in UX — radio, 7 options on the directory&apos;s years scale (required)</p>
                <p>What brings you to UXHI — checkboxes, 7 options (optional)</p>
                <p>How did you hear about us — radio (optional)</p>
              </div>
              <p className="text-xs text-gray-100 pt-1">
                Experience uses <span className="font-mono text-xs bg-gray-20 px-1 rounded">EXPERIENCE_LEVEL_OPTIONS</span> so the answer carries into the directory
                profile instead of being asked twice. Saved to the application as its label.
              </p>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Step 2 flow</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Submit → &quot;Application received!&quot; card, a &quot;Next: join our member directory&quot; intro, and <span className="font-mono text-xs bg-gray-20 px-1 rounded">DirectorySubmitForm</span> with <span className="font-mono text-xs bg-gray-20 px-1 rounded">prefill</span></p>
                <p>Profile submitted → one &quot;You&apos;re all set!&quot; card</p>
                <p>Skip for now → the received card, with a pre-filled link to /add-profile</p>
                <p>Step 2 state is client-only: a refresh drops it, never the application</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Integrations</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Saves to Sanity <span className="font-mono text-xs bg-gray-20 px-1 rounded">membershipApplication</span> schema</p>
                <p>Success state returns <span className="font-mono text-xs bg-gray-20 px-1 rounded">prefill</span> (name, email, LinkedIn, experience) for step 2</p>
                <p>Slack notification via webhook</p>
                <p>Honeypot spam protection</p>
                <p>Rate limiting (1/hr per email)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "form-directory": (
    <ContentSection
      title="Directory Submission Form"
      description="Directory profile form. The directory is members-only: on /add-profile it is the full form for members adding a profile later (from member emails, the skip link, or /directory); on /join it is step 2, with what joining collected passed in as prefill. Ends with the required directory commitment (FormAgreement). Creates draft directoryMember in Sanity + Slack notification. Designed for purple (bg-purple-140) backgrounds."
      componentPath={["components/forms/DirectorySubmitForm.tsx", "lib/actions/directory-submit.ts"]}
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8">
            <DirectorySubmitForm />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">As step 2 of the join form (prefill + onSkip)</h4>
          <div className="bg-purple-140 rounded-2xl p-8">
            <DirectorySubmitForm
              prefill={{
                firstName: "Kai",
                lastName: "Lee",
                email: "kai@example.com",
                linkedIn: "https://linkedin.com/in/kai",
                experienceLevel: "3-4-years",
              }}
              onSkip={() => {}}
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Fields</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>First Name, Last Name (required)</p>
                <p>Email — private, never published (required)</p>
                <p>Job Title (optional)</p>
                <p>Photo — file upload with preview (required)</p>
                <p>Open to Work — checkbox (optional)</p>
                <p>Focus — multi-select, 18 options (optional)</p>
                <p>Experience Level — dropdown, 7 options (optional)</p>
                <p>Industries — multi-select, 26 options (optional)</p>
                <p>Location, Education/Bootcamp (optional)</p>
                <p>LinkedIn URL, Website or Portfolio (optional)</p>
              </div>
              <p className="text-xs text-gray-100 pt-1">
                With <span className="font-mono text-xs bg-gray-20 px-1 rounded">prefill</span>: name, email, LinkedIn and experience become hidden inputs behind a
                one-line summary, leaving Website or Portfolio as the only link field.
              </p>
              <p className="text-xs text-gray-100 pt-1">
                URL pre-fill (member outreach links): <span className="font-mono text-xs bg-gray-20 px-1 rounded">firstName</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">lastName</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">email</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">linkedIn</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">experienceLevel</span>.
              </p>
              <p className="text-xs text-gray-100 pt-1">
                Focus, Industry, Island and Experience options mirror the Notion member
                directory, which is the source of truth for this taxonomy. Change them in{" "}
                <span className="font-mono text-xs bg-gray-20 px-1 rounded">components/directory/constants.ts</span>{" "}
                and the Sanity schema together.
              </p>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Props (all optional)</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">prefill</span> — MembershipPrefill, from the join form&apos;s success state</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">onSkip</span> — adds a &quot;Skip for now&quot; text button beside Submit</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">onSuccess</span> — the parent shows the success card instead</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Integrations</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Uploads photo to Sanity assets</p>
                <p>Creates draft <span className="font-mono text-xs bg-gray-20 px-1 rounded">directoryMember</span> doc</p>
                <p>Admin publishes in Sanity Studio</p>
                <p>Looks up a membership application by email; Slack says found / not found (never blocks — members from before the site have no record)</p>
                <p>Slack notification via webhook</p>
                <p>Honeypot spam protection</p>
                <p>Rate limiting (1/hr per email, keyed <span className="font-mono text-xs bg-gray-20 px-1 rounded">directory:email</span> so it doesn&apos;t collide with the join form)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  // Alerts & Feedback
  "feedback-alert": (
    <ContentSection
      title="Form Alert"
      description="Banner for form-level error or info messages. Used on purple (bg-purple-140) backgrounds. On mount it scrolls itself to the centre of the view, or, given scrollToId, brings that element to the top instead — the join form passes join-form, so a failed submit lands where the section's own anchor does."
      componentPath="components/ui/FormFeedback.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Variants</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-4">
            <div>
              <span className="text-xs text-purple-30 mb-2 block">error (default)</span>
              <FormAlert message="We couldn't save your application just now. Your answers are still here, so please try again in a few minutes." />
            </div>
            <div>
              <span className="text-xs text-purple-30 mb-2 block">error — the request never came back (useFormSubmit)</span>
              <FormAlert message="We couldn’t reach UXHI just now. Check your connection and try again — your answers are still here." />
            </div>
            <div>
              <span className="text-xs text-purple-30 mb-2 block">info</span>
              <FormAlert message="Your session has been restored." variant="info" />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Props</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">message</span> — string (required)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">variant</span> — &quot;error&quot; | &quot;info&quot; (default: &quot;error&quot;)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">scrollToId</span> — string (optional), id of an element to scroll to the top of the view instead of centring the alert</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">className</span> — optional overrides</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Error: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-warning-subtle border-white/20 text-white</span></p>
                <p>Info: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white/10 border-white/20 text-white</span></p>
                <p>Adds <span className="font-mono text-xs bg-gray-20 px-1 rounded">role=&quot;alert&quot;</span> for accessibility</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "feedback-fielderror": (
    <ContentSection
      title="Field Error"
      description="Inline field-level validation message. Renders below form inputs on purple (bg-purple-140) backgrounds."
      componentPath="components/ui/FormFeedback.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-purple-30 mb-1.5">Email *</label>
              <input
                type="email"
                disabled
                placeholder="invalid-email"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-purple-60/60"
              />
              <FieldError errors={{ email: ["Please enter a valid email address."] }} field="email" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-purple-30 mb-1.5">Name *</label>
              <input
                type="text"
                disabled
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-purple-60/60"
              />
              <FieldError errors={{ name: ["Name is required."] }} field="name" />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Props</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">errors</span> — Record&lt;string, string[]&gt; (optional)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">field</span> — string (required)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">className</span> — optional overrides</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Text: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-yellow-80 text-sm mt-1</span></p>
                <p>Adds <span className="font-mono text-xs bg-gray-20 px-1 rounded">role=&quot;alert&quot;</span> and <span className="font-mono text-xs bg-gray-20 px-1 rounded">id=&quot;&#123;field&#125;-error&quot;</span></p>
                <p>Returns null when no errors for the given field</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "feedback-success": (
    <ContentSection
      title="Form Success"
      description="Post-submission success card. Replaces the form after a successful submit. Used on purple (bg-purple-140) backgrounds, as a lifted purple-120 surface with a shadow so it stands off the section. Leads with a spot illustration at SectionIcon's default size (64px phone, 80px md+)."
      componentPath="components/ui/FormFeedback.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Examples</h4>
          <div className="bg-purple-140 rounded-2xl p-8 space-y-6">
            <div>
              <span className="text-xs text-purple-30 mb-2 block">Inquiry form</span>
              <FormSuccess iconSrc="/images/icons/icon-contact-success.svg" title="Message sent!" message="We'll get back to you within a few business days." />
            </div>
            <div>
              <span className="text-xs text-purple-30 mb-2 block">Directory form</span>
              <FormSuccess iconSrc="/images/icons/icon-directory-success.svg" title="Profile submitted!" message="Your profile has been submitted for review. A team member will publish it within a few business days." />
            </div>
            <div>
              <span className="text-xs text-purple-30 mb-2 block">Membership form</span>
              <FormSuccess iconSrc="/images/icons/icon-apply-success.svg" title="Application received!" message="Thanks for applying! We'll review your application and be in touch soon." />
            </div>
            <div>
              <span className="text-xs text-purple-30 mb-2 block">Membership form, after Skip for now — with action</span>
              <FormSuccess
                iconSrc="/images/icons/icon-apply-success.svg"
                title="Application received!"
                message="Thanks for applying! We'll review your application and be in touch soon."
                action={
                  <p className="text-white">
                    Changed your mind? You can{" "}
                    <InlineLink href="/add-profile">add your directory profile</InlineLink> anytime.
                  </p>
                }
              />
            </div>
            <div>
              <span className="text-xs text-purple-30 mb-2 block">Membership form, after step 2</span>
              <FormSuccess iconSrc="/images/icons/icon-directory-success.svg" title="You're all set!" message="Your membership application and directory profile are in. We'll review both and publish your profile within a few business days." />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Props</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">iconSrc</span> — string (required), illustration path, rendered by SectionIcon at its default size (64 → 80px)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">title</span> — string (required)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">message</span> — string (required)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">action</span> — ReactNode (optional), the next step under the message. The join form passes a link to /add-profile after Skip for now.</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">className</span> — optional overrides</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Styling</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Container: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-purple-120 border-white/20 rounded-2xl shadow-2xl shadow-purple-150/50 p-8 md:p-10</span> — a lifted surface, one step lighter than the purple-140 section</p>
                <p>On mount: scrolls to the top of the view (<span className="font-mono text-xs bg-gray-20 px-1 rounded">block: &quot;start&quot;</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">scroll-mt-36</span> to clear the 120px desktop nav), so the section intro above it is out of view</p>
                <p>Illustration: <span className="font-mono text-xs bg-gray-20 px-1 rounded">SectionIcon</span> default — 64px phone, 80px md+, mb-5</p>
                <p>Title: <span className="font-mono text-xs bg-gray-20 px-1 rounded">font-display text-2xl text-white</span></p>
                <p>Message: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-white</span></p>
                <p>Action: wrapped in <span className="font-mono text-xs bg-gray-20 px-1 rounded">mt-6</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  // Interactive
  "feedback-errorscreen": (
    <ContentSection
      title="Error Screen"
      description="The one screen for every way a page can fail, on both domains: the 404, the community site's error page, the conference's, and the full-page fallback (global-error). Same illustration, wording and buttons everywhere. Form errors are not this: they stay inside the form as Form Alert and Field Error."
      componentPath="components/ui/ErrorScreen.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">kind=&quot;error&quot;</h4>
          <div className="rounded-2xl overflow-hidden border border-gray-30">
            <ErrorScreen kind="error" digest="1234567890" className="pt-12 pb-12 md:pt-16 md:pb-16" />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">kind=&quot;notFound&quot;</h4>
          <div className="rounded-2xl overflow-hidden border border-gray-30">
            <ErrorScreen kind="notFound" className="pt-12 pb-12 md:pt-16 md:pb-16" />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Specifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Props</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">kind</span> — &quot;error&quot; (Reload the page + Back to home) | &quot;notFound&quot; (Back to home + Members, Events, Resources pills)</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">digest</span> — string (optional), shown as &quot;Reference …&quot;; ties the screen to its Slack alert</p>
                <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">className</span> — optional overrides (spacing, min-height)</p>
              </div>
            </div>
            <div className="p-4 bg-beige-30 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-gray-120">Behavior</p>
              <div className="text-sm text-gray-110 space-y-1">
                <p>Illustration: <span className="font-mono text-xs bg-gray-20 px-1 rounded">icon-error.svg</span>, &ldquo;Oh, no!&rdquo; outlined in Dela Gothic One</p>
                <p>Reload is a full <span className="font-mono text-xs bg-gray-20 px-1 rounded">location.reload()</span>, not Next&rsquo;s reset</p>
                <p>Sets <span className="font-mono text-xs bg-gray-20 px-1 rounded">font-body</span> itself, so it stays the community design inside the conference</p>
                <p>No header: the 404 and site layout supply one; global-error cannot</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "interactive-accordion": (
    <ContentSection
      title="FAQ Accordion"
      description="Expandable accordion with teal active state. Uses PlusIcon/MinusIcon from components/ui/icons/."
      componentPath="components/sections/FAQSection.tsx"
    >
      <FAQAccordionDemo />
    </ContentSection>
  ),
  "interactive-dropdown": (
    <ContentSection
      title="Dropdown Menu"
      description="Animated dropdown with tail pointer. Uses ChevronDownIcon from components/ui/icons/."
      componentPath="components/layout/Header.tsx (inline)"
    >
      <DropdownDemo />
    </ContentSection>
  ),
  "interactive-search": (
    <ContentSection
      title="Search Input"
      description="Inline search field with icon and clear button. Used in the member directory filter bar to search by name or title."
      componentPath="components/directory/MemberFilters.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">States</h4>
          <div className="space-y-4 max-w-md">
            {/* Empty */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-gray-100">Empty</span>
              <div className="relative">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-80 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  readOnly
                  placeholder="Search by name or title..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-30 text-sm text-gray-140 placeholder:text-gray-80 focus:outline-none"
                />
              </div>
            </div>
            {/* With value */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-gray-100">With value + clear button</span>
              <div className="relative">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-80 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  readOnly
                  value="Jane"
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-teal-90 ring-1 ring-teal-90 text-sm text-gray-140 focus:outline-none"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-30 flex items-center justify-center">
                  <svg className="w-3 h-3 text-gray-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Styling</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-lg border-gray-30</span> default border</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">border-teal-90 ring-1 ring-teal-90</span> on focus</p>
            <p>Search icon: <span className="font-mono text-xs bg-gray-20 px-1 rounded">text-gray-80</span>, clear button: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-gray-30 rounded-full</span></p>
            <p>Auto-switches sort to A–Z while searching</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "interactive-filter-dropdown": (
    <ContentSection
      title="Filter Dropdown"
      description="Dropdown for filtering content. Supports single-select and multi-select with checkboxes. Active state shows teal styling."
      componentPath="components/directory/MemberFilters.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">States</h4>
          <div className="flex flex-wrap gap-4">
            {/* Default State */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-gray-100">Default</span>
              <button className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border bg-white border-gray-30 text-gray-120 text-sm font-medium min-w-[160px]">
                <span>Focus</span>
                <ChevronDownIcon className="w-4 h-4" />
              </button>
            </div>
            {/* Active/Selected State */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-gray-100">Selected</span>
              <button className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border bg-teal-10 border-teal-50 text-teal-120 text-sm font-medium min-w-[160px]">
                <span>Focus (3)</span>
                <ChevronDownIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Dropdown Panel</h4>
          <div className="w-64 bg-white rounded-xl border border-gray-30 shadow-lg p-2">
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm bg-teal-10 text-teal-120">
              <div className="w-4 h-4 rounded border bg-teal-90 border-teal-90 flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span>Product Design</span>
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm text-gray-120 hover:bg-gray-10">
              <div className="w-4 h-4 rounded border border-gray-40 flex-shrink-0" />
              <span>User Research</span>
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm text-gray-120 hover:bg-gray-10">
              <div className="w-4 h-4 rounded border border-gray-40 flex-shrink-0" />
              <span>UI Design</span>
            </button>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Styling</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-lg</span> for trigger button</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-xl</span> for dropdown panel</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-teal-10 border-teal-50 text-teal-120</span> for selected state</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-teal-90</span> for checkbox fill</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "interactive-toggle": (
    <ContentSection
      title="Toggle Button"
      description="Toggle button with pulsing indicator. Used for Open to Work filter."
      componentPath="components/directory/MemberFilters.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">States</h4>
          <div className="flex flex-wrap gap-6">
            {/* Inactive State */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-gray-100">Inactive</span>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border bg-white border-gray-30 text-gray-120 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-90"></span>
                </span>
                Open to Work
              </button>
            </div>
            {/* Active State */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-gray-100">Active</span>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border bg-teal-90 border-teal-90 text-teal-130 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-130 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-130"></span>
                </span>
                Open to Work
              </button>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Styling</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">rounded-lg</span> border radius</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-teal-90 border-teal-90 text-teal-130</span> for active state</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">animate-ping</span> for pulsing dot when active</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "interactive-mission": (
    <ContentSection
      title="Mission Statement"
      description="UXHI's mission sentence, with 'aloha-centered design' explained on hover or tap. Renders the sentence only — no heading — so each page keeps its own type treatment: the homepage sets it centred in a SectionHeading, /about sets it left-aligned in the mission section. The wording lives in one file so the two can never drift apart. That one term carries the yellow underline — it is the only phrase in the sentence that needs explaining, and one underline per sentence is enough."
      componentPath="components/ui/MissionStatement.tsx"
    >
      {/* Through SectionHeading, as both real usages do — this specimen used to
          hand-roll purple-120 type and so showed a treatment the site no
          longer has anywhere. */}
      <div className="max-w-4xl">
        <SectionHeading size="statement">
          <MissionStatement />
        </SectionHeading>
      </div>
    </ContentSection>
  ),

  "interactive-tooltip": (
    <ContentSection
      title="Mobile Tooltip"
      description="Inline definition, revealed on tap or hover. An info icon marks the term at every breakpoint: it replaced a dotted underline that only appeared below md, which left the desktop trigger advertising nothing but a cursor change. Pass href to add a “Learn more” link into the panel — without one a tooltip is a dead end, defining a term with nowhere to go. The panel sits inside the trigger's hover group, so the link stays reachable when the pointer moves into it. Use tone=&quot;dark&quot; on purple backgrounds."
      componentPath="components/ui/MobileTooltip.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Example</h4>
          <p className="text-gray-120 text-lg">
            UXHI&apos;s mission is to grow and elevate the professional standard of{" "}
            <MobileTooltip
            tooltip="Aloha-centered design applies Hawaiʻi's values of care, reciprocity, and respect for place to how we design for people."
            href="/about#aloha-centered-design"
          >
            aloha-centered design
          </MobileTooltip>{" "}
          and{" "}
          <MobileTooltip tooltip="Human-centered design is an approach that prioritizes the unique needs of users.">
              human-centered design
            </MobileTooltip>{" "}
            in Hawai&apos;i.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Dark Tone</h4>
          <div className="bg-purple-140 rounded-xl p-6">
            <p className="text-white text-lg">
              Membership is free and includes our{" "}
              <MobileTooltip
                tone="dark"
                underline
                tooltip="Slack is a messaging app for teams that makes it easy to communicate and collaborate."
              >
                Slack community
              </MobileTooltip>
              .
            </p>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Styling</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p>Trigger: <span className="font-mono text-xs bg-gray-20 px-1 rounded">InfoIcon</span>, UXHI&apos;s own mark rather than a Lucide glyph — filled, so it holds its weight as it scales down</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">iconSize</span>: <span className="font-mono text-xs bg-gray-20 px-1 rounded">24</span> beside the homepage hero, <span className="font-mono text-xs bg-gray-20 px-1 rounded">16</span> (default) in body copy. Set sizes, not an em ramp — and each one&apos;s superscript offset is written out in full, since Tailwind cannot scan an interpolated class. <span className="font-mono text-xs bg-gray-20 px-1 rounded">24</span> is a role rather than a flat measurement: it ramps 20 → 24 at <span className="font-mono text-xs bg-gray-20 px-1 rounded">md</span>, because the hero beside it runs 40px on a phone and 80px on a desktop, so one held size is twice the proportion of the type on the smaller screen</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">iconNudge</span> and <span className="font-mono text-xs bg-gray-20 px-1 rounded">iconGap</span>: optical trims in px, for placements the shared offset does not quite suit — the mission statement lifts 4px. Reach for these last; a placement needing more than a trim usually wants a size</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">underline</span>: dotted <span className="font-mono text-xs bg-gray-20 px-1 rounded">decoration-gray-80</span> underline under the label, not the icon — for a term in running text, as on /join&apos;s &ldquo;Slack Community&rdquo;</p>
            <p>Tooltip: <span className="font-mono text-xs bg-gray-20 px-1 rounded">bg-white rounded-xl shadow-lg</span> with tail arrow</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">tone</span>: <span className="font-mono text-xs bg-gray-20 px-1 rounded">light</span> (default) or <span className="font-mono text-xs bg-gray-20 px-1 rounded">dark</span> for purple backgrounds</p>
            <p>Accepts optional <span className="font-mono text-xs bg-gray-20 px-1 rounded">decorationElement</span> prop, positioned against the text alone so a percentage-width decoration keeps its ratio</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "interactive-pagination": (
    <ContentSection
      title="Pagination"
      description="Client-side pagination with previous/next buttons, page numbers with ellipsis for large page counts, and a compact mobile mode. Used in the member directory."
      componentPath="components/ui/Pagination.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Demo</h4>
          <PaginationDemo />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Props</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">currentPage</span> — current active page number (1-indexed)</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">totalPages</span> — total number of pages</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">onPageChange</span> — callback with the new page number</p>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Behavior</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p>Returns <span className="font-mono text-xs bg-gray-20 px-1 rounded">null</span> when totalPages &le; 1</p>
            <p>Prev/Next disabled at bounds</p>
            <p>Ellipsis shown when total pages &gt; 7</p>
            <p>Mobile: shows &ldquo;Page X of Y&rdquo; instead of numbered buttons</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  // Layout
  "layout-herocontent": (
    <ContentSection
      title="Hero Content"
      description="Left-side content wrapper for interior page hero sections. Provides responsive padding, max-width constraints, and z-index for the text content area. Used on all interior pages (about, events, join, etc.) — not the homepage."
      componentPath="components/ui/HeroContent.tsx"
    >
      <div className="p-4 bg-beige-30 rounded-xl">
        <p className="text-gray-100 text-sm mb-4">
          Wraps hero text content with responsive layout: mobile-first padding, constrained max-widths at each breakpoint, and proper z-indexing above background images.
        </p>
        <pre className="text-xs bg-white p-4 rounded-lg overflow-x-auto font-mono text-gray-120">
{`<HeroContent>
  <HeroEntrance className="flex flex-col gap-6">
    <HeroItem>
      <SectionHeading as="h1" size="hero">
        Page Title
      </SectionHeading>
    </HeroItem>
  </HeroEntrance>
</HeroContent>`}
        </pre>
      </div>
    </ContentSection>
  ),

  "layout-container": (
    <ContentSection
      title="Container"
      description="Responsive max-width wrapper with horizontal padding. Three size variants for consistent page layouts."
      componentPath="components/ui/Container.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Size Variants</h4>
          <div className="space-y-4">
            <div>
              <span className="text-xs text-gray-100 mb-1 block">default — max-w-7xl (1280px)</span>
              <Container className="bg-teal-10 border border-teal-30 rounded-lg py-3 text-center text-sm text-teal-120">Container default</Container>
            </div>
            <div>
              <span className="text-xs text-gray-100 mb-1 block">narrow — max-w-4xl (896px)</span>
              <Container size="narrow" className="bg-purple-10 border border-purple-30 rounded-lg py-3 text-center text-sm text-purple-140">Container narrow</Container>
            </div>
            <div>
              <span className="text-xs text-gray-100 mb-1 block">wide — max-w-[1440px]</span>
              <Container size="wide" className="bg-gray-10 border border-gray-30 rounded-lg py-3 text-center text-sm text-gray-110">Container wide</Container>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Props</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">size</span> — &quot;default&quot; | &quot;narrow&quot; | &quot;wide&quot;</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">className</span> — additional CSS classes merged via <span className="font-mono text-xs bg-gray-20 px-1 rounded">cn()</span></p>
            <p>Padding: <span className="font-mono text-xs bg-gray-20 px-1 rounded">px-4 sm:px-6 lg:px-8</span></p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "layout-sanityimage": (
    <ContentSection
      title="Sanity Image"
      description="Wrapper around Next.js Image for Sanity CMS assets. Handles URL building, LQIP blur placeholders, hotspot/crop, and responsive sizing."
      componentPath="components/ui/SanityImage.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Props</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">value</span> — Sanity image object with asset, alt, hotspot, crop</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">width</span> — render width in px (default: 800)</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">height</span> — render height in px (default: width &times; 0.66)</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">fill</span> — use fill mode for parent-sized containers</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">priority</span> — enable LCP priority loading</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">sizes</span> — responsive sizes string</p>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Features</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p>Auto-generates optimized URLs via <span className="font-mono text-xs bg-gray-20 px-1 rounded">urlFor()</span></p>
            <p>LQIP blur placeholder when available from Sanity metadata</p>
            <p>Returns <span className="font-mono text-xs bg-gray-20 px-1 rounded">null</span> if no asset — safe to render unconditionally</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "layout-grids": (
    <ContentSection title="Image Grid Patterns" description="Responsive image layouts used on the site.">
      <div className="space-y-12">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Staggered Community Grid</h4>
          <p className="text-sm text-gray-100 mb-4">Used by <code className="bg-gray-20 px-2 py-1 rounded">CommunityPhotosGrid</code> on the homepage. 9-column desktop grid, 5-column tablet, 3-column mobile. Each column has a vertical offset for a staggered look, with 3:4 aspect-ratio photo cells.</p>
          <div className="grid grid-cols-9 gap-4">
            {[
              { offset: "pt-16", rows: 2 },
              { offset: "",      rows: 2 },
              { offset: "pt-24", rows: 1 },
              { offset: "pt-8",  rows: 1 },
              { offset: "pt-24", rows: 1 },
              { offset: "pt-8",  rows: 1 },
              { offset: "pt-24", rows: 1 },
              { offset: "",      rows: 2 },
              { offset: "pt-16", rows: 2 },
            ].map((col, i) => (
              <div key={i} className={`flex flex-col gap-4 ${col.offset}`}>
                {Array.from({ length: col.rows }).map((_, j) => (
                  <div key={j} className="w-full aspect-[3/4] rounded-[16px] bg-gray-30" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "layout-spacing": (
    <ContentSection title="Spacing & Container" description="Container widths, section padding, and spacing tokens.">
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Container</h4>
          <p className="text-sm text-gray-110 mb-4">
            Max width: <code className="bg-gray-20 px-2 py-1 rounded">1380px</code> (custom 2xl breakpoint) with <code className="bg-gray-20 px-2 py-1 rounded">px-6</code> padding
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Section Padding</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-4 bg-beige-30 rounded-lg">
              <p className="font-mono text-gray-100">py-16 md:py-24</p>
              <p className="text-gray-120">Standard section</p>
            </div>
            <div className="p-4 bg-beige-30 rounded-lg">
              <p className="font-mono text-gray-100">py-20 md:py-28</p>
              <p className="text-gray-120">Large section</p>
            </div>
            <div className="p-4 bg-beige-30 rounded-lg">
              <p className="font-mono text-gray-100">py-20 md:py-32</p>
              <p className="text-gray-120">Hero section</p>
            </div>
            <div className="p-4 bg-beige-30 rounded-lg">
              <p className="font-mono text-gray-100">gap-4 / gap-8</p>
              <p className="text-gray-120">Grid gaps</p>
            </div>
          </div>
        </div>
      </div>
    </ContentSection>
  ),
  "layout-radius": (
    <ContentSection title="Border Radius" description="Border radius tokens used throughout the site.">
      <div>
        <div className="flex flex-wrap gap-4">
          <div className="w-20 h-20 bg-gray-30 rounded" />
          <div className="w-20 h-20 bg-gray-30 rounded-lg" />
          <div className="w-20 h-20 bg-gray-30 rounded-xl" />
          <div className="w-20 h-20 bg-gray-30 rounded-2xl" />
          <div className="w-20 h-20 bg-gray-30 rounded-[2rem]" />
          <div className="w-20 h-20 bg-gray-30 rounded-full" />
        </div>
        <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-100 font-mono">
          <span className="w-20 text-center">rounded</span>
          <span className="w-20 text-center">rounded-lg</span>
          <span className="w-20 text-center">rounded-xl</span>
          <span className="w-20 text-center">rounded-2xl</span>
          <span className="w-20 text-center">rounded-[2rem]</span>
          <span className="w-20 text-center">rounded-full</span>
        </div>
      </div>
    </ContentSection>
  ),

  // Icons
  "icons-all": (
    <ContentSection
      title="Icon Library"
      description="Centralized icon components used throughout the site."
      componentPath="components/ui/icons/"
    >
      <div className="flex flex-wrap gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-lg bg-gray-20 flex items-center justify-center">
            <ArrowIcon className="w-6 h-6 text-gray-120" />
          </div>
          <span className="text-xs text-gray-100">ArrowIcon</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-lg bg-gray-20 flex items-center justify-center">
            <ExternalLinkIcon className="w-6 h-6 text-gray-120" />
          </div>
          <span className="text-xs text-gray-100">ExternalLinkIcon</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-lg bg-gray-20 flex items-center justify-center">
            <PlusIcon className="w-6 h-6 text-gray-120" />
          </div>
          <span className="text-xs text-gray-100">PlusIcon</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-lg bg-gray-20 flex items-center justify-center">
            <MinusIcon className="w-6 h-6 text-gray-120" />
          </div>
          <span className="text-xs text-gray-100">MinusIcon</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-lg bg-gray-20 flex items-center justify-center">
            <ChevronDownIcon className="w-6 h-6 text-gray-120" />
          </div>
          <span className="text-xs text-gray-100">ChevronDownIcon</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-lg bg-gray-20 flex items-center justify-center">
            <SendIcon className="w-6 h-6 text-gray-120" />
          </div>
          <span className="text-xs text-gray-100">SendIcon</span>
        </div>
      </div>
    </ContentSection>
  ),

  // ── Conference ──────────────────────────────────────────────────────
  "conference-2026-tokens": (
    <ContentSection
      title="2026 Theme Tokens"
      description="Each conference year has its own theme; this is 2026's. Every value is a var() reference to the parent palette above — the year adds no colors of its own."
      componentPath="src/app/(conference)/conference/2026/theme.ts"
    >
      <div className="space-y-8">
        <div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <ColorSwatch name="PURPLE → purple-140" value="#231769" textColor="text-white" />
            <ColorSwatch name="TEAL_90 → teal-90" value="#09C0D7" />
            <ColorSwatch name="TEAL_60 → teal-60" value="#60D7E5" />
            <ColorSwatch name="YELLOW_80 → yellow-80" value="#FFCC40" />
            <ColorSwatch name="GRAY_110 → gray-110" value="#50555A" textColor="text-white" />
            <ColorSwatch name="GRAY_100 → gray-100" value="#676D73" textColor="text-white" />
            <ColorSwatch name="GRAY_80 → gray-80" value="#969DA4" />
            <ColorSwatch name="BEIGE_30 → beige-30" value="#F4F1EA" />
            <ColorSwatch name="BEIGE_40 → beige-40" value="#EDE8DD" />
          </div>
        </div>

      </div>
    </ContentSection>
  ),

  "conference-2026-type": (
    <ContentSection
      title="2026 Type Roles"
      description="Bricolage Grotesque. A role is one design decision expressed across breakpoints — resize the window to see each ramp move. sectionTitle, panelTitle and itemTitle were added on 8 Sep: five headings had been sized at their call sites, and the sponsor name was flat at 16px, the one heading on the year with no ramp at all."
      componentPath="src/app/(conference)/conference/2026/theme.ts"
    >
      <div className="space-y-8">
        <div className="space-y-6">
          {([
            {
              role: "display",
              note: "Oversized flowing headline",
              sample: "Stay ahead. Build connections.",
              color: "text-teal-90",
              colorNote: "TEAL_90",
            },
            {
              role: "hero",
              note: "Page hero headlines — dips at md",
              sample: "UXHICon is an annual event for Hawai‘i’s design community.",
              color: "text-[color:var(--foreground)]",
              colorNote: "inherits — no color set",
            },
            {
              role: "sectionTitle",
              note: "Section titles — dips at md, as hero does",
              sample: "UXHI Conference 2026: Mo\u2018olelo and Meaning",
              color: "text-[color:var(--foreground)]",
              colorNote: "inherits — no color set",
            },
            {
              role: "panelTitle",
              note: "A panel or drawer heading, one step under a section title",
              sample: "Case Study Showcase",
              color: "text-gray-140",
              colorNote: "GRAY_140",
            },
            {
              role: "itemTitle",
              note: "One item in a list — an agenda session, a card, a sponsor",
              sample: "Opening Remarks",
              color: "text-gray-140",
              colorNote: "GRAY_140",
            },
            {
              role: "lead",
              note: "Lead paragraph under a hero or title",
              sample: "An immersive day of knowledge-sharing, inspiration, and pilina.",
              color: "text-gray-110",
              colorNote: "GRAY_110, or inherits in the hero",
            },
            {
              role: "body",
              note: "Section intro / body copy — the most-used role",
              sample: "Got questions? We’ve got answers — everything you need to know about UXHICon.",
              color: "text-gray-110",
              colorNote: "GRAY_110",
            },
            {
              role: "fine",
              note: "Fine print under body copy — terms, caveats",
              sample: "No UXHICon ticket needed to attend the Pre UXHICon event.",
              color: "text-gray-100",
              colorNote: "GRAY_100",
            },
            {
              role: "eyebrow",
              note: "Uppercase eyebrow label",
              sample: "UXHICon · Saturday, October 17, 2026",
              color: "text-purple-140",
              colorNote: "PURPLE",
            },
            {
              role: "nav",
              note: "Header section-anchor nav",
              sample: "Moʻolelo · UXHICon · The Sandbox",
              color: "text-purple-140",
              colorNote: "PURPLE",
            },
            {
              role: "ui",
              note: "Pill buttons, footer links, menu items",
              sample: "Past conferences",
              color: "text-gray-110",
              colorNote: "GRAY_110",
            },
          ] as const).map(({ role, note, sample, color, colorNote }) => (
            <div key={role} className="rounded-xl border border-gray-30 overflow-hidden">
              <div className="flex flex-wrap items-baseline justify-between gap-2 bg-gray-10 px-5 py-3">
                <code className="font-mono text-sm font-semibold text-purple-140">TYPE.{role}</code>
                <span className="text-xs text-gray-100">{note}</span>
              </div>
              <div className="px-5 py-5">
                <ConfType>
                  <p className={`${CONF_2026_TYPE[role]} ${color}`}>{sample}</p>
                </ConfType>
              </div>
              <div className="px-5 pb-4 space-y-1">
                <p className="font-mono text-[11px] text-gray-100 break-all">
                  <span className="text-gray-80">role:</span> {CONF_2026_TYPE[role]}
                </p>
                <p className="font-mono text-[11px] text-gray-100">
                  <span className="text-gray-80">+ color at call site:</span> {colorNote}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </ContentSection>
  ),

  "conference-2026-link": (
    <ContentSection
      title="2026 Inline Link"
      description="Hyperlink treatment for the 2026 site. A dotted rule in gray-80 rather than a solid underline in the link colour — the line marks the link without competing with the label, which matters on the teal and beige panels where a solid purple rule reads as heavy."
      componentPath="src/app/(conference)/conference/2026/theme.ts"
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-beige-30 p-6 text-gray-110">
          For the first time, kick off UXHICon with an evening of stories, drinks, and connection
          at{" "}
          <a
            href="#"
            className="underline decoration-dotted decoration-gray-80 underline-offset-2 hover:opacity-70 transition-opacity"
            style={{ color: "var(--color-purple-140)" }}
          >
            OurSpace
          </a>
          .
        </div>
        <p className="text-sm text-gray-110">
          Exported as <span className="font-mono text-xs bg-gray-20 px-1 rounded">LINK</span> from
          the year&rsquo;s theme. Pair with{" "}
          <span className="font-mono text-xs bg-gray-20 px-1 rounded">
            style=&#123;&#123; color: PURPLE &#125;&#125;
          </span>{" "}
          — the decoration colour is set in the token so it stays lighter than whatever colour the
          label takes. Compose with{" "}
          <span className="font-mono text-xs bg-gray-20 px-1 rounded">cn(LINK, &quot;font-bold&quot;)</span>{" "}
          when a link needs extra weight.
        </p>
      </div>
    </ContentSection>
  ),

  "conference-2026-agenda": (
    <ContentSection
      title="2026 Agenda"
      description="Single day, two rooms. A time gutter down the left with each session as a card beside it, after techconf.webflow.io/schedule. That reference runs one track, so the two-room split is the part designed rather than adapted. A slot with one session spans the full width, which is how the day's shared moments read as shared without needing to say so; a slot with two splits into named columns from md up, and stacks below it. Takes any number of rooms. Lives in the 2026 folder, not components/ui/, because an agenda is a design and 2027 should be free to lay its own out differently."
      componentPath="src/app/(conference)/conference/2026/_components/AgendaSection.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Example</h4>
          <div className="bg-white rounded-2xl p-6 md:p-8">
            <AgendaSection slots={AGENDA_2026} />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Data</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p>Content lives in <span className="font-mono text-xs bg-gray-20 px-1 rounded">conference/2026/agenda.ts</span>, so the schedule changes without touching the layout</p>
            <p>A session takes <span className="font-mono text-xs bg-gray-20 px-1 rounded">room</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">title</span>, <span className="font-mono text-xs bg-gray-20 px-1 rounded">format</span> and <span className="font-mono text-xs bg-gray-20 px-1 rounded">speakers</span>. Omit <span className="font-mono text-xs bg-gray-20 px-1 rounded">room</span> for a slot the whole conference shares</p>
            <p>Cards with neither format nor speaker drop the dotted divider rather than end on a rule with nothing under it</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "conference-2026-testimonials": (
    <ContentSection
      title="2026 Testimonial Carousel"
      description="Attendee quotes, one at a time. Unboxed, like the refrain and the numbers interludes — no card fill and no eyebrow, just a teal opening quote and the quote set a step under the lead role. A native scroll-snap track, so swipe and trackpad scroll behave the way the platform does; the arrows and dots drive the same scroll position. No autoplay: a quote you are halfway through should not leave on a timer."
      componentPath="src/app/(conference)/conference/2026/_components/TestimonialCarousel.tsx"
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Example</h4>
          <ConfType className="bg-white rounded-2xl p-6 md:p-8 max-w-3xl">
            <TestimonialCarousel testimonials={TESTIMONIALS_2026} />
          </ConfType>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Data</h4>
          <div className="text-sm text-gray-110 space-y-1">
            <p>Content lives in <span className="font-mono text-xs bg-gray-20 px-1 rounded">conference/2026/testimonials.ts</span></p>
            <p>A testimonial takes <span className="font-mono text-xs bg-gray-20 px-1 rounded">quote</span> and an optional <span className="font-mono text-xs bg-gray-20 px-1 rounded">attribution</span>, shown as a caption when present</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">label</span> is the carousel&rsquo;s accessible name, not shown on screen (default &ldquo;What attendees said&rdquo;). With one testimonial the controls are dropped</p>
            <p><span className="font-mono text-xs bg-gray-20 px-1 rounded">TestimonialCard</span> is exported on its own for a single static quote</p>
          </div>
        </div>
      </div>
    </ContentSection>
  ),

  "conference-2026-button": (
    <ContentSection
      title="2026 Conference Button"
      description="The pill CTA for the 2026 site. Three variants; icons inherit the label color via currentColor."
      componentPath="src/app/(conference)/conference/2026/_components/ConferenceButton.tsx"
    >
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Live Component</h4>
          <ConfType className="flex flex-wrap items-center gap-4 rounded-xl bg-beige-30 p-6">
            <ConferenceButton href="#" icon={ShakaIcon}>
              Get tickets
            </ConferenceButton>
            <ConferenceButton href="#" variant="secondary" icon={ArrowRightIcon} iconPosition="trailing">
              View on Map
            </ConferenceButton>
            <ConferenceButton href="#" variant="secondary">
              No icon
            </ConferenceButton>
            <ConferenceButton href="#" variant="outline" icon={ArrowRightIcon} iconPosition="trailing">
              Follow @uxhicommunity
            </ConferenceButton>
          </ConfType>
          <p className="text-sm text-gray-110 mt-3">
            <span className="font-mono text-xs bg-gray-20 px-1 rounded">outline</span> is for a
            secondary action sitting on a light surface where a filled pill would out-shout the copy
            beside it — purple hairline and label, no fill.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-100 uppercase tracking-wide mb-4">Props</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-30 text-left">
                  <th className="py-2 pr-4 font-semibold text-gray-140">Prop</th>
                  <th className="py-2 pr-4 font-semibold text-gray-140">Values</th>
                  <th className="py-2 font-semibold text-gray-140">Notes</th>
                </tr>
              </thead>
              <tbody className="text-gray-110">
                <tr className="border-b border-gray-20">
                  <td className="py-2 pr-4 font-mono text-xs">variant</td>
                  <td className="py-2 pr-4 font-mono text-xs">primary | secondary</td>
                  <td className="py-2">primary = purple/white, secondary = teal/black</td>
                </tr>
                <tr className="border-b border-gray-20">
                  <td className="py-2 pr-4 font-mono text-xs">icon</td>
                  <td className="py-2 pr-4 font-mono text-xs">icon component</td>
                  <td className="py-2">From the year&rsquo;s <code className="font-mono">_components/icons</code></td>
                </tr>
                <tr className="border-b border-gray-20">
                  <td className="py-2 pr-4 font-mono text-xs">iconPosition</td>
                  <td className="py-2 pr-4 font-mono text-xs">leading | trailing</td>
                  <td className="py-2">Leading reads &ldquo;do this&rdquo;; trailing &ldquo;go here&rdquo;</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-mono text-xs">href</td>
                  <td className="py-2 pr-4 font-mono text-xs">string</td>
                  <td className="py-2">Always external — target/rel are baked in</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-sm text-gray-110">
          Icons paint with <code className="font-mono text-xs bg-gray-10 px-1 rounded">currentColor</code>,
          so they inherit the button&rsquo;s label color automatically — no per-variant handling.
        </p>
      </div>
    </ContentSection>
  ),
};

// Mobile navigation dropdown component
function MobileNav({
  activeItem,
  onItemSelect
}: {
  activeItem: string;
  onItemSelect: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  // Find current item label
  const currentLabel = navigationItems
    .flatMap(section => section.items)
    .find(item => item.id === activeItem)?.label || "Select section";

  return (
    <div className="lg:hidden mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-30 rounded-xl text-left"
      >
        <span className="font-medium text-gray-140">{currentLabel}</span>
        <ChevronDownIcon className={`w-5 h-5 text-gray-100 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 mx-6 mt-2 bg-white border border-gray-30 rounded-xl shadow-lg z-50 max-h-[60vh] overflow-y-auto"
          >
            {navigationItems.map((section) => (
              <div key={section.category} className="py-2">
                <p className="px-4 py-1 text-xs font-semibold text-gray-100 uppercase tracking-wide">
                  {section.category}
                </p>
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onItemSelect(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                      activeItem === item.id
                        ? "text-teal-100 bg-teal-10 font-medium"
                        : "text-gray-120 hover:bg-gray-10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Sidebar navigation component
function Sidebar({
  activeItem,
  onItemSelect
}: {
  activeItem: string;
  onItemSelect: (id: string) => void;
}) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    navigationItems.map(item => item.category)
  );

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <nav className="hidden lg:block w-64 flex-shrink-0 overflow-y-auto pr-4 pb-8">
      <div className="space-y-1">
        {navigationItems.map((section) => (
          <div key={section.category}>
            <button
              onClick={() => toggleCategory(section.category)}
              className="w-full flex items-center justify-between py-2 px-3 text-sm font-semibold text-gray-140 hover:bg-gray-10 rounded-lg transition-colors"
            >
              {section.category}
              <ChevronDownIcon
                className={`w-4 h-4 text-gray-80 transition-transform duration-200 ${
                  expandedCategories.includes(section.category) ? '' : '-rotate-90'
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {expandedCategories.includes(section.category) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="ml-3 border-l border-gray-30 pl-3 py-1">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onItemSelect(item.id)}
                        className={`w-full text-left py-1.5 px-2 text-sm rounded-md transition-colors ${
                          activeItem === item.id
                            ? "text-teal-100 bg-teal-10 font-medium"
                            : "text-gray-110 hover:text-gray-140 hover:bg-gray-10"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </nav>
  );
}

export default function DesignSystemPage() {
  const [activeItem, setActiveItem] = useState("typography-fonts");

  return (
    <main className="pt-24 bg-white h-screen flex flex-col overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 w-full flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <div className="py-6 border-b border-gray-30 flex-shrink-0">
          <h1 className="font-display text-3xl md:text-4xl text-purple-140 mb-2">
            UXHI Design System
          </h1>
          <p className="text-lg text-gray-110 max-w-2xl">
            A living documentation of the design tokens, components, and patterns used across the UXHI website.
          </p>
        </div>

        {/* Main layout with sidebar - both independently scrollable */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 flex-1 overflow-hidden py-8 relative">
          {/* Mobile navigation dropdown */}
          <MobileNav activeItem={activeItem} onItemSelect={setActiveItem} />

          {/* Left sidebar (desktop only) */}
          <Sidebar activeItem={activeItem} onItemSelect={setActiveItem} />

          {/* Right content area */}
          <div className="flex-1 min-w-0 overflow-y-auto lg:pr-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {contentComponents[activeItem]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
