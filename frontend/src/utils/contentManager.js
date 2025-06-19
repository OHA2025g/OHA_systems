// Frontend content management utilities
export const PAGES_STORAGE_KEY = 'oha_pages_data';
export const CONTACT_STORAGE_KEY = 'oha_contact_data';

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

// Default content fallbacks
const getDefaultPageContent = (page) => {
  const defaults = {
    home: {
      heroTitle: 'Transform Your Business with Agentic AI Solutions',
      heroSubtitle: 'Empowering small businesses and startups with cutting-edge AI technology, strategic consulting, and innovative solutions that drive unprecedented growth.',
      ctaText: 'Get Free Basic Consultation'
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive solutions designed to transform your business through innovative technology and strategic consulting.'
    },
    about: {
      title: 'About OHA System',
      subtitle: 'We are passionate technologists and strategists dedicated to empowering small businesses and startups with the transformative power of AI and strategic consulting.',
      mission: 'To democratize access to cutting-edge AI technology and strategic consulting, enabling small businesses and startups to compete and thrive in the digital economy.'
    },
    caseStudies: {
      title: 'Case Studies',
      subtitle: 'Real success stories showcasing how our AI solutions and strategic consulting have transformed businesses across industries.'
    },
    blog: {
      title: 'OHA System Blog',
      subtitle: 'Insights, strategies, and best practices for leveraging AI and technology to transform your business operations and drive growth.'
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Ready to transform your business? Let\'s start the conversation about how our AI solutions can drive your success.'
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