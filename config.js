const APPWRITE_CONFIG = {
  endpoint: 'https://cloud.appwrite.io/v1', // Au endpoint yako ya Appwrite
  projectId: 'YOUR_PROJECT_ID',
  databaseId: 'concierge_db',
  ticketsCollectionId: 'tickets',
  adminLabel: 'admin' // Weka label 'admin' kwenye akaunti ya Admin ndani ya Appwrite Auth
};

const DEPARTMENT_MAP = {
  'Internet': 'IT & Connectivity',
  'Sounds': 'Front Office / Security',
  'Aircondition': 'Engineering & HVAC',
  'Room amenities': 'Housekeeping',
  'Door': 'Engineering & Security',
  'SafeBox': 'Security & Front Office',
  'Laundry': 'Housekeeping & Valet'
};