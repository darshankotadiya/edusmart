// client/src/components/Sidebar.jsx
const user = JSON.parse(localStorage.getItem('user'));

const menuItems = user.role === 'admin' ? [
  { name: 'Overview', path: '/admin-dashboard' },
  { name: 'Manage Courses', path: '/manage-courses' }
] : [
  { name: 'My Learning', path: '/student-dashboard' },
  { name: 'AI Tutor', path: '/ai-tutor' }
];