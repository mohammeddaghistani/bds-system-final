const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// بيانات المستخدمين الافتراضية
const users = [
  { id: 1, username: 'admin', password: 'Admin@123', role: 'super_admin', email: 'admin@bds.com' },
  { id: 2, username: 'manager', password: 'Admin@123', role: 'admin', email: 'manager@bds.com' },
  { id: 3, username: 'employee1', password: 'Admin@123', role: 'employee', email: 'employee1@bds.com' },
];

// بيانات العقود التجريبية
const contracts = [
  { id: 1, title: 'عقد شركة النور', client: 'شركة النور', amount: 500000, status: 'active', date: '2026-01-15', location: 'الرياض', progress: 75 },
  { id: 2, title: 'عقد مجموعة الأمان', client: 'مجموعة الأمان', amount: 750000, status: 'active', date: '2026-02-01', location: 'جدة', progress: 45 },
  { id: 3, title: 'عقد شركة التطوير', client: 'شركة التطوير', amount: 300000, status: 'completed', date: '2026-01-10', location: 'الدمام', progress: 100 },
  { id: 4, title: 'عقد مؤسسة الابتكار', client: 'مؤسسة الابتكار', amount: 850000, status: 'pending', date: '2026-03-01', location: 'المدينة', progress: 10 },
  { id: 5, title: 'عقد شركة المستقبل', client: 'شركة المستقبل', amount: 920000, status: 'active', date: '2026-02-20', location: 'الرياض', progress: 65 }
];

// بيانات الفرص الاستثمارية
const opportunities = [
  { id: 1, title: 'مشروع الطاقة المتجددة', sector: 'طاقة', amount: 2000000, potential: 'عالي', status: 'متاح', deadline: '2026-06-30', description: 'استثمار في مشاريع الطاقة الشمسية' },
  { id: 2, title: 'تطوير التجارة الإلكترونية', sector: 'تقنية', amount: 1500000, potential: 'متوسط', status: 'قيد الدراسة', deadline: '2026-05-15', description: 'منصة تجارة إلكترونية متطورة' },
  { id: 3, title: 'مجمع سكني ذكي', sector: 'عقارات', amount: 5000000, potential: 'عالي جداً', status: 'متاح', deadline: '2026-08-20', description: 'مجمع سكني بتقنيات ذكية' },
  { id: 4, title: 'مركز لوجستي متقدم', sector: 'لوجستيات', amount: 3200000, potential: 'عالي', status: 'محجوز', deadline: '2026-07-10', description: 'مركز توزيع وشحن متطور' },
  { id: 5, title: 'مشروع السياحة البيئية', sector: 'سياحة', amount: 1800000, potential: 'متوسط', status: 'متاح', deadline: '2026-09-05', description: 'منتجع سياحي صديق للبيئة' }
];

// بيانات المواقع الجغرافية
const locations = [
  { id: 1, name: 'مقر الرياض الرئيسي', address: 'حي العليا، الرياض', lat: 24.7136, lng: 46.6753, type: 'مكتب', projects: ['عقد شركة النور', 'عقد شركة المستقبل'] },
  { id: 2, name: 'فرع جدة', address: 'الكورنيش، جدة', lat: 21.4858, lng: 39.1925, type: 'فرع', projects: ['عقد مجموعة الأمان'] },
  { id: 3, name: 'موقع مشروع الدمام', address: 'الخبر، الدمام', lat: 26.2172, lng: 50.1971, type: 'مشروع', projects: ['عقد شركة التطوير'] },
  { id: 4, name: 'مكتب المدينة', address: 'المدينة المنورة', lat: 24.4686, lng: 39.6142, type: 'مكتب', projects: ['عقد مؤسسة الابتكار'] },
  { id: 5, name: 'موقع الطاقة المتجددة', address: 'نيوم، تبوك', lat: 28.4000, lng: 35.2500, type: 'مشروع', projects: ['مشروع الطاقة المتجددة'] }
];

// بيانات المستخدمين الموسعة
const allUsers = [
  ...users,
  { id: 4, username: 'employee2', password: 'Admin@123', role: 'employee', email: 'employee2@bds.com', department: 'المالية', joinDate: '2025-11-01' },
  { id: 5, username: 'supervisor1', password: 'Admin@123', role: 'supervisor', email: 'supervisor1@bds.com', department: 'العمليات', joinDate: '2025-09-15' },
  { id: 6, username: 'coordinator1', password: 'Admin@123', role: 'coordinator', email: 'coordinator1@bds.com', department: 'المشاريع', joinDate: '2025-12-10' }
];

// إعدادات النظام
const systemSettings = {
  companyName: 'شركة البلد الأمين',
  companyLogo: '/assets/logo.png',
  theme: 'default',
  currency: 'SAR',
  language: 'ar',
  timezone: 'Asia/Riyadh',
  notifications: true,
  autoBackup: true,
  reportFrequency: 'monthly',
  lastBackup: '2026-03-14T20:00:00Z'
};

// Route الرئيسي
app.get('/', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'BDS System API v3.0 is running',
    timestamp: new Date().toISOString(),
    endpoints: ['/api', '/api/auth/login', '/api/contracts']
  });
});

// API info
app.get('/api', (req, res) => {
  res.json({ 
    status: 'OK', 
    version: '3.0.0',
    message: 'نظام إدارة تطوير الأعمال - Business Development System',
    company: 'شركة البلد الأمين',
    endpoints: {
      auth: '/api/auth/login',
      health: '/api/health',
      contracts: '/api/contracts',
      dashboard: '/api/dashboard/stats'
    }
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

// تسجيل الدخول
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return res.status(401).json({ message: 'بيانات دخول غير صحيحة' });
  }
  
  const token = 'token-' + Date.now() + '-' + user.id;

  res.json({ 
    access_token: token, 
    user: { 
      id: user.id, 
      username: user.username, 
      role: user.role,
      email: user.email 
    },
    message: 'تم تسجيل الدخول بنجاح'
  });
});

// العقود
app.get('/api/contracts', (req, res) => {
  res.json({ contracts, total: contracts.length });
});

// إضافة عقد جديد
app.post('/api/contracts', (req, res) => {
  const newContract = {
    id: contracts.length + 1,
    ...req.body,
    date: new Date().toISOString().split('T')[0],
    progress: 0
  };
  contracts.push(newContract);
  res.json({ message: 'تم إضافة العقد بنجاح', contract: newContract });
});

// الفرص الاستثمارية
app.get('/api/opportunities', (req, res) => {
  res.json({ opportunities, total: opportunities.length });
});

// إضافة فرصة جديدة
app.post('/api/opportunities', (req, res) => {
  const newOpportunity = {
    id: opportunities.length + 1,
    ...req.body,
    status: 'متاح'
  };
  opportunities.push(newOpportunity);
  res.json({ message: 'تم إضافة الفرصة بنجاح', opportunity: newOpportunity });
});

// المواقع الجغرافية
app.get('/api/locations', (req, res) => {
  res.json({ locations, total: locations.length });
});

// إضافة موقع جديد
app.post('/api/locations', (req, res) => {
  const newLocation = {
    id: locations.length + 1,
    ...req.body,
    projects: []
  };
  locations.push(newLocation);
  res.json({ message: 'تم إضافة الموقع بنجاح', location: newLocation });
});

// إدارة المستخدمين (للمديرين فقط)
app.get('/api/users', (req, res) => {
  const usersWithoutPasswords = allUsers.map(user => ({
    id: user.id,
    username: user.username,
    role: user.role,
    email: user.email,
    department: user.department,
    joinDate: user.joinDate
  }));
  res.json({ users: usersWithoutPasswords, total: allUsers.length });
});

// إضافة مستخدم جديد
app.post('/api/users', (req, res) => {
  const newUser = {
    id: allUsers.length + 1,
    ...req.body,
    joinDate: new Date().toISOString().split('T')[0]
  };
  allUsers.push(newUser);
  res.json({ message: 'تم إضافة المستخدم بنجاح', user: { ...newUser, password: undefined } });
});

// إعدادات النظام
app.get('/api/settings', (req, res) => {
  res.json({ settings: systemSettings });
});

// تحديث الإعدادات
app.post('/api/settings', (req, res) => {
  Object.assign(systemSettings, req.body);
  res.json({ message: 'تم تحديث الإعدادات بنجاح', settings: systemSettings });
});

// تقارير مفصلة
app.get('/api/reports/financial', (req, res) => {
  const totalContracts = contracts.length;
  const totalAmount = contracts.reduce((sum, contract) => sum + contract.amount, 0);
  const completedContracts = contracts.filter(c => c.status === 'completed').length;
  const activeContracts = contracts.filter(c => c.status === 'active').length;
  const pendingContracts = contracts.filter(c => c.status === 'pending').length;
  
  const monthlyData = [
    { month: 'يناير', revenue: 850000, contracts: 12, growth: 15 },
    { month: 'فبراير', revenue: 1200000, contracts: 18, growth: 22 },
    { month: 'مارس', revenue: 950000, contracts: 15, growth: 8 }
  ];

  res.json({
    summary: {
      totalContracts,
      totalAmount,
      completedContracts,
      activeContracts,
      pendingContracts,
      avgContractValue: Math.round(totalAmount / totalContracts),
      successRate: Math.round((completedContracts / totalContracts) * 100)
    },
    monthlyData,
    topClients: [
      { name: 'مجموعة الأمان', amount: 750000, contracts: 3 },
      { name: 'شركة المستقبل', amount: 920000, contracts: 2 },
      { name: 'شركة النور', amount: 500000, contracts: 4 }
    ]
  });
});

app.get('/api/reports/performance', (req, res) => {
  const performanceData = {
    projectsCompleted: 24,
    onTimeDelivery: 87,
    clientSatisfaction: 94,
    revenueGrowth: 23,
    teamEfficiency: 91,
    timelineAdherence: 89
  };

  res.json({ performance: performanceData });
});

// إحصائيات Dashboard
app.get('/api/dashboard/stats', (req, res) => {
  const totalContracts = contracts.length;
  const totalAmount = contracts.reduce((sum, contract) => sum + contract.amount, 0);
  const activeContracts = contracts.filter(c => c.status === 'active').length;
  
  res.json({
    stats: {
      totalContracts,
      totalAmount,
      activeContracts,
      clients: users.length,
      growth: '+12%'
    },
    recentActivities: [
      { action: 'تم توقيع عقد جديد', client: 'شركة الأمان', date: '2026-03-15' },
      { action: 'فرصة استثمارية جديدة', client: 'مجموعة النور', date: '2026-03-14' },
      { action: 'تحديث موقع مشروع', client: 'شركة التطوير', date: '2026-03-14' },
      { action: 'تقرير شهري مكتمل', client: 'إدارة المشاريع', date: '2026-03-13' }
    ]
  });
});

// معلومات النظام
app.get('/api/system/info', (req, res) => {
  res.json({
    name: 'نظام إدارة تطوير الأعمال',
    version: '3.0.0',
    company: 'شركة البلد الأمين',
    modules: ['العقود', 'الفرص الاستثمارية', 'المواقع', 'التقارير', 'المدفوعات'],
    defaultUsers: users.map(u => ({ username: u.username, role: u.role }))
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Endpoint not found', path: req.originalUrl });
});

app.listen(port, () => {
  console.log(`🚀 BDS System API running on port ${port}`);
  console.log(`📍 Local: http://localhost:${port}`);
  console.log(`📍 API: http://localhost:${port}/api`);
});
