'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Zap, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'AIAccel',
  brandIcon: 'zap',
  navItems: [
    { label: 'Platform', href: '/platform', hasDropdown: true },
    { label: 'Solutions', href: '/solutions', hasDropdown: false },
    { label: 'Pricing', href: '/pricing', hasDropdown: false },
    { label: 'Resources', href: '/resources', hasDropdown: true },
  ],
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  loginText: 'Sign In',
  loginHref: '/login',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigation = (href: string) => {
    navigate(href);
    setIsMobileMenuOpen(false);
  };

  const IconComponent = config.brandIcon === 'zap' ? Zap : Zap;

  return (
    <section id="navigation" className="bg-background border-b border-border sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <IconComponent className="h-5 w-5" />
            </div>
            <span
              className="text-xl font-bold text-foreground cursor-pointer"
              onClick={() => handleNavigation('/')}
              data-editable="brandName"
            >
              {config.brandName}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {config.navItems.map((item, idx) => (
              <div key={idx} className="relative group">
                <button
                  onClick={() => handleNavigation(item.href)}
                  className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors duration-200"
                  data-editable-href={`navItems[${idx}].href`}
                  data-href={item.href}
                >
                  <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown className="h-4 w-4 group-hover:rotate-180 transition-transform duration-200" />
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => handleNavigation(config.loginHref)}
              data-editable-href="loginHref"
              data-href={config.loginHref}
              className="text-foreground hover:text-primary"
            >
              <span data-editable="loginText">{config.loginText}</span>
            </Button>
            <Button
              onClick={() => handleNavigation(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-foreground"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background text-foreground w-80">
              <div className="flex flex-col space-y-6 mt-8">
                {/* Mobile Brand */}
                <div className="flex items-center space-x-2 pb-4 border-b border-border">
                  <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-bold text-foreground" data-editable="brandName">
                    {config.brandName}
                  </span>
                </div>

                {/* Mobile Navigation */}
                <div className="flex flex-col space-y-4">
                  {config.navItems.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleNavigation(item.href)}
                      className="flex items-center justify-between text-left text-foreground hover:text-primary transition-colors duration-200 py-2"
                      data-editable-href={`navItems[${idx}].href`}
                      data-href={item.href}
                    >
                      <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                      {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                    </button>
                  ))}
                </div>

                {/* Mobile CTA */}
                <div className="flex flex-col space-y-3 pt-6 border-t border-border">
                  <Button
                    variant="ghost"
                    onClick={() => handleNavigation(config.loginHref)}
                    data-editable-href="loginHref"
                    data-href={config.loginHref}
                    className="justify-start text-foreground hover:text-primary"
                  >
                    <span data-editable="loginText">{config.loginText}</span>
                  </Button>
                  <Button
                    onClick={() => handleNavigation(config.ctaHref)}
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </section>
  );
}
