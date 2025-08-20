import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  AlertCircle,
  CheckCircle,
  FileText,
  Upload,
  Star
} from 'lucide-react';
import { getCaseStudies, addCaseStudy, updateCaseStudy, deleteCaseStudy } from '../../utils/apiContentManager';

const CaseStudiesManagement = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [editingCaseStudy, setEditingCaseStudy] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    industry: '',
    challenge: '',
    solution: '',
    results: [{ metric: '', description: '' }],
    image: '',
    testimonial: {
      text: '',
      author: '',
      role: ''
    }
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadCaseStudies();
  }, []);

  const loadCaseStudies = async () => {
    try {
      const caseStudiesData = await getCaseStudies();
      setCaseStudies(caseStudiesData);
    } catch (error) {
      console.error('Error loading case studies:', error);
      setError('Failed to load case studies');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleAdd = () => {
    setShowAddForm(true);
    setEditingCaseStudy(null);
    setFormData({
      title: '',
      industry: '',
      challenge: '',
      solution: '',
      results: [{ metric: '', description: '' }],
      image: '',
      testimonial: {
        text: '',
        author: '',
        role: ''
      }
    });
  };

  const handleEdit = (caseStudy) => {
    setEditingCaseStudy(caseStudy.id);
    setShowAddForm(true);
    setFormData({
      title: caseStudy.title,
      industry: caseStudy.industry,
      challenge: caseStudy.challenge,
      solution: caseStudy.solution,
      results: caseStudy.results || [{ metric: '', description: '' }],
      image: caseStudy.image || '',
      testimonial: caseStudy.testimonial || {
        text: '',
        author: '',
        role: ''
      }
    });
  };

  const handleSave = () => {
    try {
      if (!formData.title.trim() || !formData.industry.trim() || !formData.challenge.trim()) {
        setError('Title, industry, and challenge are required');
        return;
      }

      const caseStudyData = {
        ...formData,
        results: formData.results.filter(r => r.metric.trim() !== '' || r.description.trim() !== '')
      };

      if (editingCaseStudy) {
        const result = updateCaseStudy(editingCaseStudy, caseStudyData);
        if (result) {
          setSuccess('Case study updated successfully');
        } else {
          setError('Failed to update case study');
        }
      } else {
        const result = addCaseStudy(caseStudyData);
        if (result) {
          setSuccess('Case study added successfully');
        } else {
          setError('Failed to add case study');
        }
      }

      loadCaseStudies();
      handleCancel();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Save error:', err);
      setError('Failed to save case study');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this case study?')) {
      try {
        const result = deleteCaseStudy(id);
        if (result) {
          setSuccess('Case study deleted successfully');
          loadCaseStudies();
          setTimeout(() => setSuccess(''), 3000);
        } else {
          setError('Failed to delete case study');
          setTimeout(() => setError(''), 3000);
        }
      } catch (err) {
        console.error('Delete error:', err);
        setError('Failed to delete case study');
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingCaseStudy(null);
    setError('');
  };

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleResultChange = (index, field, value) => {
    const newResults = [...formData.results];
    newResults[index] = { ...newResults[index], [field]: value };
    setFormData(prev => ({
      ...prev,
      results: newResults
    }));
  };

  const addResult = () => {
    setFormData(prev => ({
      ...prev,
      results: [...prev.results, { metric: '', description: '' }]
    }));
  };

  const removeResult = (index) => {
    if (formData.results.length > 1) {
      const newResults = formData.results.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        results: newResults
      }));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({
          ...prev,
          image: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Case Studies Management</h1>
          <p className="text-gray-600 mt-2">Manage your client success stories</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Case Study</span>
        </motion.button>
      </div>

      {/* Alerts */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3"
          >
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="text-red-700">{error}</span>
          </motion.div>
        )}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3"
          >
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-green-700">{success}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add/Edit Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {editingCaseStudy ? 'Edit Case Study' : 'Add New Case Study'}
              </h3>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Case study title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry *
                  </label>
                  <input
                    type="text"
                    value={formData.industry}
                    onChange={(e) => handleInputChange('industry', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Client industry"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Challenge *
                </label>
                <textarea
                  value={formData.challenge}
                  onChange={(e) => handleInputChange('challenge', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Describe the client's challenge..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Solution
                </label>
                <textarea
                  value={formData.solution}
                  onChange={(e) => handleInputChange('solution', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Describe your solution..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Results
                </label>
                {formData.results.map((result, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={result.metric}
                      onChange={(e) => handleResultChange(index, 'metric', e.target.value)}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Metric"
                    />
                    <input
                      type="text"
                      value={result.description}
                      onChange={(e) => handleResultChange(index, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    {formData.results.length > 1 && (
                      <button
                        onClick={() => removeResult(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={addResult}
                  className="text-blue-600 hover:text-blue-700 text-sm flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Result</span>
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image
                </label>
                <div className="flex items-center space-x-4">
                  {formData.image && (
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-20 h-12 object-cover border border-gray-300 rounded"
                    />
                  )}
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center space-x-2 cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Upload Image</span>
                    </label>
                  </div>
                  <div className="flex-1">
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => handleInputChange('image', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Or enter image URL"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Testimonial
                </label>
                <div className="space-y-3">
                  <textarea
                    value={formData.testimonial.text}
                    onChange={(e) => handleInputChange('testimonial.text', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Client testimonial..."
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={formData.testimonial.author}
                      onChange={(e) => handleInputChange('testimonial.author', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Author name"
                    />
                    <input
                      type="text"
                      value={formData.testimonial.role}
                      onChange={(e) => handleInputChange('testimonial.role', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Author role"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{editingCaseStudy ? 'Update' : 'Save'}</span>
              </motion.button>
              <button
                onClick={handleCancel}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case Studies List */}
      <div className="space-y-6">
        {caseStudies.map((caseStudy) => (
          <motion.div
            key={caseStudy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
              <div className="lg:col-span-2 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-2">
                      {caseStudy.industry}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">{caseStudy.title}</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(caseStudy)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(caseStudy.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Challenge</h4>
                    <p className="text-gray-600 text-sm">{caseStudy.challenge}</p>
                  </div>
                  
                  {caseStudy.solution && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Solution</h4>
                      <p className="text-gray-600 text-sm">{caseStudy.solution}</p>
                    </div>
                  )}

                  {caseStudy.results && caseStudy.results.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Results</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {caseStudy.results.slice(0, 4).map((result, index) => (
                          <div key={index} className="bg-blue-50 p-2 rounded text-center">
                            <div className="font-bold text-blue-600">{result.metric}</div>
                            <div className="text-xs text-gray-600">{result.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {caseStudy.testimonial && caseStudy.testimonial.text && (
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="text-gray-700 italic text-sm mb-2">"{caseStudy.testimonial.text}"</p>
                      <div className="text-xs text-gray-600">
                        — {caseStudy.testimonial.author}, {caseStudy.testimonial.role}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {caseStudy.image && (
                <div className="lg:col-span-1">
                  <img
                    src={caseStudy.image}
                    alt={caseStudy.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {caseStudies.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <FileText className="w-12 h-12 mx-auto" />
          </div>
          <p className="text-gray-500 mb-4">No case studies found</p>
          <button
            onClick={handleAdd}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Add your first case study
          </button>
        </div>
      )}
    </div>
  );
};

export default CaseStudiesManagement;