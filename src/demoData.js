const DEMO_MODE_KEY = 'demoMode';
const DEMO_STORE_KEY = 'demo_store_v1';

const DEMO_COLLEGE_ID = 'demo-college-001';
const DEMO_COLLEGE_NAME = 'NexCampus Institute of Technology';

export const DEMO_USERS = {
  student: {
    _id: 'demo-student-001',
    name: 'Aarav Sharma',
    email: 'student@demo.nexcampus.edu',
    role: 'Student',
    college_id: DEMO_COLLEGE_ID,
    college_name: DEMO_COLLEGE_NAME,
    course: 'BCA',
    semester: '4',
    department: 'Computer Science',
    phone: '+91 98765 43210',
    enrollment: '2024BCA042',
  },
  admin: {
    _id: 'demo-admin-001',
    name: 'Dr. Meera Nair',
    email: 'admin@demo.nexcampus.edu',
    role: 'Admin',
    college_id: DEMO_COLLEGE_ID,
    college_name: DEMO_COLLEGE_NAME,
    course: '',
    semester: '',
    department: 'Administration',
    phone: '+91 98765 00100',
    enrollment: '',
  },
};

export const DEMO_CREDENTIALS = [
  {
    key: 'student',
    label: 'Student',
    email: DEMO_USERS.student.email,
    password: 'password123',
    hint: 'View notices, submit complaints, lost & found, study hub',
  },
  {
    key: 'admin',
    label: 'College Admin',
    email: DEMO_USERS.admin.email,
    password: 'password123',
    hint: 'Manage notices, events, complaints, gallery & materials',
  },
];

function svgDataUri(title, subtitle, c1, c2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="520" fill="url(#g)"/>
    <circle cx="660" cy="110" r="140" fill="white" fill-opacity="0.12"/>
    <circle cx="140" cy="430" r="180" fill="white" fill-opacity="0.09"/>
    <rect x="60" y="310" width="680" height="150" rx="20" fill="black" fill-opacity="0.18"/>
    <text x="92" y="378" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="700" fill="white">${title}</text>
    <text x="92" y="422" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="500" fill="white" fill-opacity="0.88">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function daysFromNow(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

function makeSampleFileUrl(title, subject, semester) {
  const text = `${title}\n${'='.repeat(title.length)}\n\nSubject: ${subject || 'General'}\nSemester: ${semester || 'All'}\nCollege: ${DEMO_COLLEGE_NAME}\n\nThis is a sample preview file generated locally for NexCampus Demo Mode.`;
  return URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
}

function createSeedStore() {
  return {
    users: {
      [DEMO_USERS.student._id]: { ...DEMO_USERS.student },
      [DEMO_USERS.admin._id]: { ...DEMO_USERS.admin },
    },
    notices: [
      {
        _id: 'demo-notice-1',
        title: 'Mid-Semester Examination Schedule Released',
        description: 'The timetable for the upcoming mid-semester examinations is now available. Students are requested to verify their subject codes and report any clashes to the exam cell by Friday.',
        category: 'Academic',
        createdAt: daysFromNow(-1),
        created_by: { _id: DEMO_USERS.admin._id, name: DEMO_USERS.admin.name },
      },
      {
        _id: 'demo-notice-2',
        title: 'Extended Central Library Hours',
        description: 'During the exam preparation window, the central library reading room will remain open until 11:00 PM on weekdays and 8:00 PM on Saturdays.',
        category: 'Library',
        createdAt: daysFromNow(-3),
        created_by: { _id: DEMO_USERS.admin._id, name: DEMO_USERS.admin.name },
      },
      {
        _id: 'demo-notice-3',
        title: 'Wi-Fi Maintenance in Block B',
        description: 'Scheduled network upgrades will take place in Academic Block B this Sunday between 9:00 AM and 1:00 PM. Temporary interruptions are expected.',
        category: 'Facility',
        createdAt: daysFromNow(-5),
        created_by: { _id: DEMO_USERS.admin._id, name: DEMO_USERS.admin.name },
      },
      {
        _id: 'demo-notice-4',
        title: 'Annual Tech Fest Volunteer Registrations',
        description: 'Applications are open for student volunteers across logistics, hospitality, stage coordination, and media teams for InnovateX 2026.',
        category: 'Events',
        createdAt: daysFromNow(-7),
        created_by: { _id: DEMO_USERS.admin._id, name: DEMO_USERS.admin.name },
      },
      {
        _id: 'demo-notice-5',
        title: 'Semester Fee Payment Deadline Reminder',
        description: 'Students who have not yet completed semester fee payment are reminded to do so via the accounts office portal before the end of the month to avoid late charges.',
        category: 'Finance',
        createdAt: daysFromNow(-10),
        created_by: { _id: DEMO_USERS.admin._id, name: DEMO_USERS.admin.name },
      },
    ],
    events: [
      {
        _id: 'demo-event-1',
        title: 'InnovateX 2026 Hackathon',
        description: '24-hour inter-college coding and product design hackathon with cash prizes, mentorship, and internship opportunities.',
        date: daysFromNow(4),
        time: '09:30',
        venue: 'Main Auditorium',
        category: 'Tech',
      },
      {
        _id: 'demo-event-2',
        title: 'Autumn Cultural Night',
        description: 'An evening of live bands, dance performances, stand-up comedy, and food stalls hosted by the cultural council.',
        date: daysFromNow(9),
        time: '18:00',
        venue: 'Open Air Theatre',
        category: 'Cultural',
      },
      {
        _id: 'demo-event-3',
        title: 'Inter-Department Cricket Cup',
        description: 'Annual knockout cricket tournament featuring teams from every department. Finals conclude with award ceremony.',
        date: daysFromNow(14),
        time: '15:00',
        venue: 'Campus Sports Ground',
        category: 'Sports',
      },
      {
        _id: 'demo-event-4',
        title: 'AI & Career Readiness Workshop',
        description: 'Hands-on session covering resume strategy, system design basics, and practical developer workflows.',
        date: daysFromNow(20),
        time: '11:00',
        venue: 'Seminar Hall 2',
        category: 'Academic',
      },
    ],
    complaints: [
      {
        _id: 'demo-complaint-1',
        title: 'Projector flickering in Room 204',
        category: 'Infrastructure',
        description: 'The ceiling projector in Academic Block A, Room 204 keeps flickering during morning lectures and disconnects frequently.',
        status: 'pending',
        created_by: { _id: DEMO_USERS.student._id, name: DEMO_USERS.student.name },
        createdAt: daysFromNow(-2),
        updatedAt: daysFromNow(-2),
      },
      {
        _id: 'demo-complaint-2',
        title: 'Water cooler filter needs replacement',
        category: 'Cleanliness',
        description: 'The drinking water dispenser on the second floor of the library has reduced flow and needs filter servicing.',
        status: 'in-progress',
        created_by: { _id: DEMO_USERS.student._id, name: DEMO_USERS.student.name },
        createdAt: daysFromNow(-5),
        updatedAt: daysFromNow(-1),
      },
      {
        _id: 'demo-complaint-3',
        title: 'Street lights dim near Hostel Gate 2',
        category: 'Security',
        description: 'Two lamps along the walkway between the canteen and Hostel Gate 2 are not turning on after 7 PM.',
        status: 'resolved',
        created_by: { _id: DEMO_USERS.student._id, name: DEMO_USERS.student.name },
        createdAt: daysFromNow(-9),
        updatedAt: daysFromNow(-3),
      },
      {
        _id: 'demo-complaint-4',
        title: 'Canteen lunch queue bottleneck',
        category: 'Food Services',
        description: 'During the 1:00 PM break, there is only one billing counter open causing long delays before afternoon labs.',
        status: 'pending',
        created_by: { _id: 'demo-student-002', name: 'Riya Verma' },
        createdAt: daysFromNow(-1),
        updatedAt: daysFromNow(-1),
      },
    ],
    lostFound: [
      {
        _id: 'demo-lf-1',
        item_name: 'Matte Black Earbuds Case',
        category: 'Electronics',
        location: 'Central Library, 2nd Floor',
        description: 'Left a matte black charging case near the window desk row around 4:30 PM on Tuesday.',
        type: 'lost',
        reported_by: { _id: DEMO_USERS.student._id, name: DEMO_USERS.student.name },
        createdAt: daysFromNow(-1),
      },
      {
        _id: 'demo-lf-2',
        item_name: 'Blue Steel Water Bottle',
        category: 'Bottles',
        location: 'Seminar Hall 1',
        description: 'Insulated navy blue bottle with a small white sticker found under the front row seats.',
        type: 'found',
        reported_by: { _id: 'demo-student-002', name: 'Riya Verma' },
        createdAt: daysFromNow(-2),
      },
      {
        _id: 'demo-lf-3',
        item_name: 'Scientific Calculator (fx-991EX)',
        category: 'Stationery',
        location: 'Academic Block B, Lab 3',
        description: 'Has my initials A.S. scratched lightly on the back cover. Last seen after the afternoon lab.',
        type: 'lost',
        reported_by: { _id: DEMO_USERS.student._id, name: DEMO_USERS.student.name },
        createdAt: daysFromNow(-4),
      },
      {
        _id: 'demo-lf-4',
        item_name: 'Silver Wristwatch',
        category: 'Accessories',
        location: 'Campus Sports Ground Bleachers',
        description: 'Found near the north bleachers after football practice. Available at the admin desk.',
        type: 'found',
        reported_by: { _id: DEMO_USERS.admin._id, name: DEMO_USERS.admin.name },
        createdAt: daysFromNow(-6),
      },
    ],
    gallery: [
      {
        _id: 'demo-gal-1',
        title: 'Opening Ceremony Highlights',
        event_name: 'InnovateX 2026',
        image_url: svgDataUri('InnovateX 2026', 'Opening Ceremony · Main Auditorium', '#6C5CE7', '#00B4D8'),
        createdAt: daysFromNow(-3),
      },
      {
        _id: 'demo-gal-2',
        title: 'Stage Lights & Acoustic Set',
        event_name: 'Cultural Night',
        image_url: svgDataUri('Cultural Night', 'Live Music · Open Air Theatre', '#7C3AED', '#EC4899'),
        createdAt: daysFromNow(-8),
      },
      {
        _id: 'demo-gal-3',
        title: 'Annual Athletics Track Finals',
        event_name: 'Sports Meet',
        image_url: svgDataUri('Sports Meet', 'Track Finals · Campus Ground', '#059669', '#0EA5E9'),
        createdAt: daysFromNow(-14),
      },
      {
        _id: 'demo-gal-4',
        title: 'Library Reading Commons',
        event_name: 'Campus Life',
        image_url: svgDataUri('Campus Life', 'Central Library · Quiet Wing', '#4F46E5', '#6366F1'),
        createdAt: daysFromNow(-21),
      },
    ],
    studyMaterials: [
      {
        _id: 'demo-mat-1',
        title: 'Data Structures & Algorithms Notes',
        type: 'notes',
        subject: 'Computer Science',
        semester: '3rd',
        downloads: 128,
        createdAt: daysFromNow(-4),
      },
      {
        _id: 'demo-mat-2',
        title: 'Database Management Systems Unit 1–3',
        type: 'notes',
        subject: 'DBMS',
        semester: '4th',
        downloads: 94,
        createdAt: daysFromNow(-6),
      },
      {
        _id: 'demo-mat-3',
        title: 'Operating Systems Process Scheduling',
        type: 'notes',
        subject: 'Operating Systems',
        semester: '4th',
        downloads: 76,
        createdAt: daysFromNow(-9),
      },
      {
        _id: 'demo-mat-4',
        title: 'BCA 4th Semester Official Syllabus',
        type: 'syllabus',
        subject: 'BCA Curriculum',
        semester: '4th',
        downloads: 210,
        createdAt: daysFromNow(-15),
      },
      {
        _id: 'demo-mat-5',
        title: 'BCA 3rd Semester Official Syllabus',
        type: 'syllabus',
        subject: 'BCA Curriculum',
        semester: '3rd',
        downloads: 165,
        createdAt: daysFromNow(-30),
      },
    ],
  };
}

function readStore() {
  try {
    const raw = localStorage.getItem(DEMO_STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const seed = createSeedStore();
  writeStore(seed);
  return seed;
}

function writeStore(store) {
  try {
    localStorage.setItem(DEMO_STORE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota errors
  }
}

function currentUser() {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return {};
  }
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export function isDemoMode() {
  return localStorage.getItem(DEMO_MODE_KEY) === 'true';
}

export function matchDemoCredentials(email, password) {
  const normalized = (email || '').trim().toLowerCase();
  const cred = DEMO_CREDENTIALS.find(
    c => c.email.toLowerCase() === normalized && c.password === password
  );
  if (!cred) return null;
  return { ...DEMO_USERS[cred.key] };
}

export function startDemoSession(user) {
  localStorage.setItem(DEMO_MODE_KEY, 'true');
  localStorage.setItem('token', 'demo-token');
  localStorage.setItem('user', JSON.stringify(user));
  // Start each demo session with clean sample data
  writeStore(createSeedStore());
}

export function clearDemoSession() {
  localStorage.removeItem(DEMO_MODE_KEY);
  localStorage.removeItem(DEMO_STORE_KEY);
}

function computeComplaintSummary(list) {
  const summary = { pending: 0, 'in-progress': 0, resolved: 0, total: list.length };
  for (const c of list) {
    if (summary[c.status] !== undefined) summary[c.status] += 1;
  }
  return summary;
}

function scopedComplaints(store, user) {
  if (user.role === 'Admin') return store.complaints;
  return store.complaints.filter(c => c.created_by?._id === user._id);
}

export const demoApi = {
  async getMe() {
    const store = readStore();
    const active = currentUser();
    const user = store.users[active._id] || active;
    return { user };
  },

  async getCollegeAdmin() {
    const store = readStore();
    const admin = store.users[DEMO_USERS.admin._id] || DEMO_USERS.admin;
    return {
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        department: admin.department,
        phone: admin.phone,
      },
    };
  },

  async updateProfile(data) {
    const store = readStore();
    const active = currentUser();
    const existing = store.users[active._id] || active;
    const allowed = ['name', 'phone', 'department', 'course', 'semester', 'enrollment'];
    const updated = { ...existing };
    for (const key of allowed) {
      if (data[key] !== undefined) updated[key] = data[key];
    }
    store.users[active._id] = updated;
    writeStore(store);
    localStorage.setItem('user', JSON.stringify(updated));
    return { user: updated };
  },

  async getDashboard() {
    const store = readStore();
    const user = currentUser();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const complaints = scopedComplaints(store, user);
    const summary = computeComplaintSummary(complaints);
    const upcoming = [...store.events]
      .filter(e => new Date(e.date) >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    return {
      stats: {
        totalNotices: store.notices.length,
        upcomingEvents: upcoming.length,
        pendingComplaints: summary.pending,
        inProgressComplaints: summary['in-progress'],
        resolvedComplaints: summary.resolved,
        totalComplaints: summary.total,
      },
      recentNotices: [...store.notices]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
      upcomingEvents: upcoming.slice(0, 5),
    };
  },

  async getNotices(params = {}) {
    const store = readStore();
    const search = (params.search || '').trim().toLowerCase();
    const category = params.category || 'All';
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 10;

    let list = [...store.notices].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (search) {
      list = list.filter(
        n => n.title.toLowerCase().includes(search) || n.description.toLowerCase().includes(search)
      );
    }
    if (category && category !== 'All') {
      list = list.filter(n => n.category === category);
    }

    const total = list.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    return { notices: list.slice(start, start + limit), total, totalPages };
  },

  async createNotice(body) {
    const store = readStore();
    const user = currentUser();
    const notice = {
      _id: uid('demo-notice'),
      title: body.title,
      description: body.description,
      category: body.category || 'General',
      createdAt: new Date().toISOString(),
      created_by: { _id: user._id, name: user.name },
    };
    store.notices.unshift(notice);
    writeStore(store);
    return { notice };
  },

  async updateNotice(id, body) {
    const store = readStore();
    const idx = store.notices.findIndex(n => n._id === id);
    if (idx === -1) throw new Error('Notice not found');
    store.notices[idx] = { ...store.notices[idx], ...body };
    writeStore(store);
    return { notice: store.notices[idx] };
  },

  async deleteNotice(id) {
    const store = readStore();
    store.notices = store.notices.filter(n => n._id !== id);
    writeStore(store);
    return { message: 'Notice deleted' };
  },

  async getEvents(params = {}) {
    const store = readStore();
    const search = (params.search || '').trim().toLowerCase();
    const category = params.category || 'All';

    let list = [...store.events].sort((a, b) => new Date(a.date) - new Date(b.date));
    if (search) {
      list = list.filter(
        e =>
          e.title.toLowerCase().includes(search) ||
          e.description.toLowerCase().includes(search) ||
          (e.venue || '').toLowerCase().includes(search)
      );
    }
    if (category && category !== 'All') {
      list = list.filter(e => e.category === category);
    }
    return { events: list };
  },

  async createEvent(body) {
    const store = readStore();
    const event = {
      _id: uid('demo-event'),
      title: body.title,
      description: body.description,
      date: body.date,
      time: body.time || '',
      venue: body.venue,
      category: body.category || 'Events',
    };
    store.events.push(event);
    writeStore(store);
    return { event };
  },

  async updateEvent(id, body) {
    const store = readStore();
    const idx = store.events.findIndex(e => e._id === id);
    if (idx === -1) throw new Error('Event not found');
    store.events[idx] = { ...store.events[idx], ...body };
    writeStore(store);
    return { event: store.events[idx] };
  },

  async deleteEvent(id) {
    const store = readStore();
    store.events = store.events.filter(e => e._id !== id);
    writeStore(store);
    return { message: 'Event deleted' };
  },

  async getComplaints(params = {}) {
    const store = readStore();
    const user = currentUser();
    const search = (params.search || '').trim().toLowerCase();
    const status = params.status || 'all';

    const scoped = scopedComplaints(store, user);
    const summary = computeComplaintSummary(scoped);

    let list = [...scoped].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (search) {
      list = list.filter(
        c =>
          c.title.toLowerCase().includes(search) ||
          c.description.toLowerCase().includes(search) ||
          c.category.toLowerCase().includes(search)
      );
    }
    if (status && status !== 'all') {
      list = list.filter(c => c.status === status);
    }
    return { complaints: list, summary };
  },

  async createComplaint(body) {
    const store = readStore();
    const user = currentUser();
    const now = new Date().toISOString();
    const complaint = {
      _id: uid('demo-complaint'),
      title: body.title,
      category: body.category,
      description: body.description,
      status: 'pending',
      created_by: { _id: user._id, name: user.name },
      createdAt: now,
      updatedAt: now,
    };
    store.complaints.unshift(complaint);
    writeStore(store);
    return { complaint };
  },

  async updateComplaintStatus(id, status) {
    const store = readStore();
    const idx = store.complaints.findIndex(c => c._id === id);
    if (idx === -1) throw new Error('Complaint not found');
    store.complaints[idx] = {
      ...store.complaints[idx],
      status,
      updatedAt: new Date().toISOString(),
    };
    writeStore(store);
    return { complaint: store.complaints[idx] };
  },

  async deleteComplaint(id) {
    const store = readStore();
    store.complaints = store.complaints.filter(c => c._id !== id);
    writeStore(store);
    return { message: 'Complaint deleted' };
  },

  async getLostFound(params = {}) {
    const store = readStore();
    const search = (params.search || '').trim().toLowerCase();
    const category = params.category || 'All';
    const type = params.type;

    let list = [...store.lostFound].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (type) {
      list = list.filter(i => i.type === type);
    }
    if (search) {
      list = list.filter(
        i =>
          i.item_name.toLowerCase().includes(search) ||
          i.description.toLowerCase().includes(search) ||
          i.location.toLowerCase().includes(search)
      );
    }
    if (category && category !== 'All') {
      list = list.filter(i => i.category === category);
    }
    return { items: list };
  },

  async reportLostFound(body) {
    const store = readStore();
    const user = currentUser();
    const item = {
      _id: uid('demo-lf'),
      item_name: body.item_name,
      category: body.category,
      location: body.location,
      description: body.description,
      type: body.type,
      reported_by: { _id: user._id, name: user.name },
      createdAt: new Date().toISOString(),
    };
    store.lostFound.unshift(item);
    writeStore(store);
    return { item };
  },

  async deleteLostFound(id) {
    const store = readStore();
    store.lostFound = store.lostFound.filter(i => i._id !== id);
    writeStore(store);
    return { message: 'Item deleted' };
  },

  async getGallery() {
    const store = readStore();
    return {
      images: [...store.gallery].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    };
  },

  async uploadGalleryImage(formData) {
    const store = readStore();
    const file = formData.get('image');
    const title = formData.get('title') || 'Untitled Photo';
    const event_name = formData.get('event_name') || '';

    const image_url = file
      ? URL.createObjectURL(file)
      : svgDataUri(title, event_name || 'Campus Gallery', '#6C5CE7', '#7C3AED');

    const image = {
      _id: uid('demo-gal'),
      title,
      event_name,
      image_url,
      createdAt: new Date().toISOString(),
    };
    store.gallery.unshift(image);
    writeStore(store);
    return { image };
  },

  async deleteGalleryImage(id) {
    const store = readStore();
    store.gallery = store.gallery.filter(img => img._id !== id);
    writeStore(store);
    return { message: 'Image deleted' };
  },

  async getStudyMaterials(params = {}) {
    const store = readStore();
    const search = (params.search || '').trim().toLowerCase();
    const semester = params.semester;
    const type = params.type;
    const limit = params.limit ? Number(params.limit) : null;

    const totalAll = store.studyMaterials.length;
    let list = [...store.studyMaterials].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (type) list = list.filter(m => m.type === type);
    if (semester && semester !== 'All') list = list.filter(m => m.semester === semester);
    if (search) {
      list = list.filter(
        m =>
          m.title.toLowerCase().includes(search) ||
          (m.subject || '').toLowerCase().includes(search)
      );
    }

    const total = type || search || (semester && semester !== 'All') ? list.length : totalAll;
    const sliced = limit ? list.slice(0, limit) : list;
    const materials = sliced.map(m => ({
      ...m,
      file_url: m.file_url || makeSampleFileUrl(m.title, m.subject, m.semester),
    }));

    return { materials, total };
  },

  async uploadStudyMaterial(formData) {
    const store = readStore();
    const file = formData.get('file');
    const title = formData.get('title') || 'Untitled Material';
    const type = formData.get('type') || 'notes';
    const subject = formData.get('subject') || '';
    const semester = formData.get('semester') || '';

    const material = {
      _id: uid('demo-mat'),
      title,
      type,
      subject,
      semester,
      downloads: 0,
      file_url: file ? URL.createObjectURL(file) : makeSampleFileUrl(title, subject, semester),
      createdAt: new Date().toISOString(),
    };
    store.studyMaterials.unshift(material);
    writeStore(store);
    return { material };
  },

  async deleteStudyMaterial(id) {
    const store = readStore();
    store.studyMaterials = store.studyMaterials.filter(m => m._id !== id);
    writeStore(store);
    return { message: 'Material deleted' };
  },

  async incrementDownload(id) {
    const store = readStore();
    const idx = store.studyMaterials.findIndex(m => m._id === id);
    if (idx !== -1) {
      store.studyMaterials[idx] = {
        ...store.studyMaterials[idx],
        downloads: (store.studyMaterials[idx].downloads || 0) + 1,
      };
      writeStore(store);
    }
    return { message: 'Download incremented' };
  },
};
