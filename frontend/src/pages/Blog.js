import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Clock, Tag } from 'lucide-react';
import { getPageContent, getBlogPosts } from '../utils/apiContentManager';

const Blog = () => {
  const [pageContent, setPageContent] = useState({});
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const content = await getPageContent('blog');
        setPageContent(content);
        const blogData = await getBlogPosts();
        setBlogPosts(blogData);
      } catch (error) {
        console.error('Error loading blog page data:', error);
      }
    };
    loadData();
  }, []);
  const featuredPost = {
    title: 'The Future of Agentic AI: Transforming Business Operations in 2024',
    excerpt: 'Discover how autonomous AI agents are revolutionizing the way businesses operate, make decisions, and serve customers. Learn about the latest trends and practical implementation strategies.',
    author: 'Alex Chen',
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'AI Strategy',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    featured: true
  };

  const sampleBlogPosts = [
    {
      title: 'Small Business Digital Transformation: A Step-by-Step Guide',
      excerpt: 'Learn how small businesses can successfully navigate digital transformation without overwhelming their resources or disrupting operations.',
      author: 'Sarah Rodriguez',
      date: '2024-01-12',
      readTime: '6 min read',
      category: 'Digital Transformation',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop'
    },
    {
      title: 'ROI Metrics That Matter: Measuring AI Implementation Success',
      excerpt: 'Understand the key performance indicators and metrics that truly matter when evaluating the success of your AI initiatives.',
      author: 'Michael Johnson',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'Business Strategy',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
    },
    {
      title: 'Automating Customer Service: Best Practices and Pitfalls',
      excerpt: 'Explore the do\'s and don\'ts of implementing AI-powered customer service solutions that enhance rather than replace human interaction.',
      author: 'Alex Chen',
      date: '2024-01-08',
      readTime: '5 min read',
      category: 'AI Implementation',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
    },
    {
      title: 'Scaling Startup Operations with Intelligent Automation',
      excerpt: 'How early-stage companies can leverage AI and automation to scale efficiently while maintaining quality and customer satisfaction.',
      author: 'Sarah Rodriguez',
      date: '2024-01-05',
      readTime: '9 min read',
      category: 'Startup Growth',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=250&fit=crop'
    },
    {
      title: 'Data Security in AI Implementation: A Comprehensive Guide',
      excerpt: 'Essential security considerations and best practices for protecting your business data while implementing AI solutions.',
      author: 'Michael Johnson',
      date: '2024-01-03',
      readTime: '10 min read',
      category: 'Security',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop'
    },
    {
      title: 'Building AI-First Business Processes: Lessons Learned',
      excerpt: 'Real-world insights from businesses that have successfully built AI-centric processes from the ground up.',
      author: 'Alex Chen',
      date: '2024-01-01',
      readTime: '8 min read',
      category: 'Process Design',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop'
    }
  ];

  const categories = [
    'All',
    'AI Strategy',
    'Digital Transformation',
    'Business Strategy',
    'AI Implementation',
    'Startup Growth',
    'Security',
    'Process Design'
  ];

  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? sampleBlogPosts 
    : sampleBlogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 gradient-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {pageContent.title || 'OHA System Blog'}
            </h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed text-indigo-100">
              {pageContent.subtitle || 'Insights, strategies, and best practices for leveraging AI and technology to transform your business operations and drive growth.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              {pageContent.featuredTitle || 'Featured'} <span className="text-gradient">Article</span>
            </h2>
          </motion.div>

          <motion.article
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl shadow-premium overflow-hidden hover:shadow-glow transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center space-x-1">
                    <Tag size={16} />
                    <span>{featuredPost.category}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{featuredPost.readTime}</span>
                  </span>
                </div>
                
                <h3 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {featuredPost.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <User size={20} className="text-gray-400" />
                    <div>
                      <div className="font-semibold text-gray-900">{featuredPost.author}</div>
                      <div className="text-sm text-gray-500">{featuredPost.date}</div>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="gradient-background text-white px-6 py-3 rounded-xl font-semibold hover:shadow-glow transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Read More</span>
                    <ArrowRight size={20} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'gradient-background text-white shadow-glow'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-premium hover:shadow-glow transition-all duration-300 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User size={16} className="text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{post.author}</span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-blue-800 hover:text-blue-800 font-semibold text-sm flex items-center space-x-1"
                    >
                      <span>Read More</span>
                      <ArrowRight size={16} />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-24 gradient-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              {pageContent.newsletterTitle || 'Stay Updated with Our Latest Insights'}
            </h2>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
              {pageContent.newsletterSubtitle || 'Get exclusive content, industry insights, and practical tips delivered directly to your inbox.'}
            </p>
            
            <div className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-900"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-800 px-8 py-4 rounded-xl font-bold hover:shadow-glow transition-all duration-300"
                >
                  {pageContent.newsletterButtonText || 'Subscribe'}
                </motion.button>
              </div>
            </div>
            
            <p className="text-indigo-200 text-sm">
              {pageContent.newsletterDisclaimer || 'No spam, unsubscribe at any time. We respect your privacy.'}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;