import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  Users, 
  Brain, 
  Home as HomeIcon, 
  Calendar, 
  Phone, 
  MapPin, 
  Mail, 
  Clock,
  ExternalLink,
  Menu,
  X,
  Star,
  Check,
  HandHeart,
  AlertTriangle
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-primary" data-testid="logo">
                  Support Recovery Consultants LLC
                </h1>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="text-foreground hover:text-primary transition-colors px-3 py-2 text-sm font-medium"
                  data-testid="nav-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="text-muted-foreground hover:text-primary transition-colors px-3 py-2 text-sm font-medium"
                  data-testid="nav-about"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="text-muted-foreground hover:text-primary transition-colors px-3 py-2 text-sm font-medium"
                  data-testid="nav-services"
                >
                  Services
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')} 
                  className="text-muted-foreground hover:text-primary transition-colors px-3 py-2 text-sm font-medium"
                  data-testid="nav-testimonials"
                >
                  Success Stories
                </button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="nav-contact"
                >
                  Contact Us
                </Button>
              </div>
            </nav>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="mobile-menu-toggle"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
          
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button 
                  onClick={() => scrollToSection('home')}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:text-primary transition-colors"
                  data-testid="mobile-nav-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  data-testid="mobile-nav-about"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  data-testid="mobile-nav-services"
                >
                  Services
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  data-testid="mobile-nav-testimonials"
                >
                  Success Stories
                </button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="mobile-nav-contact"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-primary to-secondary min-h-screen flex items-center">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" 
             style={{backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"}} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6" data-testid="hero-title">
              We've Been on the Long Shots
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto" data-testid="hero-subtitle">
              Because that's what we were. Today, we help men struggling with substance use disorder and mental health rebuild their lives and restore hope.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg font-semibold"
                size="lg"
                data-testid="hero-cta-primary"
              >
                Start Your Recovery Journey
              </Button>
              <Button 
                onClick={() => scrollToSection('about')}
                variant="outline"
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold"
                size="lg"
                data-testid="hero-cta-secondary"
              >
                Learn Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-muted">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="mission-title">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="mission-text">
                "We understand the darkness of addiction because we've walked that path. Our mission is to be the guiding light for men who feel hopeless, showing them that recovery is possible and that rebuilding your life is not just a dream—it's achievable."
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="about-title">
                From Long Shots to Life Changers
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="about-text-1">
                Support Recovery Consultants LLC was founded by individuals who understand the struggle firsthand. We were once considered "long shots" for recovery, but through dedication, support, and the right resources, we transformed our lives.
              </p>
              <p className="text-lg text-muted-foreground mb-8" data-testid="about-text-2">
                Now, we use our experience and professional training to help other men navigate their path to recovery. We specialize in substance use disorder treatment and mental health support, providing compassionate, evidence-based care.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-4">
                  <div className="text-2xl font-bold text-primary mb-2" data-testid="stat-lives">500+</div>
                  <div className="text-sm text-muted-foreground">Lives Transformed</div>
                </Card>
                <Card className="p-4">
                  <div className="text-2xl font-bold text-secondary mb-2" data-testid="stat-success">95%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </Card>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional healthcare team" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="about-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="services-title">
              Comprehensive Recovery Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="services-subtitle">
              We provide specialized programs designed specifically for men struggling with substance use disorders and mental health challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <Card className="p-8 hover:shadow-md transition-shadow" data-testid="service-substance-abuse">
              <div className="text-primary text-3xl mb-4">
                <HandHeart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Substance Abuse Recovery</h3>
              <p className="text-muted-foreground mb-6">
                Evidence-based treatment programs designed specifically for men, including individual therapy, group sessions, and peer support.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Individual Counseling</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Group Therapy</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Peer Support Groups</li>
              </ul>
            </Card>

            {/* Service 2 */}
            <Card className="p-8 hover:shadow-md transition-shadow" data-testid="service-mental-health">
              <div className="text-primary text-3xl mb-4">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Mental Health Support</h3>
              <p className="text-muted-foreground mb-6">
                Comprehensive mental health services addressing depression, anxiety, trauma, and co-occurring disorders.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Trauma-Informed Care</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Anxiety & Depression Treatment</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Crisis Intervention</li>
              </ul>
            </Card>

            {/* Service 3 */}
            <Card className="p-8 hover:shadow-md transition-shadow" data-testid="service-family-support">
              <div className="text-primary text-3xl mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Family Support Programs</h3>
              <p className="text-muted-foreground mb-6">
                Resources and counseling for families affected by addiction, helping rebuild relationships and communication.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Family Therapy Sessions</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Educational Workshops</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Support Groups</li>
              </ul>
            </Card>

            {/* Service 4 */}
            <Card className="p-8 hover:shadow-md transition-shadow" data-testid="service-transitional-living">
              <div className="text-primary text-3xl mb-4">
                <HomeIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Transitional Living Support</h3>
              <p className="text-muted-foreground mb-6">
                Structured living environments and life skills training to support successful reintegration into society.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Sober Living Homes</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Life Skills Training</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Job Placement Assistance</li>
              </ul>
            </Card>

            {/* Service 5 */}
            <Card className="p-8 hover:shadow-md transition-shadow" data-testid="service-aftercare">
              <div className="text-primary text-3xl mb-4">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Aftercare Planning</h3>
              <p className="text-muted-foreground mb-6">
                Long-term recovery planning and ongoing support to maintain sobriety and mental wellness.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Relapse Prevention</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Ongoing Counseling</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Alumni Programs</li>
              </ul>
            </Card>

            {/* Service 6 */}
            <Card className="p-8 hover:shadow-md transition-shadow" data-testid="service-crisis-support">
              <div className="text-primary text-3xl mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">24/7 Crisis Support</h3>
              <p className="text-muted-foreground mb-6">
                Round-the-clock support for individuals in crisis, providing immediate intervention and stabilization.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Crisis Hotline</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Emergency Intervention</li>
                <li className="flex items-center"><Check className="text-secondary w-4 h-4 mr-2" />Mobile Crisis Response</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="testimonials" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="testimonials-title">
              Stories of Transformation
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="testimonials-subtitle">
              Real stories from men who have rebuilt their lives with our support. These are the success stories that fuel our passion.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="p-8" data-testid="testimonial-michael">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
                  alt="Michael's recovery story" 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-foreground">Michael R.</h4>
                  <p className="text-sm text-muted-foreground">2 Years Sober</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "I was truly a long shot. Multiple failed attempts, burned bridges, and zero hope. The team at Support Recovery Consultants didn't give up on me when everyone else had. Today, I'm reunited with my family and have a purpose again."
              </p>
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </Card>

            {/* Testimonial 2 */}
            <Card className="p-8" data-testid="testimonial-david">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
                  alt="David's recovery story" 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-foreground">David L.</h4>
                  <p className="text-sm text-muted-foreground">3 Years Sober</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "The mental health support here saved my life. They understood that my addiction was just the surface of deeper issues. Through their comprehensive approach, I've not only stopped using but learned to manage my depression and anxiety."
              </p>
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </Card>

            {/* Testimonial 3 */}
            <Card className="p-8" data-testid="testimonial-james">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100" 
                  alt="James's recovery story" 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-foreground">James K.</h4>
                  <p className="text-sm text-muted-foreground">18 Months Sober</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "The fact that my counselors had been in my shoes made all the difference. They knew exactly what I was going through and never judged me. Their belief in me helped me believe in myself again."
              </p>
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold"
              size="lg"
              data-testid="testimonials-cta"
            >
              Start Your Success Story
            </Button>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="approach-title">
              Our Evidence-Based Approach
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="approach-subtitle">
              We combine personal experience with professional expertise to create a comprehensive recovery program that addresses the whole person.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Group therapy session" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="approach-image"
              />
            </div>
            <div>
              <div className="space-y-8">
                <div className="flex items-start" data-testid="approach-step-1">
                  <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Assessment & Personalized Planning</h3>
                    <p className="text-muted-foreground">Comprehensive evaluation to understand individual needs, trauma history, and recovery goals.</p>
                  </div>
                </div>
                <div className="flex items-start" data-testid="approach-step-2">
                  <div className="bg-secondary text-secondary-foreground rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Integrated Treatment</h3>
                    <p className="text-muted-foreground">Simultaneous treatment of substance use disorders and mental health conditions using evidence-based practices.</p>
                  </div>
                </div>
                <div className="flex items-start" data-testid="approach-step-3">
                  <div className="bg-accent text-accent-foreground rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Community & Peer Support</h3>
                    <p className="text-muted-foreground">Building strong support networks through group therapy, peer mentorship, and community involvement.</p>
                  </div>
                </div>
                <div className="flex items-start" data-testid="approach-step-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Long-term Recovery Planning</h3>
                    <p className="text-muted-foreground">Comprehensive aftercare planning with ongoing support to maintain sobriety and prevent relapse.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="team-title">
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="team-subtitle">
              Our team combines personal recovery experience with professional training to provide authentic, compassionate care.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <Card className="p-8 text-center" data-testid="team-member-marcus">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                alt="Dr. Marcus Johnson" 
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-foreground mb-2">Dr. Marcus Johnson</h3>
              <p className="text-secondary font-medium mb-4">Clinical Director</p>
              <p className="text-muted-foreground mb-4">
                Licensed therapist with 15 years experience in addiction treatment. Personal recovery journey of 12 years.
              </p>
              <div className="flex justify-center space-x-3">
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">LCSW</div>
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">CADC</div>
              </div>
            </Card>

            {/* Team Member 2 */}
            <Card className="p-8 text-center" data-testid="team-member-michael">
              <img 
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                alt="Michael Thompson" 
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-foreground mb-2">Michael Thompson</h3>
              <p className="text-secondary font-medium mb-4">Lead Counselor</p>
              <p className="text-muted-foreground mb-4">
                Specializes in trauma-informed care and group therapy. 8 years in recovery, passionate about peer support.
              </p>
              <div className="flex justify-center space-x-3">
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">MA</div>
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">LCPC</div>
              </div>
            </Card>

            {/* Team Member 3 */}
            <Card className="p-8 text-center" data-testid="team-member-robert">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                alt="Robert Davis" 
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-foreground mb-2">Robert Davis</h3>
              <p className="text-secondary font-medium mb-4">Program Coordinator</p>
              <p className="text-muted-foreground mb-4">
                Expert in program development and family therapy. Focuses on building sustainable recovery communities.
              </p>
              <div className="flex justify-center space-x-3">
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">MSW</div>
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">CCS</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="resources-title">
              Resources for Recovery
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="resources-subtitle">
              Educational materials and support resources for individuals and families on the recovery journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6" data-testid="resource-guides">
              <div className="text-primary text-2xl mb-4">
                <ExternalLink className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Recovery Guides</h3>
              <p className="text-muted-foreground text-sm mb-4">Comprehensive guides covering addiction, recovery stages, and maintaining sobriety.</p>
              <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0">
                Download Guides →
              </Button>
            </Card>

            <Card className="p-6" data-testid="resource-family">
              <div className="text-primary text-2xl mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Family Support</h3>
              <p className="text-muted-foreground text-sm mb-4">Resources for families dealing with a loved one's addiction and recovery process.</p>
              <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0">
                Learn More →
              </Button>
            </Card>

            <Card className="p-6" data-testid="resource-events">
              <div className="text-primary text-2xl mb-4">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Events & Workshops</h3>
              <p className="text-muted-foreground text-sm mb-4">Regular community events, workshops, and support group meetings.</p>
              <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0">
                View Calendar →
              </Button>
            </Card>

            <Card className="p-6" data-testid="resource-hotline">
              <div className="text-primary text-2xl mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Crisis Hotline</h3>
              <p className="text-muted-foreground text-sm mb-4">24/7 crisis support and emergency intervention services.</p>
              <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0">
                <a href="tel:555-732-6837">Call Now →</a>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="contact-title">
              Take the First Step Today
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="contact-subtitle">
              Ready to start your recovery journey? Contact us for a confidential consultation. We're here to help you rebuild your life.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ContactForm />

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="contact-info-title">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start" data-testid="contact-address">
                    <div className="bg-primary/10 text-primary rounded-lg p-3 mr-4">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground">123 Recovery Lane<br />Hope City, HC 12345</p>
                    </div>
                  </div>
                  <div className="flex items-start" data-testid="contact-phone">
                    <div className="bg-primary/10 text-primary rounded-lg p-3 mr-4">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                      <p className="text-muted-foreground">(555) RECOVERY<br />(555) 732-6837</p>
                    </div>
                  </div>
                  <div className="flex items-start" data-testid="contact-email">
                    <div className="bg-primary/10 text-primary rounded-lg p-3 mr-4">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Email</h4>
                      <p className="text-muted-foreground">info@supportrecovery.com</p>
                    </div>
                  </div>
                  <div className="flex items-start" data-testid="contact-hours">
                    <div className="bg-primary/10 text-primary rounded-lg p-3 mr-4">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Hours</h4>
                      <p className="text-muted-foreground">Mon-Fri: 8AM-8PM<br />Sat-Sun: 10AM-4PM<br />24/7 Crisis Line Available</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="bg-destructive/10 border border-destructive/20 p-6" data-testid="crisis-support">
                <div className="flex items-center mb-4">
                  <AlertTriangle className="text-destructive w-5 h-5 mr-3" />
                  <h4 className="font-semibold text-destructive">Crisis Support</h4>
                </div>
                <p className="text-destructive/80 mb-4">
                  If you or someone you know is in immediate danger or having thoughts of self-harm, please reach out immediately:
                </p>
                <div className="space-y-2">
                  <p className="font-semibold text-destructive">24/7 Crisis Line: (555) 911-HELP</p>
                  <p className="text-destructive/80">National Suicide Prevention Lifeline: 988</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold mb-4" data-testid="footer-title">Support Recovery Consultants LLC</h3>
              <p className="text-background/80 mb-4" data-testid="footer-description">
                We've been on the long shots because that's what we were. Today, we help men rebuild their lives and restore hope through comprehensive addiction and mental health services.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-background/80">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-background transition-colors text-left" data-testid="footer-link-about">About Us</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-background transition-colors text-left" data-testid="footer-link-services">Services</button></li>
                <li><button onClick={() => scrollToSection('testimonials')} className="hover:text-background transition-colors text-left" data-testid="footer-link-testimonials">Success Stories</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-background transition-colors text-left" data-testid="footer-link-contact">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-background/80">
                <li><Button variant="link" className="text-background/80 hover:text-background transition-colors p-0 h-auto" data-testid="footer-link-guides">Recovery Guides</Button></li>
                <li><Button variant="link" className="text-background/80 hover:text-background transition-colors p-0 h-auto" data-testid="footer-link-family-support">Family Support</Button></li>
                <li><Button variant="link" className="text-background/80 hover:text-background transition-colors p-0 h-auto" data-testid="footer-link-crisis">Crisis Help</Button></li>
                <li><Button variant="link" className="text-background/80 hover:text-background transition-colors p-0 h-auto" data-testid="footer-link-events">Events</Button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
            <p data-testid="footer-copyright">&copy; 2024 Support Recovery Consultants LLC. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
