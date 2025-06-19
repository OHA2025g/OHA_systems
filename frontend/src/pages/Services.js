import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Shield, Target, ArrowRight, Check, Zap, Users, TrendingUp } from 'lucide-react';
import { getPageContent } from '../utils/contentManager';

const Services = () => {
  const [pageContent, setPageContent] = useState({});

  useEffect(() => {
    const content = getPageContent('services');
    setPageContent(content);
  }, []);
  const services = [
    {
      icon: Brain,
      title: 'Agentic AI Solutions',
      description: 'Implement autonomous AI agents that revolutionize your business processes.',
      features: [
        'Custom AI Agent Development',
        'Process Automation',
        'Intelligent Decision Making',
        'Real-time Analytics',
        '24/7 AI Support Systems'
      ],
      price: 'Starting at $15,000',
      popular: true
    },
    {
      icon: Shield,
      title: 'IT Consulting',
      description: 'Comprehensive technology strategy and infrastructure modernization.',
      features: [
        'Technology Assessment',
        'Infrastructure Planning',
        'Security Implementation',
        'Cloud Migration',
        'System Integration'
      ],
      price: 'Starting at $5,000',
      popular: false
    },
    {
      icon: Target,
      title: 'Business Strategy',
      description: 'Data-driven strategic planning for accelerated growth and efficiency.',
      features: [
        'Strategic Planning',
        'Market Analysis',
        'Performance Optimization',
        'Growth Strategy',
        'ROI Maximization'
      ],
      price: 'Starting at $8,000',
      popular: false
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Analysis',
      description: 'We dive deep into your business to understand challenges, goals, and opportunities.'
    },
    {
      step: '02',
      title: 'Strategy Development',
      description: 'Create a customized roadmap that aligns with your business objectives and timeline.'
    },
    {
      step: '03',
      title: 'Implementation',
      description: 'Execute the strategy with precision, ensuring seamless integration and minimal disruption.'
    },
    {
      step: '04',
      title: 'Optimization & Support',
      description: 'Continuous monitoring, optimization, and support to maximize long-term success.'
    }
  ];

  const additionalServices = [
    {
      icon: Zap,
      title: 'Digital Transformation',
      description: 'Complete digital overhaul to modernize your business operations and customer experience.'
    },
    {
      icon: Users,
      title: 'Team Training',
      description: 'Comprehensive training programs to ensure your team maximizes the potential of new systems.'
    },
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Advanced analytics and reporting to track performance and identify growth opportunities.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 102, 255, 0.9), rgba(0, 51, 153, 0.9)), url('https://images.pexels.com/photos/7616608/pexels-photo-7616608.jpeg?w=1920&h=1080&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {pageContent.title || 'Our'} <span className="text-indigo-200">Services</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed text-indigo-100">
              {pageContent.subtitle || 'Comprehensive solutions designed to transform your business through innovative technology and strategic consulting.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Choose Your <span className="text-gradient">Solution</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Select the service that best fits your business needs and goals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className={`relative bg-white p-8 rounded-2xl shadow-premium hover:shadow-glow transition-all duration-300 ${
                  service.popular ? 'ring-2 ring-blue-800' : ''
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="gradient-background text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="gradient-background w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <service.icon size={32} className="text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <Check size={20} className="text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="text-3xl font-bold text-gray-900 mb-6">{service.price}</div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full gradient-background text-white py-3 rounded-xl font-semibold hover:shadow-glow transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight size={20} />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {pageContent.processTitle || 'Our'} <span className="text-gradient">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {pageContent.processSubtitle || 'A proven methodology that ensures successful outcomes for every project.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="text-center"
              >
                <div className="relative mb-8">
                  <div className="w-20 h-20 mx-auto gradient-background rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {step.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gray-200 transform -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {pageContent.additionalTitle || 'Additional'} <span className="text-gradient">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {pageContent.additionalSubtitle || 'Complementary services to maximize your success and ensure comprehensive support.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-premium hover:shadow-glow transition-all duration-300"
              >
                <div className="gradient-background w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <service.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white">
              {pageContent.ctaTitle || 'Ready to Get Started?'}
            </h2>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
              {pageContent.ctaSubtitle || 'Let\'s discuss how our services can transform your business and drive unprecedented growth.'}
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(255, 255, 255, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-800 px-12 py-4 rounded-xl font-bold text-xl shadow-premium hover:shadow-glow transition-all duration-300 inline-flex items-center space-x-3"
            >
              <span>{pageContent.ctaButtonText || 'Get Free Basic Consultation'}</span>
              <ArrowRight size={24} />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;