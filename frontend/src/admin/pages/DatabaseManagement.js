import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, 
  RefreshCw, 
  Eye, 
  AlertCircle,
  CheckCircle,
  Table,
  FileText,
  BarChart3,
  Search
} from 'lucide-react';
import { getDatabaseOverview, getCollectionData } from '../../utils/apiContentManager';

const DatabaseManagement = () => {
  const [overview, setOverview] = useState({});
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [collectionData, setCollectionData] = useState({ data: [], count: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadDatabaseOverview();
  }, []);

  const loadDatabaseOverview = async () => {
    setLoading(true);
    try {
      const data = await getDatabaseOverview();
      setOverview(data);
      setError('');
    } catch (error) {
      console.error('Error loading database overview:', error);
      setError('Failed to load database overview');
    } finally {
      setLoading(false);
    }
  };

  const loadCollectionData = async (collectionName) => {
    setLoading(true);
    try {
      const data = await getCollectionData(collectionName, 100);
      setCollectionData(data);
      setSelectedCollection(collectionName);
      setError('');
    } catch (error) {
      console.error(`Error loading collection data for ${collectionName}:`, error);
      setError(`Failed to load collection data for ${collectionName}`);
    } finally {
      setLoading(false);
    }
  };

  const formatValue = (value) => {
    if (value === null || value === undefined) {
      return <span className="text-gray-400 italic">null</span>;
    }
    if (typeof value === 'object') {
      return (
        <details className="cursor-pointer">
          <summary className="text-blue-600 hover:text-blue-800">Object</summary>
          <pre className="mt-2 text-xs bg-gray-50 p-2 rounded overflow-x-auto">
            {JSON.stringify(value, null, 2)}
          </pre>
        </details>
      );
    }
    if (typeof value === 'string' && value.length > 50) {
      return (
        <details className="cursor-pointer">
          <summary className="text-blue-600 hover:text-blue-800">
            {value.substring(0, 50)}...
          </summary>
          <div className="mt-2 text-sm bg-gray-50 p-2 rounded max-h-32 overflow-y-auto">
            {value}
          </div>
        </details>
      );
    }
    return value?.toString() || '';
  };

  const filteredData = collectionData.data.filter(item => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return Object.values(item).some(value => 
      value?.toString().toLowerCase().includes(searchLower)
    );
  });

  const getCollectionIcon = (collectionName) => {
    const icons = {
      services: '🔧',
      values: '⭐',
      team: '👥',
      journey: '🛤️',
      case_studies: '📊',
      blog: '📝',
      pages: '📄',
      contact: '📞',
      status_logs: '📋'
    };
    return icons[collectionName] || '📋';
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Database className="h-6 w-6" />
            Database Management
          </h1>
          <p className="text-gray-600 mt-1">
            View and monitor your MongoDB collections and data
          </p>
        </div>
        <button
          onClick={loadDatabaseOverview}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-center gap-2"
          >
            <AlertCircle className="h-5 w-5 text-red-600" />
            <span className="text-red-800">{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 flex items-center gap-2"
          >
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-green-800">{success}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Collections Overview */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Table className="h-5 w-5" />
              Collections
            </h2>
            
            {loading && !selectedCollection ? (
              <div className="text-center py-8">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500">Loading collections...</p>
              </div>
            ) : (
              <div className="space-y-2">
                {Object.entries(overview).map(([collectionName, info]) => (
                  <motion.div
                    key={collectionName}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedCollection === collectionName
                        ? 'bg-blue-50 border-blue-200'
                        : 'hover:bg-gray-50 border-gray-200'
                    }`}
                    onClick={() => loadCollectionData(collectionName)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getCollectionIcon(collectionName)}</span>
                        <span className="font-medium text-gray-900">{collectionName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {info.count} docs
                        </span>
                        <Eye className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Database Stats */}
          <div className="bg-white rounded-lg shadow p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Statistics
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Collections:</span>
                <span className="font-medium">{Object.keys(overview).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Documents:</span>
                <span className="font-medium">
                  {Object.values(overview).reduce((sum, info) => sum + info.count, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Updated:</span>
                <span className="font-medium text-sm">
                  {new Date().toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Collection Data View */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            {selectedCollection ? (
              <>
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <span>{getCollectionIcon(selectedCollection)}</span>
                        {selectedCollection}
                      </h2>
                      <p className="text-gray-600 text-sm mt-1">
                        {collectionData.count} documents found
                      </p>
                    </div>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search documents..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  {loading ? (
                    <div className="text-center py-8">
                      <RefreshCw className="h-8 w-8 animate-spin mx-auto text-gray-400 mb-2" />
                      <p className="text-gray-500">Loading collection data...</p>
                    </div>
                  ) : filteredData.length > 0 ? (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {filteredData.map((document, index) => (
                        <motion.div
                          key={document.id || index}
                          className="border border-gray-200 rounded-lg p-4"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries(document).map(([key, value]) => (
                              <div key={key} className="min-w-0">
                                <dt className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                                  {key}
                                </dt>
                                <dd className="mt-1 text-sm text-gray-900 break-words">
                                  {formatValue(value)}
                                </dd>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                      <p className="text-gray-500">
                        {searchTerm ? 'No documents match your search' : 'No documents found'}
                      </p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="p-12 text-center">
                <Database className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select a Collection
                </h3>
                <p className="text-gray-500">
                  Choose a collection from the left panel to view its documents
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseManagement;