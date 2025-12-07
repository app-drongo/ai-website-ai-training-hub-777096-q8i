'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Zap, Database, BarChart3, Shield, Cpu, Cloud, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need for AI Training',
  sectionSubtitle:
    'Comprehensive tools and infrastructure to accelerate your machine learning projects from research to production',
  ctaText: 'Start Training Now',
  ctaHref: '/get-started',
  features: [
    {
      id: '1',
      icon: 'Zap',
      title: 'Lightning-Fast Training',
      description:
        'Accelerate model training with optimized GPU clusters and distributed computing infrastructure',
      badge: 'Performance',
    },
    {
      id: '2',
      icon: 'Database',
      title: 'Smart Data Management',
      description:
        'Seamlessly handle massive datasets with automated preprocessing and intelligent data pipelines',
      badge: 'Data',
    },
    {
      id: '3',
      icon: 'BarChart3',
      title: 'Real-Time Analytics',
      description:
        'Monitor training progress with comprehensive metrics, visualizations, and performance insights',
      badge: 'Analytics',
    },
    {
      id: '4',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Keep your models and data secure with end-to-end encryption and compliance frameworks',
      badge: 'Security',
    },
    {
      id: '5',
      icon: 'Cpu',
      title: 'Auto-Optimization',
      description:
        'Automatically tune hyperparameters and optimize model architecture for peak performance',
      badge: 'AI-Powered',
    },
    {
      id: '6',
      icon: 'Cloud',
      title: 'One-Click Deployment',
      description:
        'Deploy trained models to production with automated scaling and monitoring capabilities',
      badge: 'Deployment',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Zap,
  Database,
  BarChart3,
  Shield,
  Cpu,
  Cloud,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={feature.id}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      {IconComponent && <IconComponent className="w-6 h-6" />}
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to accelerate your AI training?
            </h3>
            <p className="text-primary-foreground/90 mb-8 text-lg">
              Join thousands of ML engineers building the future with our platform
            </p>
            <Button
              onClick={handleCTAClick}
              size="lg"
              className="bg-background text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
