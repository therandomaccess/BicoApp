import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import jobService from '../services/jobService';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import AutocompleteInput from '../components/ui/AutocompleteInput';
import { JobCardSkeleton } from '../components/ui/Skeleton';
import StarRating from '../components/ui/StarRating';
import ShareButton from '../components/ui/ShareButton';
import { rizeLocations } from '../data/rize-locations';

const JobsPage = () => {
  const { t } = useTranslation();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  // Filtering
  const [filters, setFilters] = useState({
    location: '',
    minWage: ''
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.location) params.location = filters.location;
      if (filters.minWage) params.minWage = filters.minWage;

      const data = await jobService.searchJobs(params);
      setJobs(data.content);
    } catch (error) {
      console.error('Jobs fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('jobs.title')}</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {t('jobs.subtitle')}
        </p>
      </div>

      <div className="space-y-8">
        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-4 items-end max-w-4xl mx-auto">
           <div className="flex-grow w-full md:w-auto relative">
             <AutocompleteInput 
               options={rizeLocations}
               placeholder={t('jobs.searchPlaceholder')} 
               value={filters.location}
               onChange={(e) => setFilters(prev => ({...prev, location: e.target.value}))}
               icon={<span>📍</span>}
             />
           </div>
           <div className="w-full md:w-40">
             <Input 
               placeholder={t('jobs.minWage')} 
               type="number"
               value={filters.minWage}
               onChange={(e) => setFilters({...filters, minWage: e.target.value})}
             />
           </div>
           <Button onClick={fetchJobs} className="w-full md:w-auto">{t('jobs.searchButton')}</Button>
        </div>

        {/* Job List */}
        {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[...Array(6)].map((_, i) => (
                 <JobCardSkeleton key={i} />
               ))}
             </div>
           ) : jobs.length === 0 ? (
             <div className="text-center py-16">
               <div className="text-6xl mb-4">💭</div>
               <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('jobs.noResults')}</h3>
               <p className="text-gray-500 dark:text-gray-400">{t('jobs.noResultsDesc')}</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map(job => (
                <div key={job.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">{job.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-500 dark:text-gray-400">{job.owner_name}</span>
                        <span className="text-gray-300">•</span>
                        <StarRating rating={job.owner_rating || 0} size="sm" showValue />
                      </div>
                    </div>
                    <ShareButton 
                      title={job.title} 
                      text={`${job.title} - ${job.daily_wage}₺ ${t('jobs.daily')}`} 
                      url={`${window.location.origin}/jobs`}
                    />
                  </div>
                  
                  <div className="text-2xl font-bold text-tea-600 mb-4">
                    {job.daily_wage} ₺ <span className="text-xs text-gray-400 font-normal">/ {t('jobs.daily')}</span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">{job.description}</p>
                  
                  <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400 mb-6">
                    <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded flex items-center gap-1">📍 {job.location}</span>
                    <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded flex items-center gap-1">📅 {job.start_date}</span>
                  </div>
                  
                  <Button variant="secondary" className="w-full mt-auto" onClick={() => navigate('/login')}>
                    {t('jobs.loginToApply')}
                  </Button>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
};

export default JobsPage;
