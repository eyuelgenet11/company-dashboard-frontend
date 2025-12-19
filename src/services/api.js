
const mockAllJobs = [
    
    { id: 'job-1001', title: 'Legal Contract', sourceLang: 'English', targetLang: 'French', status: 'Available', isClaimedByThisCompany: false, customerName: 'Acme Corp.', fileName: 'contract_v1.docx', uploadedAt: '2025-12-10T10:00:00Z' },
    
    { id: 'job-1003', title: 'Technical Manual', sourceLang: 'German', targetLang: 'English', status: 'Waiting for Approval', paymentStatus: 'Pending', isClaimedByThisCompany: true, customerName: 'Tech Solutions', fileName: 'manual.pdf', uploadedAt: '2025-12-08T09:00:00Z' },

    { id: 'job-1007', title: 'Training Manual', sourceLang: 'Italian', targetLang: 'English', status: 'Rejected', paymentStatus: 'Pending', isClaimedByThisCompany: true, customerName: 'Training Co.', fileName: 'training_v1.pdf', uploadedAt: '2025-12-11T09:00:00Z', rejectionReason: 'Key terminology inconsistency across chapters.' },
    
    { id: 'job-1004', title: 'Marketing Brochure', sourceLang: 'French', targetLang: 'Spanish', status: 'Approved', paymentStatus: 'Pending', isClaimedByThisCompany: true, customerName: 'Marketing Inc.', fileName: 'brochure.pdf', uploadedAt: '2025-12-07T11:00:00Z' },
    
    { id: 'job-1005', title: 'Video Subtitles', sourceLang: 'English', targetLang: 'Japanese', status: 'Completed', paymentStatus: 'Paid', isClaimedByThisCompany: true, customerName: 'Media Corp.', fileName: 'subtitles.srt', uploadedAt: '2025-12-06T12:00:00Z' },

    { id: 'job-1006', title: 'E-Book Chapter', sourceLang: 'Italian', targetLang: 'English', status: 'Available', isClaimedByThisCompany: false, customerName: 'Bookworm Pub.', fileName: 'chapter_1.pdf', uploadedAt: '2025-12-05T15:00:00Z' },
];

const findAndUpdateJob = (jobId, updates) => {
    const jobIndex = mockAllJobs.findIndex(job => job.id === jobId);
    if (jobIndex > -1) {
        mockAllJobs[jobIndex] = { ...mockAllJobs[jobIndex], ...updates };
        return { success: true, job: mockAllJobs[jobIndex] };
    }
    return { success: false, message: 'Job not found' };
};


/**
 * Mocks fetching all jobs, separated into available and accepted.
 * @returns {Promise<{availableJobs: Array, acceptedJobs: Array}>} 
 */
export const fetchJobs = async () => {
    console.log('Fetching available and accepted jobs from backend...');
    // Replace with: return await fetch('/api/jobs').then(res => res.json());
    return new Promise(resolve => {
        setTimeout(() => {
            const availableJobs = mockAllJobs.filter(j => j.status === 'Available');
            const acceptedJobs = mockAllJobs.filter(j => j.isClaimedByThisCompany && j.status !== 'Available');
            resolve({ availableJobs, acceptedJobs });
        }, 500);
    });
};

/**
 * Mocks accepting/claiming a job.
 */
export const claimJob = async (jobId) => {
    console.log(`Claiming job ${jobId}...`);
    // Replace with: return await fetch(`/api/jobs/${jobId}/claim`, { method: 'POST' });
    return new Promise(resolve => {
        setTimeout(() => {
            const jobIndex = mockAllJobs.findIndex(job => job.id === jobId);
            if (jobIndex > -1 && mockAllJobs[jobIndex].status === 'Available') {
                mockAllJobs[jobIndex].status = 'In Progress';
                mockAllJobs[jobIndex].isClaimedByThisCompany = true;
                mockAllJobs[jobIndex].paymentStatus = 'Pending';
                resolve({ success: true, message: 'Job successfully claimed and set to In Progress.' });
            } else {
                resolve({ success: false, message: 'Job not available or not found.' });
            }
        }, 500);
    });
};

/**
 * Mocks the translation upload and submission process.
 * This sets the status to 'Waiting for Approval'.
 */
export const uploadAndSubmitTranslation = async (jobId, translatedFile) => {
    console.log(`Uploading and submitting translation for job ${jobId}. File: ${translatedFile.name}`);
    // Replace with: const formData = new FormData(); formData.append('file', translatedFile); return await fetch(`/api/jobs/${jobId}/upload`, { method: 'POST', body: formData });
    return new Promise(resolve => {
        setTimeout(() => {
            const result = findAndUpdateJob(jobId, { 
                status: 'Waiting for Approval', 
            });
            if (result.success) {
                resolve({ success: true, message: 'Translation uploaded and submitted for admin review.' });
            } else {
                resolve({ success: false, message: 'Job not found' });
            }
        }, 1500);
    });
};

/**
 * Mocks the login process.
 */
export const login = async (username, password) => {
    console.log(`Attempting login for user: ${username}`);
    // Replace with: return await fetch('/api/login', { method: 'POST', body: JSON.stringify({ username, password }) });
    return new Promise(resolve => {
        setTimeout(() => {
            if (username === 'company' && password === 'password') {
                resolve({ success: true, token: 'fake-jwt-token', company: 'Translation Co.' });
            } else {
                resolve({ success: false, message: 'Invalid credentials' });
            }
        }, 500);
    });
};