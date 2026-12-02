import type {
  CanteenOrder,
  MenuItem,
  PortalAnnouncement,
  PortalNotification,
  PortalSettings,
  StudentProfile,
  StudyYear,
  SupportTicket,
  TicketCategory,
} from '../types/portal';

export const RETURNING_DEMO_PHONE = '+919848012345';

export const SEEDED_DEMO_PROFILES: StudentProfile[] = [
  {
    id: 'stu-demo-9848012345',
    phoneNumber: RETURNING_DEMO_PHONE,
    fullName: 'Suma Charan Tej',
    initials: 'ST',
    course: 'B.Tech. Computer Science & Engineering (AI & ML)',
    department: 'School of Engineering & Emerging Technologies',
    yearOfStudy: '3rd Year',
    semester: 'Semester V',
    dietaryPreference: 'All',
    createdAt: '2026-08-01T09:00:00+05:30',
    updatedAt: '2026-12-01T10:00:00+05:30',
  },
];

export const SMRU_COURSES: string[] = [
  'B.Tech. Computer Science & Engineering (AI & ML)',
  'B.Tech. Computer Science & Engineering',
  'B.Sc. Nursing',
  'Bachelor of Physiotherapy (BPT)',
  'Bachelor of Occupational Therapy (BOT)',
  'B.Sc. Psychology',
  'M.Sc. Clinical Psychology',
  'LL.B. (Hons.)',
  'B.Sc. Allied Health Sciences',
  'Other Programme',
];

export const SMRU_DEPARTMENTS: string[] = [
  'School of Engineering & Emerging Technologies',
  'School of Rehabilitation Sciences',
  'School of Health & Allied Health Sciences',
  'School of Psychology',
  'School of Nursing',
  'School of Law',
];

export const STUDY_YEARS: StudyYear[] = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  '5th Year',
];

export const SEMESTERS: string[] = [
  'Semester I',
  'Semester II',
  'Semester III',
  'Semester IV',
  'Semester V',
  'Semester VI',
  'Semester VII',
  'Semester VIII',
  'Semester IX',
  'Semester X',
];

export const CANTEEN_CATEGORIES = [
  'All',
  'Breakfast & Tiffins',
  'Meals & Bowls',
  'Snacks & Chaats',
  'Beverages',
  'Bakery & Desserts',
] as const;

export const PICKUP_SLOTS = [
  'Express Counter · Next 15 mins',
  'Mid-Morning Break · 11:00 AM',
  'Lunch Window · 12:45 PM',
  'Afternoon Break · 03:30 PM',
  'Evening Dining · 05:30 PM',
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-masala-dosa',
    name: 'Ghee Roast Masala Dosa',
    category: 'Breakfast & Tiffins',
    description:
      'Crisp fermented rice-lentil crepe with spiced potato masala, coconut chutney, and hot sambar.',
    price: 65,
    prepTimeMins: 10,
    dietary: 'Veg',
    calories: '410 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=640&q=80',
    popular: true,
    available: true,
  },
  {
    id: 'item-idli-vada',
    name: 'Steamed Idli & Medu Vada Combo',
    category: 'Breakfast & Tiffins',
    description:
      'Three fluffy steamed idlis paired with a golden crispy vada, ginger chutney, and lentil sambar.',
    price: 55,
    prepTimeMins: 8,
    dietary: 'Veg',
    calories: '360 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-poha-chai',
    name: 'Kanda Poha & Filter Coffee',
    category: 'Breakfast & Tiffins',
    description:
      'Light flattened rice tempered with mustard seeds, curry leaves, roasted peanuts, and fresh lemon.',
    price: 50,
    prepTimeMins: 7,
    dietary: 'Veg',
    calories: '295 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-paneer-bowl',
    name: 'Paneer Tikka Rice Bowl',
    category: 'Meals & Bowls',
    description:
      'Char-grilled cottage cheese cubes over fragrant jeera rice with mint yogurt drizzle and kachumber salad.',
    price: 135,
    prepTimeMins: 14,
    dietary: 'Veg',
    calories: '580 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=640&q=80',
    popular: true,
    available: true,
  },
  {
    id: 'item-hyderabadi-biryani',
    name: 'Campus Special Veg Dum Biryani',
    category: 'Meals & Bowls',
    description:
      'Long-grain basmati rice slow-cooked with saffron, garden vegetables, mirchi ka salan, and raita.',
    price: 120,
    prepTimeMins: 12,
    dietary: 'Veg',
    calories: '610 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=640&q=80',
    popular: true,
    available: true,
  },
  {
    id: 'item-chicken-wrap',
    name: 'Grilled Chicken & Herb Rice Plate',
    category: 'Meals & Bowls',
    description:
      'Protein-rich roasted chicken breast with herbed brown rice, sautéed greens, and garlic pepper jus.',
    price: 155,
    prepTimeMins: 15,
    dietary: 'Non-Veg',
    calories: '540 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-egg-fried-rice',
    name: 'Wok-Tossed Egg Fried Rice',
    category: 'Meals & Bowls',
    description:
      'High-flame wok-tossed rice with scrambled farm eggs, spring onions, crisp bell peppers, and chili vinegar.',
    price: 105,
    prepTimeMins: 12,
    dietary: 'Egg',
    calories: '510 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-samosa-chaat',
    name: 'Punjabi Samosa Chaat (2 pcs)',
    category: 'Snacks & Chaats',
    description:
      'Flaky spiced potato samosas topped with spiced chickpeas, whipped curd, tamarind glaze, and sev.',
    price: 55,
    prepTimeMins: 8,
    dietary: 'Veg',
    calories: '380 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=640&q=80',
    popular: true,
    available: true,
  },
  {
    id: 'item-grilled-sandwich',
    name: 'Bombay Cheese Veg Grill Sandwich',
    category: 'Snacks & Chaats',
    description:
      'Triple-layer toasted multigrain sandwich with mint chutney, cucumber, tomato, capsicum, and cheddar.',
    price: 75,
    prepTimeMins: 10,
    dietary: 'Veg',
    calories: '420 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-cold-coffee',
    name: 'Classic Espresso Cold Coffee',
    category: 'Beverages',
    description:
      'Double-shot chilled espresso blended with toned milk and raw cane sugar for afternoon study sessions.',
    price: 60,
    prepTimeMins: 5,
    dietary: 'Veg',
    calories: '185 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=640&q=80',
    popular: true,
    available: true,
  },
  {
    id: 'item-masala-chai',
    name: 'Adrak Elaichi Masala Chai',
    category: 'Beverages',
    description:
      'Slow-brewed Assam tea infused with crushed fresh ginger, green cardamom, and hot milk.',
    price: 25,
    prepTimeMins: 4,
    dietary: 'Veg',
    calories: '95 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-mango-smoothie',
    name: 'Fresh Berry & Yogurt Smoothie',
    category: 'Beverages',
    description:
      'Chilled probiotic curd blended with mixed berries, honey, and chia seeds. No artificial syrups.',
    price: 75,
    prepTimeMins: 5,
    dietary: 'Veg',
    calories: '210 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-walnut-brownie',
    name: 'Warm Dark Chocolate Brownie',
    category: 'Bakery & Desserts',
    description:
      'House-baked dark cocoa fudge brownie studded with toasted walnuts, served warm from the bakery counter.',
    price: 70,
    prepTimeMins: 4,
    dietary: 'Egg',
    calories: '340 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
  {
    id: 'item-fruit-muffin',
    name: 'Blueberry Oat Bran Muffin',
    category: 'Bakery & Desserts',
    description:
      'Wholesome eggless bakery muffin made with rolled oats, whole wheat, and wild blueberries.',
    price: 55,
    prepTimeMins: 3,
    dietary: 'Veg',
    calories: '260 kcal',
    imageUrl:
      'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=640&q=80',
    available: true,
  },
];

export const INITIAL_ORDERS: CanteenOrder[] = [
  {
    id: 'SMRU-ORD-4821',
    studentId: 'stu-demo-9848012345',
    tokenNumber: 'T-42',
    items: [
      {
        itemId: 'item-masala-dosa',
        name: 'Ghee Roast Masala Dosa',
        price: 65,
        quantity: 1,
        dietary: 'Veg',
      },
      {
        itemId: 'item-masala-chai',
        name: 'Adrak Elaichi Masala Chai',
        price: 25,
        quantity: 2,
        dietary: 'Veg',
      },
    ],
    subtotal: 115,
    taxAmount: 5.75,
    total: 120.75,
    pickupSlot: 'Express Counter · Next 15 mins',
    paymentMethod: 'Pay at Counter (Demo)',
    notes: 'Extra sambar on the side',
    status: 'Ready for Pickup',
    placedAt: '2026-12-02T09:15:00+05:30',
  },
  {
    id: 'SMRU-ORD-4795',
    studentId: 'stu-demo-9848012345',
    tokenNumber: 'T-18',
    items: [
      {
        itemId: 'item-paneer-bowl',
        name: 'Paneer Tikka Rice Bowl',
        price: 135,
        quantity: 1,
        dietary: 'Veg',
      },
      {
        itemId: 'item-cold-coffee',
        name: 'Classic Espresso Cold Coffee',
        price: 60,
        quantity: 1,
        dietary: 'Veg',
      },
    ],
    subtotal: 195,
    taxAmount: 9.75,
    total: 204.75,
    pickupSlot: 'Lunch Window · 12:45 PM',
    paymentMethod: 'UPI / Card at Counter (Demo)',
    status: 'Completed',
    placedAt: '2026-11-30T12:20:00+05:30',
  },
];

export const TICKET_CATEGORIES: {
  value: TicketCategory;
  team: string;
  sla: string;
  description: string;
}[] = [
  {
    value: 'IT & Campus Wi-Fi',
    team: 'Campus IT & Network Operations',
    sla: '4–8 business hours',
    description: 'Campus Wi-Fi connectivity, portal access, institutional email, or lab workstation issues.',
  },
  {
    value: 'Hostel & Maintenance',
    team: 'Residential Facilities Team',
    sla: '6–12 hours',
    description: 'Room electrical, plumbing, AC servicing, housekeeping, or hostel access cards.',
  },
  {
    value: 'Academics & Exams',
    team: 'Office of Academic Affairs',
    sla: '1–2 business days',
    description: 'Timetable clashes, academic scheduling queries, or departmental support.',
  },
  {
    value: 'Canteen & Dining',
    team: 'Campus Hospitality & Mess Committee',
    sla: 'Same day',
    description: 'Canteen order feedback, pickup counter queries, or food hygiene suggestions.',
  },
  {
    value: 'Campus Transport',
    team: 'Transport & Fleet Desk',
    sla: '1 business day',
    description: 'Shuttle schedules, route pass enquiries, or campus bus stop updates.',
  },
  {
    value: 'Library & Labs',
    team: 'Central Library & Lab Administration',
    sla: '1 business day',
    description: 'Book renewals, journal database access, or clinical/engineering lab bookings.',
  },
  {
    value: 'Fees & Administration',
    team: 'Student Accounts & Registrar Office',
    sla: '2 business days',
    description: 'Bonafide certificates, administrative letters, or ID card replacement.',
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'SMRU-TKT-2026-1042',
    studentId: 'stu-demo-9848012345',
    studentName: 'Suma Charan Tej',
    subject: 'Intermittent Wi-Fi dropouts in Hostel Block B (3rd Floor)',
    category: 'IT & Campus Wi-Fi',
    priority: 'High',
    status: 'In Progress',
    location: 'Hostel Block B · 3rd Floor Corridor',
    description:
      'Since yesterday evening, the campus 5G access point near rooms 301–310 disconnects every 15 minutes, affecting online coursework access.',
    createdAt: '2026-12-01T14:20:00+05:30',
    updatedAt: '2026-12-02T09:30:00+05:30',
    assignedTeam: 'Campus IT & Network Operations',
    attachments: [
      {
        id: 'att-1',
        name: 'wifi-signal-diagnostics.png',
        sizeBytes: 248320,
        type: 'image/png',
      },
    ],
    timeline: [
      {
        id: 'tl-1042-1',
        status: 'Submitted',
        timestamp: '2026-12-01T14:20:00+05:30',
        actor: 'Suma Charan Tej',
        role: 'Student',
        note: 'Demonstration ticket logged through SMRU Student Services Portal.',
      },
      {
        id: 'tl-1042-2',
        status: 'In Progress',
        timestamp: '2026-12-02T09:30:00+05:30',
        actor: 'Raghavendra Rao',
        role: 'Network Engineer · Demo Staff',
        note: 'Access point telemetry flagged packet loss on AP-HB3. Technician scheduled for firmware update today.',
      },
    ],
  },
  {
    id: 'SMRU-TKT-2026-1038',
    studentId: 'stu-demo-9848012345',
    studentName: 'Suma Charan Tej',
    subject: 'Request for Bonafide Certificate for Inter-University Event',
    category: 'Fees & Administration',
    priority: 'Medium',
    status: 'Under Review',
    location: 'Registrar Block · Ground Floor',
    description:
      'Kindly issue a stamped bonafide student certificate confirming active enrollment for external inter-university symposium registration.',
    createdAt: '2026-12-02T08:45:00+05:30',
    updatedAt: '2026-12-02T10:15:00+05:30',
    assignedTeam: 'Student Accounts & Registrar Office',
    attachments: [],
    timeline: [
      {
        id: 'tl-1038-1',
        status: 'Submitted',
        timestamp: '2026-12-02T08:45:00+05:30',
        actor: 'Suma Charan Tej',
        role: 'Student',
        note: 'Request submitted (sample ticket).',
      },
      {
        id: 'tl-1038-2',
        status: 'Under Review',
        timestamp: '2026-12-02T10:15:00+05:30',
        actor: 'Student Accounts Desk',
        role: 'Demo Staff',
        note: 'Enrollment details queued for verification (demo status).',
      },
    ],
  },
  {
    id: 'SMRU-TKT-2026-1019',
    studentId: 'stu-demo-9848012345',
    studentName: 'Suma Charan Tej',
    subject: 'Study Room AC thermostat calibration in Hostel Block B',
    category: 'Hostel & Maintenance',
    priority: 'Low',
    status: 'Resolved',
    location: 'Hostel Block B · Room 304',
    description:
      'The split AC unit in Room 304 was blowing warm air after 30 minutes of operation. Requested maintenance inspection.',
    createdAt: '2026-11-26T16:10:00+05:30',
    updatedAt: '2026-11-28T11:15:00+05:30',
    assignedTeam: 'Residential Facilities Team',
    attachments: [],
    timeline: [
      {
        id: 'tl-1019-1',
        status: 'Submitted',
        timestamp: '2026-11-26T16:10:00+05:30',
        actor: 'Suma Charan Tej',
        role: 'Student',
        note: 'Maintenance request submitted.',
      },
      {
        id: 'tl-1019-2',
        status: 'In Progress',
        timestamp: '2026-11-27T10:05:00+05:30',
        actor: 'M. Venkatesh',
        role: 'HVAC Technician · Demo Staff',
        note: 'Inspected condenser unit and cleaned indoor filter coils.',
      },
      {
        id: 'tl-1019-3',
        status: 'Resolved',
        timestamp: '2026-11-28T11:15:00+05:30',
        actor: 'Residential Facilities Team',
        role: 'Facilities Supervisor · Demo Staff',
        note: 'Thermostat calibrated and cooling verified. Marked as resolved.',
      },
    ],
  },
  {
    id: 'SMRU-TKT-2026-0994',
    studentId: 'stu-demo-9848012345',
    studentName: 'Suma Charan Tej',
    subject: 'IEEE Xplore remote access activation for project research',
    category: 'Library & Labs',
    priority: 'Medium',
    status: 'Closed',
    location: 'Central Library · Digital Resource Wing',
    description:
      'Needed remote library credentials linked to my student account to access IEEE research papers off-campus.',
    createdAt: '2026-11-18T11:00:00+05:30',
    updatedAt: '2026-11-20T15:40:00+05:30',
    assignedTeam: 'Central Library & Lab Administration',
    attachments: [],
    timeline: [
      {
        id: 'tl-0994-1',
        status: 'Submitted',
        timestamp: '2026-11-18T11:00:00+05:30',
        actor: 'Suma Charan Tej',
        role: 'Student',
        note: 'Submitted digital library access request.',
      },
      {
        id: 'tl-0994-2',
        status: 'In Progress',
        timestamp: '2026-11-18T15:20:00+05:30',
        actor: 'Lakshmi Devi',
        role: 'Digital Librarian · Demo Staff',
        note: 'Verified enrollment and provisioned library SSO access.',
      },
      {
        id: 'tl-0994-3',
        status: 'Resolved',
        timestamp: '2026-11-19T10:00:00+05:30',
        actor: 'Lakshmi Devi',
        role: 'Digital Librarian · Demo Staff',
        note: 'Remote IEEE Xplore access enabled.',
      },
      {
        id: 'tl-0994-4',
        status: 'Closed',
        timestamp: '2026-11-20T15:40:00+05:30',
        actor: 'Suma Charan Tej',
        role: 'Student',
        note: 'Confirmed working from hostel network. Ticket closed.',
      },
    ],
  },
];

export const PORTAL_ANNOUNCEMENTS: PortalAnnouncement[] = [
  {
    id: 'ann-1',
    title: 'Sample Notice: Main Canteen Express Pickup Counter',
    category: 'Campus Dining',
    date: 'Sample · 02 Dec',
    summary:
      'Demonstration notice illustrating how canteen counter updates and peak-hour pickup guidance appear in the portal.',
    details:
      'This is sample announcement content for the SMRU Student Services Portal prototype. In production, campus dining notices—such as express token counter timings or daily menu specials—would be published here by the hospitality desk.',
    issuedBy: 'Sample Portal Content · Campus Dining',
  },
  {
    id: 'ann-2',
    title: 'Sample Notice: Student Helpdesk SLA & Category Routing',
    category: 'Student Support',
    date: 'Sample · 01 Dec',
    summary:
      'Tickets submitted through Raise Ticket are routed by category to IT, Facilities, Library, Transport, or Administration.',
    details:
      'This is sample announcement content demonstrating how support advisories appear on the student dashboard. Students can monitor ticket progress across Submitted, In Progress, Resolved, and Closed stages in Track Ticket.',
    issuedBy: 'Sample Portal Content · Student Helpdesk',
  },
  {
    id: 'ann-3',
    title: 'Sample Notice: Campus Shuttle Loop Timings',
    category: 'Transport',
    date: 'Sample · 29 Nov',
    summary:
      'Demonstration transport update showing how evening shuttle schedules can be surfaced on the portal home screen.',
    details:
      'This is sample announcement content for demonstration purposes only and does not represent live official university schedules. Refer to official university channels for verified campus transport timetables.',
    issuedBy: 'Sample Portal Content · Transport Desk',
  },
  {
    id: 'ann-4',
    title: 'Sample Notice: Central Library Reading Hall Hours',
    category: 'Campus Facilities',
    date: 'Sample · 28 Nov',
    summary:
      'Example facility announcement illustrating reading hall availability and student ID entry reminders.',
    details:
      'This is sample announcement content included for prototype demonstration. Official facility timings are communicated through authorized St. Mary\'s Rehabilitation University channels.',
    issuedBy: 'Sample Portal Content · Campus Facilities',
  },
];

export const INITIAL_NOTIFICATIONS: PortalNotification[] = [
  {
    id: 'notif-1',
    title: 'Sample Alert: Canteen Order Ready',
    message: 'Demo Order SMRU-ORD-4821 (Token T-42) is marked Ready for Pickup.',
    timestamp: '12 mins ago',
    read: false,
    type: 'canteen',
    linkTo: '/canteen?tab=orders',
  },
  {
    id: 'notif-2',
    title: 'Sample Alert: Ticket Status Updated',
    message: 'Demo Ticket SMRU-TKT-2026-1042 moved to In Progress.',
    timestamp: '1 hour ago',
    read: false,
    type: 'ticket',
    linkTo: '/track-ticket?ticketId=SMRU-TKT-2026-1042',
  },
  {
    id: 'notif-3',
    title: 'Welcome to the SMRU Portal Prototype',
    message: 'Explore Canteen, Raise Ticket, Track Ticket, and Profile management.',
    timestamp: 'Today',
    read: true,
    type: 'announcement',
    linkTo: '/',
  },
];

export const DEFAULT_SETTINGS: PortalSettings = {
  emailAlerts: true,
  ticketStatusAlerts: true,
  canteenReadyAlerts: true,
  announcementDigest: false,
  defaultPickupSlot: PICKUP_SLOTS[0],
  compactTables: false,
  vegFilterDefault: false,
};
