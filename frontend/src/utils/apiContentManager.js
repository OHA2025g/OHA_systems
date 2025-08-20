// API-based content management utilities
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';
const API_BASE = `${BACKEND_URL}/api`;

// Helper function to handle API responses
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Helper function to make API calls
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
};

// Page Content Management
export const getPageContent = async (page) => {
  try {
    const data = await apiCall(`/pages/${page}`);
    return data.content || {};
  } catch (error) {
    console.error(`Error fetching page content for ${page}:`, error);
    return {};
  }
};

export const updatePageContent = async (page, content) => {
  try {
    await apiCall(`/pages/${page}`, {
      method: 'PUT',
      body: JSON.stringify(content),
    });
    return content;
  } catch (error) {
    console.error(`Error updating page content for ${page}:`, error);
    throw error;
  }
};

// Contact Info Management
export const getContactInfo = async () => {
  try {
    return await apiCall('/contact');
  } catch (error) {
    console.error('Error fetching contact info:', error);
    return {};
  }
};

export const updateContactInfo = async (contactData) => {
  try {
    await apiCall('/contact', {
      method: 'PUT',
      body: JSON.stringify(contactData),
    });
    return contactData;
  } catch (error) {
    console.error('Error updating contact info:', error);
    throw error;
  }
};

// Services CRUD
export const getServices = async () => {
  try {
    return await apiCall('/services');
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
};

export const addService = async (service) => {
  try {
    return await apiCall('/services', {
      method: 'POST',
      body: JSON.stringify(service),
    });
  } catch (error) {
    console.error('Error adding service:', error);
    throw error;
  }
};

export const updateService = async (id, updates) => {
  try {
    await apiCall(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return { id, ...updates };
  } catch (error) {
    console.error('Error updating service:', error);
    throw error;
  }
};

export const deleteService = async (id) => {
  try {
    await apiCall(`/services/${id}`, {
      method: 'DELETE',
    });
    return true;
  } catch (error) {
    console.error('Error deleting service:', error);
    throw error;
  }
};

// Values CRUD
export const getValues = async () => {
  try {
    return await apiCall('/values');
  } catch (error) {
    console.error('Error fetching values:', error);
    return [];
  }
};

export const addValue = async (value) => {
  try {
    return await apiCall('/values', {
      method: 'POST',
      body: JSON.stringify(value),
    });
  } catch (error) {
    console.error('Error adding value:', error);
    throw error;
  }
};

export const updateValue = async (id, updates) => {
  try {
    await apiCall(`/values/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return { id, ...updates };
  } catch (error) {
    console.error('Error updating value:', error);
    throw error;
  }
};

export const deleteValue = async (id) => {
  try {
    await apiCall(`/values/${id}`, {
      method: 'DELETE',
    });
    return true;
  } catch (error) {
    console.error('Error deleting value:', error);
    throw error;
  }
};

// Team CRUD
export const getTeamMembers = async () => {
  try {
    return await apiCall('/team');
  } catch (error) {
    console.error('Error fetching team members:', error);
    return [];
  }
};

export const addTeamMember = async (member) => {
  try {
    return await apiCall('/team', {
      method: 'POST',
      body: JSON.stringify(member),
    });
  } catch (error) {
    console.error('Error adding team member:', error);
    throw error;
  }
};

export const updateTeamMember = async (id, updates) => {
  try {
    await apiCall(`/team/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return { id, ...updates };
  } catch (error) {
    console.error('Error updating team member:', error);
    throw error;
  }
};

export const deleteTeamMember = async (id) => {
  try {
    await apiCall(`/team/${id}`, {
      method: 'DELETE',
    });
    return true;
  } catch (error) {
    console.error('Error deleting team member:', error);
    throw error;
  }
};

// Journey CRUD
export const getJourneyMilestones = async () => {
  try {
    return await apiCall('/journey');
  } catch (error) {
    console.error('Error fetching journey milestones:', error);
    return [];
  }
};

export const addJourneyMilestone = async (milestone) => {
  try {
    return await apiCall('/journey', {
      method: 'POST',
      body: JSON.stringify(milestone),
    });
  } catch (error) {
    console.error('Error adding journey milestone:', error);
    throw error;
  }
};

export const updateJourneyMilestone = async (id, updates) => {
  try {
    await apiCall(`/journey/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return { id, ...updates };
  } catch (error) {
    console.error('Error updating journey milestone:', error);
    throw error;
  }
};

export const deleteJourneyMilestone = async (id) => {
  try {
    await apiCall(`/journey/${id}`, {
      method: 'DELETE',
    });
    return true;
  } catch (error) {
    console.error('Error deleting journey milestone:', error);
    throw error;
  }
};

// Case Studies CRUD
export const getCaseStudies = async () => {
  try {
    return await apiCall('/case-studies');
  } catch (error) {
    console.error('Error fetching case studies:', error);
    return [];
  }
};

export const addCaseStudy = async (caseStudy) => {
  try {
    return await apiCall('/case-studies', {
      method: 'POST',
      body: JSON.stringify(caseStudy),
    });
  } catch (error) {
    console.error('Error adding case study:', error);
    throw error;
  }
};

export const updateCaseStudy = async (id, updates) => {
  try {
    await apiCall(`/case-studies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return { id, ...updates };
  } catch (error) {
    console.error('Error updating case study:', error);
    throw error;
  }
};

export const deleteCaseStudy = async (id) => {
  try {
    await apiCall(`/case-studies/${id}`, {
      method: 'DELETE',
    });
    return true;
  } catch (error) {
    console.error('Error deleting case study:', error);
    throw error;
  }
};

// Blog Posts CRUD
export const getBlogPosts = async () => {
  try {
    return await apiCall('/blog');
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
};

export const addBlogPost = async (blogPost) => {
  try {
    return await apiCall('/blog', {
      method: 'POST',
      body: JSON.stringify(blogPost),
    });
  } catch (error) {
    console.error('Error adding blog post:', error);
    throw error;
  }
};

export const updateBlogPost = async (id, updates) => {
  try {
    await apiCall(`/blog/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return { id, ...updates };
  } catch (error) {
    console.error('Error updating blog post:', error);
    throw error;
  }
};

export const deleteBlogPost = async (id) => {
  try {
    await apiCall(`/blog/${id}`, {
      method: 'DELETE',
    });
    return true;
  } catch (error) {
    console.error('Error deleting blog post:', error);
    throw error;
  }
};

// Database Management (for admin panel)
export const getDatabaseOverview = async () => {
  try {
    return await apiCall('/database/overview');
  } catch (error) {
    console.error('Error fetching database overview:', error);
    return {};
  }
};

export const getCollectionData = async (collection, limit = 100) => {
  try {
    return await apiCall(`/database/${collection}?limit=${limit}`);
  } catch (error) {
    console.error(`Error fetching collection data for ${collection}:`, error);
    return { collection, data: [], count: 0 };
  }
};

// Default content fallbacks (for when API calls fail)
export const getDefaultPageContent = (page) => {
  const defaultContent = {
    home: {
      heroTitle: 'Transform Your Business with AI-Powered Solutions',
      heroSubtitle: 'We help small businesses and startups leverage cutting-edge Agentic AI technology to automate processes, boost efficiency, and drive unprecedented growth.',
      ctaText: 'Start Your AI Journey',
      featuresTitle: 'Why Choose Our AI Solutions?',
      featuresSubtitle: 'Comprehensive technology solutions designed for the modern business landscape.',
      statsTitle: 'Proven Results',
      statsSubtitle: 'Numbers that speak to our commitment to excellence.',
      testimonialsTitle: 'Client',
      testimonialsSubtitle: 'Hear from business leaders who have transformed their operations with our solutions.',
      ctaTitle: 'Ready to Transform Your Business?',
      ctaSubtitle: 'Join the ranks of successful businesses that have revolutionized their operations with our AI-powered solutions and strategic consulting.',
      ctaButtonText: 'Start Your Free Consultation'
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive solutions designed to transform your business through innovative technology and strategic consulting.',
      processTitle: 'Our Process',
      processSubtitle: 'A proven methodology that ensures successful outcomes for every project.',
      additionalTitle: 'Additional Services',
      additionalSubtitle: 'Complementary services to maximize your success and ensure comprehensive support.',
      ctaTitle: 'Ready to Get Started?',
      ctaSubtitle: 'Let\'s discuss how our services can transform your business and drive unprecedented growth.',
      ctaButtonText: 'Get Free Basic Consultation'
    },
    about: {
      title: 'About OHA System',
      subtitle: 'We are passionate technologists and strategists dedicated to empowering small businesses and startups with the transformative power of AI and strategic consulting.',
      missionTitle: 'Our Mission',
      mission: 'To democratize access to cutting-edge AI technology and strategic consulting, enabling small businesses and startups to compete and thrive in the digital economy.',
      missionDescription: 'We believe that every business, regardless of size, deserves access to the same transformative technologies that drive success for industry giants. Our mission is to level the playing field through innovative AI solutions and strategic guidance.',
      visionTitle: 'Our Vision',
      vision: 'To be the leading force in business transformation, where AI and human expertise combine to create unprecedented value and growth opportunities.',
      valuesTitle: 'Our Values',
      valuesSubtitle: 'These core values guide every decision we make and every solution we deliver.',
      teamTitle: 'Meet Our Team',
      teamSubtitle: 'Experienced professionals passionate about leveraging technology to drive business success.',
      journeyTitle: 'Our Journey',
      journeySubtitle: 'Key milestones that have shaped our company and the value we deliver to clients.',
      ctaTitle: 'Join Our Success Story',
      ctaSubtitle: 'Ready to transform your business with our expertise? Let\'s start the conversation.',
      ctaButtonText: 'Get Free Basic Consultation'
    },
    caseStudies: {
      title: 'Case Studies',
      subtitle: 'Real success stories showcasing how our AI solutions and strategic consulting have transformed businesses across industries.',
      impactTitle: 'Industry Impact',
      impactSubtitle: 'Our proven track record across diverse industries demonstrates the versatility and effectiveness of our solutions.',
      storiesTitle: 'Success Stories',
      storiesSubtitle: 'Discover how we\'ve helped businesses achieve remarkable transformations and measurable results.',
      frameworkTitle: 'Our Success Framework',
      frameworkSubtitle: 'The proven methodology behind every successful transformation.',
      ctaTitle: 'Ready to Write Your Success Story?',
      ctaSubtitle: 'Join the ranks of businesses that have achieved extraordinary results with our solutions.',
      ctaButtonText: 'Get Free Basic Consultation'
    },
    blog: {
      title: 'OHA System Blog',
      subtitle: 'Insights, strategies, and best practices for leveraging AI and technology to transform your business operations and drive growth.',
      featuredTitle: 'Featured Article',
      newsletterTitle: 'Stay Updated with Our Latest Insights',
      newsletterSubtitle: 'Get exclusive content, industry insights, and practical tips delivered directly to your inbox.',
      newsletterButtonText: 'Subscribe',
      newsletterDisclaimer: 'No spam, unsubscribe at any time. We respect your privacy.'
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Ready to transform your business? Let\'s start the conversation about how our AI solutions can drive your success.',
      contactTitle: 'Get in Touch',
      contactSubtitle: 'Multiple ways to reach us - choose what works best for you.',
      formTitle: 'Get Your Free Basic Consultation',
      formSubtitle: 'Fill out the form below and we\'ll get back to you within 24 hours to discuss how we can help transform your business.',
      whyChooseTitle: 'Why Choose OHA System?',
      nextStepsTitle: 'What Happens Next?'
    }
  };
  
  return defaultContent[page] || {};
};

export const getDefaultContactInfo = () => ({
  email: 'contact@ohasystem.com',
  phone: '+1 (555) 123-4567',
  address: 'San Francisco, CA',
  businessHours: 'Mon-Fri: 9AM-6PM PST',
  socialMedia: {
    twitter: 'https://twitter.com/ohasystem',
    linkedin: 'https://linkedin.com/company/ohasystem',
    facebook: 'https://facebook.com/ohasystem',
    instagram: 'https://instagram.com/ohasystem'
  }
});