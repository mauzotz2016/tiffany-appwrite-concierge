const APPWRITE_CONFIG = {
  endpoint: 'https://fra.cloud.appwrite.io/v1',
  projectId: '6b127df100308f7cbb9c',
  databaseId: '6b127e53003d74956144',
  ticketsCollectionId: 'tickets',
  adminLabel: 'admin',
  createUserFunctionId: 'manage-users',
  departmentContacts: {
    Maintenance: '255677084529',
    ICT: '255654210687'
  }
};

const DEPARTMENT_MAP = {
  'Internet': 'ICT',
  'Sounds': 'Maintenance',
  'Aircondition': 'Maintenance',
  'Room amenities': 'Maintenance',
  'Door': 'Maintenance',
  'SafeBox': 'Maintenance',
  'Laundry': 'Maintenance'
};
