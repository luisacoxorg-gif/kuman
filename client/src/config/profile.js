// =====================================================================
//  EDIT THIS ONE FILE to make the portfolio yours.
//  Save with Ctrl + S and the website updates by itself.
// =====================================================================

const profile = {
  name: 'Aniruddha Samal',
  initials: 'AS', // shown as the logo and when you have no photo
  title: 'MERN Stack Developer',
  roles: ['MERN Stack Developer', 'React Developer', 'Node.js Developer', 'Problem Solver'],
  tagline:
    'I build fast, responsive and secure web applications, from clean React interfaces to REST APIs and MongoDB databases.',

  // Put your photo in client/public (for example me.jpg) and write '/me.jpg'. Leave '' to show your initials.
  photo: '',
  // Put your CV in client/public (for example resume.pdf) and write '/resume.pdf'. Leave '' to hide the button.
  resume: '',

  email: '',
  socials: {
    github: 'https://github.com/aniruddhasamal',
    linkedin: 'https://www.linkedin.com/in/aniruddha-samal-b31075302?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    twitter: '',
    instagram: 'https://www.instagram.com/aniruddha_samal04?dmpr=ZHhtbmJtOHZqZWh1&utm_source=ig_contact_invite',
  },

  about: [
    "I'm a full-stack developer who loves turning ideas into reliable products. I work across the whole MERN stack: designing MongoDB schemas, building Express APIs and shipping responsive React interfaces.",
    'I enjoy solving real problems, writing clean code and learning new tools. Replace this text with your own story.',
  ],

  stats: [
    ['2+', 'Projects built'],
    ['MERN', 'Full-stack focus'],
    ['100%', 'Passion for clean code'],
  ],

  skills: [
    { title: 'Frontend', items: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Responsive design', 'Vite'] },
    { title: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT authentication', 'MVC pattern'] },
    { title: 'Database', items: ['MongoDB', 'Mongoose', 'Schema design', 'Aggregation'] },
    { title: 'Tools', items: ['Git & GitHub', 'Postman', 'VS Code', 'MongoDB Compass', 'npm'] },
  ],
};

export default profile;
