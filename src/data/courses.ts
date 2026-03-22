export const courseCategories = [
  "5th-10th Standard",
  "11th & 12th",
  "Graduation",
  "Tech Courses",
];

export const courses = [
  // 5th-10th Standard
  { id: 1, title: "Mathematics (5th-10th)", category: "5th-10th Standard", description: "Complete mathematics foundation from basic arithmetic to algebra and geometry.", price: "₹2,000", rating: 4.8, students: "1.2K+", duration: "12 Months", icon: "Calculator" },
  { id: 2, title: "Science (5th-10th)", category: "5th-10th Standard", description: "Physics, Chemistry & Biology fundamentals with practical experiments.", price: "₹2,500", rating: 4.7, students: "980+", duration: "12 Months", icon: "FlaskConical" },
  { id: 3, title: "English (5th-10th)", category: "5th-10th Standard", description: "Grammar, comprehension, creative writing & spoken English skills.", price: "₹2,000", rating: 4.6, students: "850+", duration: "12 Months", icon: "PenTool" },
  { id: 4, title: "Hindi (5th-10th)", category: "5th-10th Standard", description: "Hindi literature, grammar and composition mastery.", price: "₹2,000", rating: 4.5, students: "720+", duration: "12 Months", icon: "BookOpen" },
  // 11th & 12th
  { id: 5, title: "Physics (11th-12th)", category: "11th & 12th", description: "Advanced physics with JEE/NEET preparation. Mechanics to modern physics.", price: "₹4,000", rating: 4.9, students: "1.5K+", duration: "12 Months", icon: "Zap" },
  { id: 6, title: "Chemistry (11th-12th)", category: "11th & 12th", description: "Organic, inorganic & physical chemistry for board & competitive exams.", price: "₹4,000", rating: 4.8, students: "1.3K+", duration: "12 Months", icon: "TestTube2" },
  { id: 7, title: "Biology (11th-12th)", category: "11th & 12th", description: "Complete biology for NEET with diagrams and practical approach.", price: "₹3,500", rating: 4.7, students: "1.1K+", duration: "12 Months", icon: "Dna" },
  { id: 8, title: "Accounts (11th-12th)", category: "11th & 12th", description: "Accounting fundamentals, financial statements and CA foundation prep.", price: "₹3,500", rating: 4.6, students: "900+", duration: "12 Months", icon: "BarChart3" },
  // Graduation
  { id: 9, title: "B.Tech Coaching", category: "Graduation", description: "Engineering subjects tutoring with semester-wise preparation.", price: "₹8,000", rating: 4.8, students: "650+", duration: "Per Semester", icon: "GraduationCap" },
  { id: 10, title: "B.Com Coaching", category: "Graduation", description: "Commerce subjects including taxation, auditing, and business law.", price: "₹6,000", rating: 4.5, students: "480+", duration: "Per Semester", icon: "Briefcase" },
  { id: 11, title: "BCA Coaching", category: "Graduation", description: "Computer applications, programming, data structures and DBMS.", price: "₹7,000", rating: 4.7, students: "520+", duration: "Per Semester", icon: "Laptop" },
  // Tech Courses
  { id: 12, title: "Web Development", category: "Tech Courses", description: "Full-stack web development: HTML, CSS, JavaScript, React, Node.js.", price: "₹12,000", rating: 4.9, students: "2K+", duration: "6 Months", icon: "Globe" },
  { id: 13, title: "ReactJS Mastery", category: "Tech Courses", description: "Advanced React with hooks, Redux, Next.js and deployment.", price: "₹10,000", rating: 4.9, students: "1.8K+", duration: "4 Months", icon: "Atom" },
  { id: 14, title: "Python Programming", category: "Tech Courses", description: "Python from basics to advanced: Django, data science, automation.", price: "₹10,000", rating: 4.8, students: "1.6K+", duration: "5 Months", icon: "Code2" },
  { id: 15, title: "JavaScript Complete", category: "Tech Courses", description: "ES6+, DOM, async programming, APIs and modern JS frameworks.", price: "₹8,000", rating: 4.7, students: "1.4K+", duration: "4 Months", icon: "FileJson" },
];

export const featuredCourses = courses.filter(c => [1, 5, 9, 12, 13, 14, 6, 15].includes(c.id));

export const testimonials = [
  { id: 1, name: "Priya Sharma", course: "ReactJS Mastery", text: "EduHub Academy transformed my career! Got placed at a top MNC within 3 months of completing the course.", rating: 5, avatar: "PS" },
  { id: 2, name: "Rahul Verma", course: "Web Development", text: "The hands-on approach and real-world projects made learning so effective. Highly recommended!", rating: 5, avatar: "RV" },
  { id: 3, name: "Anita Desai", course: "Python Programming", text: "Best coaching institute! The faculty is extremely knowledgeable and supportive.", rating: 4, avatar: "AD" },
  { id: 4, name: "Vikram Joshi", course: "Physics (11th-12th)", text: "Scored 98% in boards thanks to the structured teaching methodology here.", rating: 5, avatar: "VJ" },
  { id: 5, name: "Sneha Patel", course: "Mathematics (5th-10th)", text: "My son's math grades improved dramatically. The teachers are patient and skilled.", rating: 5, avatar: "SP" },
  { id: 6, name: "Amit Kumar", course: "B.Tech Coaching", text: "The semester preparation was thorough. Cleared all subjects with first class!", rating: 4, avatar: "AK" },
];

export const companies = [
  "TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra", "Cognizant",
  "Accenture", "Capgemini", "IBM", "Google", "Microsoft", "Amazon",
  "Deloitte", "EY", "KPMG", "Oracle",
];

export const placements = [
  { name: "Ravi Singh", company: "TCS", package: "₹6.5 LPA", role: "Software Engineer", avatar: "RS" },
  { name: "Meera Nair", company: "Infosys", package: "₹5.8 LPA", role: "Associate Developer", avatar: "MN" },
  { name: "Arjun Reddy", company: "Wipro", package: "₹7.2 LPA", role: "Full Stack Developer", avatar: "AR" },
  { name: "Kavya Iyer", company: "Google", package: "₹18 LPA", role: "SDE-1", avatar: "KI" },
  { name: "Sanjay Gupta", company: "Microsoft", package: "₹15 LPA", role: "Software Developer", avatar: "SG" },
  { name: "Pooja Mishra", company: "Amazon", package: "₹12 LPA", role: "Frontend Engineer", avatar: "PM" },
  { name: "Deepak Jain", company: "Accenture", package: "₹6 LPA", role: "Analyst", avatar: "DJ" },
  { name: "Nisha Agarwal", company: "Cognizant", package: "₹5.5 LPA", role: "Programmer Analyst", avatar: "NA" },
];

export const galleryImages = [
  { id: 1, title: "Annual Day Celebration", category: "Events", emoji: "🎉" },
  { id: 2, title: "Coding Workshop", category: "Workshop", emoji: "💻" },
  { id: 3, title: "Science Exhibition", category: "Events", emoji: "🔬" },
  { id: 4, title: "Campus Tour", category: "Campus", emoji: "🏫" },
  { id: 5, title: "Sports Day", category: "Events", emoji: "🏆" },
  { id: 6, title: "Guest Lecture", category: "Workshop", emoji: "🎤" },
  { id: 7, title: "Lab Session", category: "Campus", emoji: "🧪" },
  { id: 8, title: "Placement Drive", category: "Placements", emoji: "💼" },
  { id: 9, title: "Cultural Fest", category: "Events", emoji: "🎭" },
  { id: 10, title: "Hackathon 2024", category: "Workshop", emoji: "🚀" },
  { id: 11, title: "Library", category: "Campus", emoji: "📚" },
  { id: 12, title: "Graduation Ceremony", category: "Events", emoji: "🎓" },
];

export const knowledgeHubResources = [
  { id: 1, title: "Mathematics Formula Sheet", category: "5th-10th", type: "PDF", size: "2.5 MB", emoji: "📐" },
  { id: 2, title: "Science Quick Notes", category: "5th-10th", type: "PDF", size: "3.1 MB", emoji: "🔬" },
  { id: 3, title: "English Grammar Guide", category: "5th-10th", type: "PDF", size: "1.8 MB", emoji: "📝" },
  { id: 4, title: "Physics Formula Handbook", category: "11th-12th", type: "PDF", size: "4.2 MB", emoji: "⚛️" },
  { id: 5, title: "Chemistry Reactions Guide", category: "11th-12th", type: "PDF", size: "3.8 MB", emoji: "🧪" },
  { id: 6, title: "Biology Diagrams Collection", category: "11th-12th", type: "PDF", size: "5.1 MB", emoji: "🧬" },
  { id: 7, title: "HTML & CSS Cheat Sheet", category: "Tech", type: "PDF", size: "1.2 MB", emoji: "🌐" },
  { id: 8, title: "JavaScript ES6+ Guide", category: "Tech", type: "PDF", size: "2.8 MB", emoji: "🟨" },
  { id: 9, title: "React Hooks Reference", category: "Tech", type: "PDF", size: "1.5 MB", emoji: "⚛️" },
  { id: 10, title: "Python Basics Handbook", category: "Tech", type: "PDF", size: "3.3 MB", emoji: "🐍" },
  { id: 11, title: "Accounting Principles", category: "Graduation", type: "PDF", size: "4.0 MB", emoji: "📊" },
  { id: 12, title: "Data Structures Notes", category: "Tech", type: "PDF", size: "3.6 MB", emoji: "💻" },
];

export const teamMembers = [
  { name: "Dr. Rajesh Kumar", role: "Founder & Director", bio: "20+ years in education. PhD in Computer Science from IIT Delhi.", avatar: "RK" },
  { name: "Prof. Sunita Sharma", role: "Academic Head", bio: "Former professor at NIT. Expert in Physics and Mathematics.", avatar: "SS" },
  { name: "Mr. Anil Mehta", role: "Tech Lead Instructor", bio: "Ex-Google engineer with 12 years of industry experience.", avatar: "AM" },
  { name: "Ms. Kavitha Rajan", role: "Placement Coordinator", bio: "10+ years in corporate HR. Connected with 200+ companies.", avatar: "KR" },
];