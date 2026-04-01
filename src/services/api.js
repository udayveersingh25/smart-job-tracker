import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected'];
const PLATFORMS = ['LinkedIn', 'Company Website', 'Referral', 'Indeed', 'Otta'];
const LOCATIONS = ['Remote', 'On-site', 'Hybrid'];

export const fetchMockJobs = async () => {
  try {
    const { data } = await axios.get('https://dummyjson.com/products?limit=15');
    
    // Map products to jobs
    return data.products.map(product => {
      // Create random dates within the last 30 days
      const appliedDate = new Date();
      appliedDate.setDate(appliedDate.getDate() - Math.floor(Math.random() * 30));
      
      const status = STATUSES[Math.floor(Math.random() * STATUSES.length)];
      
      let interviewDate = null;
      if (status === 'Interviewing' || status === 'Offer') {
        interviewDate = new Date(appliedDate);
        interviewDate.setDate(interviewDate.getDate() + Math.floor(Math.random() * 14) + 1);
      }

      return {
        id: uuidv4(),
        company: product.brand || product.category || 'Tech Corp',
        role: product.title,
        location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
        salary: Math.floor(product.price * 1000), // e.g. price 500 -> 500000 -> 500k? let's do price * 1000
        platform: PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)],
        status: status,
        appliedDate: appliedDate.toISOString(),
        interviewDate: interviewDate ? interviewDate.toISOString() : null,
        notes: product.description,
        bookmarked: Math.random() > 0.8
      };
    });
  } catch (error) {
    console.error('Error fetching mock jobs:', error);
    return [];
  }
};

export const getCompanyLogo = (companyName) => {
  if (!companyName) return 'https://logo.clearbit.com/github.com'; // fallback
  // Create a clean domain name guess
  const domain = companyName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
  return `https://logo.clearbit.com/${domain}`;
};
