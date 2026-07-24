import React, { useState } from 'react';
import { Briefcase, MapPin, Send, CheckCircle2, DollarSign, AlertCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const JOBS = [
  {
    id: 'job-1',
    title: 'Baggage Security Operations Officer',
    dept: 'Civil Aviation Protection',
    type: 'Full-Time',
    salary: '$48k - $58k / yr',
    desc: 'Perform federal screening of passenger checked baggage using high-tech X-Ray conveyor belt machines and enforce safety standards.',
  },
  {
    id: 'job-2',
    title: 'VIP Horizon Lounge Guest Host',
    dept: 'Premium Hospitality Services',
    type: 'Full-Time',
    salary: '$42k - $52k / yr',
    desc: 'Provide elite concierge reception, food, and reservation services for first-class passengers and loyalty club guests in our signature lounge.',
  },
  {
    id: 'job-3',
    title: 'Airfield Ground Controller',
    dept: 'Flight Operations Control',
    type: 'Full-Time',
    salary: '$75k - $95k / yr',
    desc: 'Coordinate aircraft taxing, docking gate schedules, fuel dispatch trucks, and baggage tractor paths under state aviation guidelines.',
  }
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<typeof JOBS[0] | null>(null);
  
  // Application form fields
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [experienceYears, setExperienceYears] = useState('2');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleApply = (job: typeof JOBS[0]) => {
    setSelectedJob(job);
    setIsSuccess(false);
    setCandidateName('');
    setCandidateEmail('');
    setExperienceYears('2');
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim() || !candidateEmail.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Aviation Jobs</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Careers & Aviation Opportunities
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Join a world-class team of logistics specialists, security monitors, corporate executives, and hospitality staff dedicated to providing West Africa's leading airport experience.
          </p>
        </div>

        {/* 2-Column: Open positions vs Apply Modal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* JOB OPENINGS LIST (LEFT COLUMN - 7 Columns) */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-base font-bold text-brand-navy dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3 font-display">
              Active Job Postings ({JOBS.length})
            </h2>

            {JOBS.map((job) => (
              <div 
                key={job.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3 flex flex-col justify-between"
                id={`job-posting-${job.id}`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-xxs font-bold text-brand-gold uppercase tracking-wider">{job.dept}</span>
                    <span className="px-2 py-0.5 bg-brand-sky/10 text-brand-navy dark:text-brand-sky rounded text-xxs font-bold font-mono">
                      {job.type}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-800 dark:text-white mt-1">
                    {job.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-light mt-2 leading-relaxed">
                    {job.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex items-center text-slate-400 font-mono text-xxs font-semibold">
                    <DollarSign className="w-3.5 h-3.5 mr-0.5 text-slate-400" />
                    <span>Estimated: {job.salary}</span>
                  </div>
                  <button
                    onClick={() => handleApply(job)}
                    className="px-4.5 py-2 bg-brand-navy text-white hover:bg-slate-800 dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-sky-400 font-bold rounded-xl text-xs transition-colors shadow"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* DYNAMIC APPLICATION FORM (RIGHT COLUMN - 5 Columns) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5.5 sm:p-6 shadow-md transition-colors min-h-[420px] flex flex-col justify-between">
            {selectedJob ? (
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  // Job Apply Form
                  <motion.div
                    key="apply-form-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-100 dark:border-slate-850/60">
                      <span className="block text-[9px] font-bold text-slate-400 uppercase">APPLYING FOR:</span>
                      <h3 className="font-extrabold text-xs sm:text-sm text-brand-navy dark:text-white mt-0.5 leading-snug">{selectedJob.title}</h3>
                      <span className="text-xxs text-brand-gold font-semibold mt-1 block">{selectedJob.dept}</span>
                    </div>

                    <form onSubmit={handleSubmitApplication} className="space-y-4" id="job-apply-form">
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Full Name *</label>
                        <input
                          type="text"
                          value={candidateName}
                          onChange={(e) => setCandidateName(e.target.value)}
                          placeholder="e.g. Amina Bello"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Email Address *</label>
                        <input
                          type="email"
                          value={candidateEmail}
                          onChange={(e) => setCandidateEmail(e.target.value)}
                          placeholder="e.g. amina@gmail.com"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Aviation Experience (Years)</label>
                        <select
                          value={experienceYears}
                          onChange={(e) => setExperienceYears(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          disabled={isSubmitting}
                        >
                          <option value="0-1">Less than 1 year</option>
                          <option value="2">2 - 4 years</option>
                          <option value="5">5+ years aviation experience</option>
                        </select>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-850 flex justify-end">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-5 py-2.5 bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy font-bold rounded-xl text-xs flex items-center space-x-1.5"
                          id="submit-job-application-btn"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
                              <span>Uploading portfolio...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              <span>Submit Application</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  // Apply Success View
                  <motion.div
                    key="apply-success-view"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 text-center py-12"
                  >
                    <div className="inline-flex p-3 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-slate-800 dark:text-white">Application Received!</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed font-light">
                      Thank you for submitting your application, <span className="font-semibold">{candidateName}</span>! Our HR aviation recruitment board will review your profile and reach out within 10 business days.
                    </p>
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="mt-4 px-4 py-2 bg-brand-navy hover:bg-slate-800 text-white dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-sky-400 text-xxs font-bold rounded-lg"
                    >
                      Browse Other Jobs
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center py-16">
                <Briefcase className="w-10 h-10 text-brand-gold mb-3" />
                <h3 className="font-bold text-slate-800 dark:text-white text-sm">Join the SBA Fleet</h3>
                <p className="text-xxs text-slate-400 max-w-xs mt-1 leading-normal font-light">
                  Select any active job posting card from the directory list on the left to launch our rapid job-application portal.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
