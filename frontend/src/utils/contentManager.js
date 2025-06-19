// Frontend content management utilities
export const PAGES_STORAGE_KEY = 'oha_pages_data';
export const CONTACT_STORAGE_KEY = 'oha_contact_data';
export const SERVICES_STORAGE_KEY = 'oha_services_data';
export const VALUES_STORAGE_KEY = 'oha_values_data';
export const TEAM_STORAGE_KEY = 'oha_team_data';
export const JOURNEY_STORAGE_KEY = 'oha_journey_data';
export const CASE_STUDIES_STORAGE_KEY = 'oha_case_studies_data';
export const BLOG_POSTS_STORAGE_KEY = 'oha_blog_posts_data';
export const SERVICES_STORAGE_KEY = 'oha_services_data';
export const VALUES_STORAGE_KEY = 'oha_values_data';
export const TEAM_STORAGE_KEY = 'oha_team_data';
export const JOURNEY_STORAGE_KEY = 'oha_journey_data';
export const CASE_STUDIES_STORAGE_KEY = 'oha_case_studies_data';
export const BLOG_POSTS_STORAGE_KEY = 'oha_blog_posts_data';

// Get page content from localStorage
export const getPageContent = (page) => {
  try {
    const pagesData = JSON.parse(localStorage.getItem(PAGES_STORAGE_KEY) || '{}');
    return pagesData[page] || getDefaultPageContent(page);
  } catch (error) {
    return getDefaultPageContent(page);
  }
};

// Get contact data from localStorage
export const getContactInfo = () => {
  try {
    const contactData = JSON.parse(localStorage.getItem(CONTACT_STORAGE_KEY) || '{}');
    return contactData.email ? contactData : getDefaultContactInfo();
  } catch (error) {
    return getDefaultContactInfo();
  }
};

// Update page content in localStorage
export const updatePageContent = (page, content) => {
  try {
    const pagesData = JSON.parse(localStorage.getItem(PAGES_STORAGE_KEY) || '{}');
    pagesData[page] = { ...pagesData[page], ...content, lastUpdated: new Date().toISOString() };
    localStorage.setItem(PAGES_STORAGE_KEY, JSON.stringify(pagesData));
    return pagesData[page];
  } catch (error) {
    console.error('Error updating page content:', error);
    return null;
  }
};

// Update contact information in localStorage
export const updateContactInfo = (contactData) => {
  try {
    const updatedData = { ...contactData, lastUpdated: new Date().toISOString() };
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(updatedData));
    return updatedData;
  } catch (error) {
    console.error('Error updating contact info:', error);
    return null;
  }
};

// Default content fallbacks with comprehensive page content
const getDefaultPageContent = (page) => {
  const defaults = {
    home: {
      // Hero Section
      heroTitle: 'Transform Your Business with Agentic AI Solutions',
      heroSubtitle: 'Empowering small businesses and startups with cutting-edge AI technology, strategic consulting, and innovative solutions that drive unprecedented growth.',
      ctaText: 'Get Free Basic Consultation',
      
      // Features Section
      featuresTitle: 'Our Core Services',
      featuresSubtitle: 'We deliver comprehensive solutions that combine cutting-edge technology with strategic business insights to drive measurable results.',
      
      // Stats Section
      statsTitle: 'Results That Speak',
      statsSubtitle: 'Our track record of success demonstrates the transformative power of our solutions.',
      
      // Testimonials Section
      testimonialsTitle: 'Client Success Stories',
      testimonialsSubtitle: 'Hear from business leaders who have transformed their operations with our solutions.',
      
      // CTA Section
      ctaTitle: 'Ready to Transform Your Business?',
      ctaSubtitle: 'Join the ranks of successful businesses that have revolutionized their operations with our AI-powered solutions and strategic consulting.',
      ctaButtonText: 'Start Your Free Consultation'
    },
    
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive solutions designed to transform your business through innovative technology and strategic consulting.',
      
      // Process Section
      processTitle: 'Our Process',
      processSubtitle: 'A proven methodology that ensures successful outcomes for every project.',
      
      // Additional Services
      additionalTitle: 'Additional Services',
      additionalSubtitle: 'Complementary services to maximize your success and ensure comprehensive support.',
      
      // CTA Section
      ctaTitle: 'Ready to Get Started?',
      ctaSubtitle: 'Let\'s discuss how our services can transform your business and drive unprecedented growth.',
      ctaButtonText: 'Get Free Basic Consultation'
    },
    
    about: {
      title: 'About OHA System',
      subtitle: 'We are passionate technologists and strategists dedicated to empowering small businesses and startups with the transformative power of AI and strategic consulting.',
      
      // Mission & Vision
      missionTitle: 'Our Mission',
      mission: 'To democratize access to cutting-edge AI technology and strategic consulting, enabling small businesses and startups to compete and thrive in the digital economy.',
      missionDescription: 'We believe that every business, regardless of size, deserves access to the same transformative technologies that drive success for industry giants. Our mission is to level the playing field through innovative AI solutions and strategic guidance.',
      
      visionTitle: 'Our Vision',
      vision: 'To be the leading force in business transformation, where AI and human expertise combine to create unprecedented value and growth opportunities.',
      
      // Values Section
      valuesTitle: 'Our Values',
      valuesSubtitle: 'These core values guide every decision we make and every solution we deliver.',
      
      // Team Section
      teamTitle: 'Meet Our Team',
      teamSubtitle: 'Experienced professionals passionate about leveraging technology to drive business success.',
      
      // Journey Section
      journeyTitle: 'Our Journey',
      journeySubtitle: 'Key milestones that have shaped our company and the value we deliver to clients.',
      
      // CTA Section
      ctaTitle: 'Join Our Success Story',
      ctaSubtitle: 'Ready to transform your business with our expertise? Let\'s start the conversation.',
      ctaButtonText: 'Get Free Basic Consultation'
    },
    
    caseStudies: {
      title: 'Case Studies',
      subtitle: 'Real success stories showcasing how our AI solutions and strategic consulting have transformed businesses across industries.',
      
      // Impact Section
      impactTitle: 'Industry Impact',
      impactSubtitle: 'Our proven track record across diverse industries demonstrates the versatility and effectiveness of our solutions.',
      
      // Success Stories
      storiesTitle: 'Success Stories',
      storiesSubtitle: 'Discover how we\'ve helped businesses achieve remarkable transformations and measurable results.',
      
      // Framework Section
      frameworkTitle: 'Our Success Framework',
      frameworkSubtitle: 'The proven methodology behind every successful transformation.',
      
      // CTA Section
      ctaTitle: 'Ready to Write Your Success Story?',
      ctaSubtitle: 'Join the ranks of businesses that have achieved extraordinary results with our solutions.',
      ctaButtonText: 'Get Free Basic Consultation'
    },
    
    blog: {
      title: 'OHA System Blog',
      subtitle: 'Insights, strategies, and best practices for leveraging AI and technology to transform your business operations and drive growth.',
      
      // Featured Section
      featuredTitle: 'Featured Article',
      
      // Newsletter Section
      newsletterTitle: 'Stay Updated with Our Latest Insights',
      newsletterSubtitle: 'Get exclusive content, industry insights, and practical tips delivered directly to your inbox.',
      newsletterButtonText: 'Subscribe',
      newsletterDisclaimer: 'No spam, unsubscribe at any time. We respect your privacy.'
    },
    
    contact: {
      title: 'Contact Us',
      subtitle: 'Ready to transform your business? Let\'s start the conversation about how our AI solutions can drive your success.',
      
      // Contact Section
      contactTitle: 'Get in Touch',
      contactSubtitle: 'Multiple ways to reach us - choose what works best for you.',
      
      // Form Section
      formTitle: 'Get Your Free Basic Consultation',
      formSubtitle: 'Fill out the form below and we\'ll get back to you within 24 hours to discuss how we can help transform your business.',
      
      // Why Choose Section
      whyChooseTitle: 'Why Choose OHA System?',
      
      // Next Steps Section
      nextStepsTitle: 'What Happens Next?'
    }
  };
  
  return defaults[page] || {};
};

const getDefaultContactInfo = () => {
  return {
    email: 'contact@ohasystem.com',
    phone: '+1 (555) 123-4567',
    address: 'San Francisco, CA',
    businessHours: 'Mon-Fri: 9AM-6PM PST',
    socialMedia: {
      linkedin: '#',
      twitter: '#',
      facebook: '#'
    }
  };
};

// Initialize admin data if not exists (for frontend compatibility)
export const initializeContentData = () => {
  // Initialize contact details if not exists
  if (!localStorage.getItem(CONTACT_STORAGE_KEY)) {
    const contactData = getDefaultContactInfo();
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(contactData));
  }

  // Initialize page data if not exists
  if (!localStorage.getItem(PAGES_STORAGE_KEY)) {
    const pagesData = {
      home: getDefaultPageContent('home'),
      services: getDefaultPageContent('services'),
      about: getDefaultPageContent('about'),
      caseStudies: getDefaultPageContent('caseStudies'),
      blog: getDefaultPageContent('blog'),
      contact: getDefaultPageContent('contact')
    };
    localStorage.setItem(PAGES_STORAGE_KEY, JSON.stringify(pagesData));
  }
};

// Initialize on import
initializeContentData();