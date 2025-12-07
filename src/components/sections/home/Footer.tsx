'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'AI Platform',
  tagline: 'The complete platform for accelerated AI model training and deployment',
  description:
    'Empowering developers and enterprises to build, train, and deploy AI models at scale with cutting-edge infrastructure and tools.',

  // Product Links
  productLinks: [
    { label: 'Model Training', href: '/training' },
    { label: 'Deployment', href: '/deployment' },
    { label: 'API Access', href: '/api' },
  ],

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
  ],

  // Support Links
  supportLinks: [
    { label: 'Documentation', href: '/docs' },
    { label: 'Help Center', href: '/help' },
    { label: 'Contact', href: '/contact' },
  ],

  // Social Links
  githubUrl: 'https://github.com',
  twitterUrl: 'https://twitter.com',
  linkedinUrl: 'https://linkedin.com',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on AI platform features and industry insights.',
  newsletterButtonText: 'Subscribe',
  newsletterHref: '/newsletter',

  // Legal
  copyrightText: '© 2024 AI Platform. All rights reserved.',
  privacyPolicyHref: '/privacy',
  termsOfServiceHref: '/terms',
  privacyText: 'Privacy Policy',
  termsText: 'Terms of Service',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-foreground">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSocialClick(config.githubUrl)}
                className="p-2 hover:bg-accent hover:text-accent-foreground"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSocialClick(config.twitterUrl)}
                className="p-2 hover:bg-accent hover:text-accent-foreground"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSocialClick(config.linkedinUrl)}
                className="p-2 hover:bg-accent hover:text-accent-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-3">
              {config.productLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground justify-start"
                    data-editable-href={`productLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground justify-start"
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-3">
              {config.supportLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground justify-start"
                    data-editable-href={`supportLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`supportLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 lg:mt-16">
          <Separator className="mb-8" />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-md">
              <h4 className="font-semibold text-foreground mb-2">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-sm text-muted-foreground">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
            </div>
            <Button
              onClick={() => handleLinkClick(config.newsletterHref)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-fit"
              data-editable-href="newsletterHref"
              data-href={config.newsletterHref}
            >
              <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>
            <div className="flex gap-6">
              <Button
                variant="ghost"
                onClick={() => handleLinkClick(config.privacyPolicyHref)}
                className="p-0 h-auto text-sm text-muted-foreground hover:text-foreground"
                data-editable-href="privacyPolicyHref"
                data-href={config.privacyPolicyHref}
              >
                <span data-editable="privacyText">{config.privacyText}</span>
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleLinkClick(config.termsOfServiceHref)}
                className="p-0 h-auto text-sm text-muted-foreground hover:text-foreground"
                data-editable-href="termsOfServiceHref"
                data-href={config.termsOfServiceHref}
              >
                <span data-editable="termsText">{config.termsText}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
