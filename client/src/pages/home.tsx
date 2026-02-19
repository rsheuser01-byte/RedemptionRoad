import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { 
  Users, 
  Heart, 
  Home as HomeIcon, 
  Calendar as CalendarIcon, 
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
    <div className="min-h-screen w-full min-w-0 overflow-x-hidden bg-background text-foreground font-sans antialiased">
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
                  className="text-foreground hover:text-primary transition-all duration-300 ease-out px-3 py-2 text-sm font-medium"
                  data-testid="nav-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="text-muted-foreground hover:text-primary transition-all duration-300 ease-out px-3 py-2 text-sm font-medium"
                  data-testid="nav-about"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="text-muted-foreground hover:text-primary transition-all duration-300 ease-out px-3 py-2 text-sm font-medium"
                  data-testid="nav-services"
                >
                  Services
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')} 
                  className="text-muted-foreground hover:text-primary transition-all duration-300 ease-out px-3 py-2 text-sm font-medium"
                  data-testid="nav-testimonials"
                >
                  Success Stories
                </button>
                <button 
                  onClick={() => scrollToSection('resources')} 
                  className="text-muted-foreground hover:text-primary transition-all duration-300 ease-out px-3 py-2 text-sm font-medium"
                  data-testid="nav-resources"
                >
                  Resources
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
                <button 
                  onClick={() => scrollToSection('resources')}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  data-testid="mobile-nav-resources"
                >
                  Resources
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
      <section id="home" className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15" 
             style={{backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"}} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6" data-testid="hero-title">
              We Bet on the Long Shot's...
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="hero-subtitle">
              Because that's what we were. Today, we help men struggling with substance use disorder and mental health rebuild their lives and restore hope.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-[1.02] active:scale-[0.98] px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-xl"
                size="lg"
                data-testid="hero-cta-primary"
              >
                Start Your Recovery Journey
              </Button>
              <Button 
                onClick={() => scrollToSection('about')}
                variant="outline"
                className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary hover:scale-[1.02] active:scale-[0.98] px-8 py-4 text-lg font-semibold shadow-lg transition-all duration-300 rounded-xl"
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
            <Card className="bg-muted/80 border-0 shadow-lg rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8 md:p-10">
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
            </div>
            <div className="relative">
              <img 
                src="/images/long-shots.png" 
                alt="Certificate of completion celebration - from long shots to life changers" 
                className="rounded-2xl shadow-xl w-full h-auto transition-transform duration-500 hover:scale-[1.02]"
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
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="service-substance-abuse">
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
            </div>

            {/* Service 2 */}
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="service-mental-health">
              <div className="text-primary text-3xl mb-4">
                <Heart className="w-8 h-8" />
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
            </div>

            {/* Service 3 */}
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="service-family-support">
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
            </div>

            {/* Service 4 */}
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="service-transitional-living">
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
            </div>

            {/* Service 5 */}
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="service-aftercare">
              <div className="text-primary text-3xl mb-4">
                <CalendarIcon className="w-8 h-8" />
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
            </div>

            {/* Service 6 */}
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="service-crisis-support">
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
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-lg transition-all duration-300" data-testid="testimonial-michael">
              <div className="mb-6">
                <h4 className="font-semibold text-foreground">Keyontay S.</h4>
                <p className="text-sm text-muted-foreground">2 Years Sober</p>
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
            </div>

            {/* Testimonial 2 */}
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-lg transition-all duration-300" data-testid="testimonial-david">
              <div className="mb-6">
                <h4 className="font-semibold text-foreground">Robert N.</h4>
                <p className="text-sm text-muted-foreground">2 Years Sober</p>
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
            </div>

            {/* Testimonial 3 */}
            <div>
            <Card className="p-8 rounded-2xl border-0 shadow-md hover:shadow-lg transition-all duration-300" data-testid="testimonial-james">
              <div className="mb-6">
                <h4 className="font-semibold text-foreground">Monteollo M.</h4>
                <p className="text-sm text-muted-foreground">18 Months Sober</p>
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
          </div>

          <div className="text-center mt-12">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-xl"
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
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Roadmap to recovery"
                className="rounded-2xl shadow-xl w-full h-auto transition-transform duration-500 hover:scale-[1.02]"
                data-testid="approach-image"
              />
            </div>
            <div>
              <div className="space-y-8">
                <div className="flex items-start group" data-testid="approach-step-1">
                  <div className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Assessment & Personalized Planning</h3>
                    <p className="text-muted-foreground">Comprehensive evaluation to understand individual needs, trauma history, and recovery goals.</p>
                  </div>
                </div>
                <div className="flex items-start group" data-testid="approach-step-2">
                  <div className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Integrated Treatment</h3>
                    <p className="text-muted-foreground">Simultaneous treatment of substance use disorders and mental health conditions using evidence-based practices.</p>
                  </div>
                </div>
                <div className="flex items-start group" data-testid="approach-step-3">
                  <div className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Community & Peer Support</h3>
                    <p className="text-muted-foreground">Building strong support networks through group therapy, peer mentorship, and community involvement.</p>
                  </div>
                </div>
                <div className="flex items-start group" data-testid="approach-step-4">
                  <div className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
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
              Our team brings lived experience with incarceration and recovery alongside professional credentials—because the best guides are those who have walked the path themselves.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* George - Founder */}
            <div>
            <Card className="p-8 text-center rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="team-member-george">
              <img 
                src="/images/george.png" 
                alt="George Clemons" 
                className="w-40 h-40 rounded-full object-cover object-top mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-foreground mb-2">George Clemons</h3>
              <p className="text-secondary font-medium mb-4">Founder, Support Recovery Consultants LLC</p>
              <p className="text-muted-foreground mb-4">
                George brings a powerful perspective forged through lived experience. Having walked the path of incarceration and redemption himself, he founded Support Recovery Consultants to ensure no one has to navigate recovery alone. His journey from behind bars to building a thriving practice fuels his unwavering commitment to helping others find hope, healing, and a second chance at life.
              </p>
              <div className="flex justify-center flex-wrap gap-2">
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">APSS</div>
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">CSA</div>
              </div>
            </Card>
            </div>

            {/* Josh */}
            <div>
            <Card className="p-8 text-center rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="team-member-josh">
              <img 
                src="/images/josh.png" 
                alt="Josh Vogler" 
                className="w-40 h-40 rounded-full object-cover object-top mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-foreground mb-2">Josh Vogler</h3>
              <p className="text-secondary font-medium mb-4">Support Recovery Consultants LLC</p>
              <p className="text-muted-foreground mb-4">
                Josh understands the challenges of reentry and recovery from the inside out. His own experience with incarceration ignited a passion to guide others through the same transformation. Today, he dedicates his life to peer support and advocacy, using his credentials and lived wisdom to help individuals and families rebuild after addiction and incarceration.
              </p>
              <div className="flex justify-center flex-wrap gap-2">
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">APSS</div>
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">CSA</div>
              </div>
            </Card>
            </div>

            {/* Shelton - Trusted Partner */}
            <div>
            <Card className="p-8 text-center rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="team-member-shelton">
              <img 
                src="/images/shelton.png" 
                alt="Shelton McElroy" 
                className="w-40 h-40 rounded-full object-cover object-top mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-foreground mb-2">Shelton McElroy</h3>
              <p className="text-secondary font-medium mb-4">Founder, Story Group and Associates · Trusted Partner</p>
              <p className="text-muted-foreground mb-4">
                Shelton founded Story Group and Associates as a trusted partner of Support Recovery, bringing clinical expertise rooted in personal redemption. His journey through incarceration led him to earn a master&apos;s in Social Work and become a Licensed Professional Counselor Associate. He now devotes his life to helping others rewrite their stories—combining professional training with the deep empathy that only lived experience can provide.
              </p>
              <div className="flex justify-center flex-wrap gap-2">
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">LPCA</div>
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">MSW</div>
              </div>
            </Card>
            </div>

            {/* Schnetta */}
            <div>
            <Card className="p-8 text-center rounded-2xl border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300" data-testid="team-member-schnetta">
              <img 
                src="/images/schnetta.png" 
                alt="Schnetta Segers" 
                className="w-40 h-40 rounded-full object-cover object-top mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-foreground mb-2">Schnetta Segers</h3>
              <p className="text-secondary font-medium mb-4">Support Recovery Consultants LLC</p>
              <p className="text-muted-foreground mb-4">
                Schnetta brings compassionate clinical expertise to the team as a Licensed Professional Counselor Associate. Her own journey through recovery fuels her dedication to mental health support, helping individuals and families navigate their healing with both professional training and the deep empathy that lived experience provides.
              </p>
              <div className="flex justify-center flex-wrap gap-2">
                <div className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">LPCA</div>
              </div>
            </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 bg-muted">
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
            <div>
            <Card className="p-6 rounded-2xl border-0 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300" data-testid="resource-guides">
              <div className="text-primary text-2xl mb-4">
                <ExternalLink className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Recovery Guides</h3>
              <p className="text-muted-foreground text-sm mb-4">Comprehensive guides covering addiction, recovery stages, and maintaining sobriety.</p>
              <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0 transition-colors duration-300" asChild>
                <a href="https://www.aaonlinemeeting.net/aa-pamphlets.html" target="_blank" rel="noopener noreferrer">
                  Download Guides →
                </a>
              </Button>
            </Card>
            </div>

            <div>
            <Card className="p-6 rounded-2xl border-0 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300" data-testid="resource-family">
              <div className="text-primary text-2xl mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Family Support</h3>
              <p className="text-muted-foreground text-sm mb-4">Resources for families dealing with a loved one's addiction and recovery process.</p>
              <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0 transition-colors duration-300" asChild>
                <a href="https://al-anon.org/" target="_blank" rel="noopener noreferrer">
                  Learn More →
                </a>
              </Button>
            </Card>
            </div>

            <div>
            <Card className="p-6 rounded-2xl border-0 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300" data-testid="resource-events">
              <div className="text-primary text-2xl mb-4">
                <CalendarIcon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Events & Workshops</h3>
              <p className="text-muted-foreground text-sm mb-4">Regular community events, workshops, and support group meetings.</p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0 transition-colors duration-300">
                    View Calendar →
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Event Calendar</DialogTitle>
                  </DialogHeader>
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    <CalendarComponent
                      mode="single"
                      modifiers={{
                        friday: (date) => date.getDay() === 5,
                      }}
                      modifiersClassNames={{
                        friday: "bg-primary/20 text-primary font-semibold ring-2 ring-primary/50",
                      }}
                    />
                    <div className="flex flex-col items-center gap-4 flex-1 min-w-0 w-full">
                      <img
                        src="/images/aa-logo.png"
                        alt="Alcoholics Anonymous"
                        className="w-36 h-auto shrink-0 object-contain"
                      />
                      <div className="rounded-lg border bg-muted/50 p-4 w-full">
                        <h4 className="font-semibold text-foreground mb-2">Certain Steps Meeting</h4>
                        <p className="text-muted-foreground text-sm">
                          Every Friday night
                        </p>
                        <p className="text-muted-foreground text-sm">
                          8:00 PM – 9:00 PM
                        </p>
                        <p className="text-muted-foreground text-sm font-medium mt-2">
                          LRCC
                        </p>
                        <p className="text-muted-foreground text-sm">
                          1710 S 5th St
                        </p>
                      </div>
                    </div>
                  </div>
                  <a
                    href="https://loukyaa.org/meetings/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-sm text-primary hover:text-primary/80 hover:underline pt-2 border-t"
                  >
                    Find more meetings in Louisville →
                  </a>
                </DialogContent>
              </Dialog>
            </Card>
            </div>

            <div>
            <Card className="p-6 rounded-2xl border-0 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300" data-testid="resource-hotline">
              <div className="text-primary text-2xl mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Crisis Hotline</h3>
              <p className="text-muted-foreground text-sm mb-4">24/7 crisis support and emergency intervention services.</p>
              <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium p-0 transition-colors duration-300">
                <a href="tel:502-345-0442">Call Now →</a>
              </Button>
            </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="contact-title">
              Take the First Step Today
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="contact-subtitle">
              Ready to start your recovery journey? Contact us for a confidential consultation. We're here to help you rebuild your life.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 min-w-0">
            {/* Contact Form */}
            <div className="min-w-0">
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="space-y-8 min-w-0">
              <Card className="p-8 rounded-2xl border-0 shadow-md">
                <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="contact-info-title">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start" data-testid="contact-address">
                    <div className="bg-primary/10 text-primary rounded-lg p-3 mr-4">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground">410 W. Chestnut St Suite 524<br />Louisville, KY 40202</p>
                    </div>
                  </div>
                  <div className="flex items-start" data-testid="contact-phone">
                    <a
                      href="tel:5023450442"
                      className="group relative flex items-center gap-3 rounded-xl p-4 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 animate-phone-glow hover:animate-none"
                      aria-label="Call (502) 345-0442"
                    >
                      <Phone className="w-5 h-5 shrink-0" />
                      <div className="text-left">
                        <h4 className="font-semibold text-foreground group-hover:text-primary-foreground mb-0.5">Call Now</h4>
                        <p className="text-muted-foreground group-hover:text-primary-foreground text-sm">(502) 345-0442</p>
                      </div>
                    </a>
                  </div>
                  <div className="flex items-start" data-testid="contact-email">
                    <div className="bg-primary/10 text-primary rounded-lg p-3 mr-4">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Email</h4>
                      <a href="mailto:george.recoveryconsultants@gmail.com" className="text-muted-foreground hover:text-primary transition-colors break-all">george.recoveryconsultants@gmail.com</a>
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
                  <a href="tel:5023450442" className="block font-semibold text-destructive hover:underline">24/7 Crisis Line: (502) 345-0442</a>
                  <a href="tel:988" className="block font-semibold text-destructive hover:underline">National Suicide Prevention Lifeline: 988</a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
          <div className="grid md:grid-cols-4 gap-8 min-w-0">
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold mb-4" data-testid="footer-title">Support Recovery Consultants LLC</h3>
              <p className="text-background/80 mb-4" data-testid="footer-description">
                We bet on the long shots because that's what we were. Today, we help men rebuild their lives and restore hope through comprehensive addiction and mental health services.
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
                <li><Button variant="link" className="text-background/80 hover:text-background transition-colors p-0 h-auto" asChild data-testid="footer-link-guides"><a href="https://www.aaonlinemeeting.net/aa-pamphlets.html" target="_blank" rel="noopener noreferrer">Recovery Guides</a></Button></li>
                <li><Button variant="link" className="text-background/80 hover:text-background transition-colors p-0 h-auto" asChild data-testid="footer-link-family-support"><a href="https://al-anon.org/" target="_blank" rel="noopener noreferrer">Family Support</a></Button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-background transition-colors text-left text-background/80" data-testid="footer-link-crisis">Crisis Help</button></li>
                <li><button onClick={() => scrollToSection('resources')} className="hover:text-background transition-colors text-left text-background/80" data-testid="footer-link-events">Events</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
            <p data-testid="footer-copyright" className="break-words">&copy; 2024 Support Recovery Consultants LLC. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
