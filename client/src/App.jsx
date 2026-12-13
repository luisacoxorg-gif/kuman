// // import { Routes, Route, Navigate } from 'react-router-dom';
// // import Home from './pages/Home.jsx';
// // import Blog from './pages/Blog.jsx';
// // import Post from './pages/Post.jsx';
// // import Login from './pages/Login.jsx';
// // import Admin from './pages/Admin.jsx';
// // import HomeButton from './components/HomeButton.jsx';

// // function Protected({ children }) {
// //   return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
// // }

// // export default function App() {
// //   return (
// //     <Routes>
// //       <Route path="/" element={<Home />} />
// //       <Route path="/blog" element={<Blog />} />
// //       <Route path="/blog/:slug" element={<Post />} />
// //       <Route path="/login" element={<Login />} />
// //       <Route path="/admin" element={<Protected><Admin /></Protected>} />
// //       <Route path="*" element={<Navigate to="/" replace />} />
// //     </Routes>
// //   );
// // }


// import { Routes, Route, Navigate } from 'react-router-dom';
// import Home from './pages/Home.jsx';
// import Blog from './pages/Blog.jsx';
// import Post from './pages/Post.jsx';
// import Login from './pages/Login.jsx';
// import Admin from './pages/Admin.jsx';
// import HomeButton from './components/HomeButton.jsx';
// import CursorEffect from './components/CursorEffect.jsx';

// function Protected({ children }) {
//   return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
// }

// export default function App() {
//   return (
//     <>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/blog" element={<Blog />} />
//         <Route path="/blog/:slug" element={<Post />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/admin" element={<Protected><Admin /></Protected>} />
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//       <HomeButton />
//     </>
//   );
// }

import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Blog from './pages/Blog.jsx';
import Post from './pages/Post.jsx';
import Login from './pages/Login.jsx';
import Admin from './pages/Admin.jsx';
import HomeButton from './components/HomeButton.jsx';
import CursorEffect from './components/CursorEffect.jsx';
import StackScroll from './components/StackScroll.jsx';
import WhatsAppChat from './components/WhatsAppChat.jsx';
function Protected({ children }) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Post />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Protected><Admin /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <HomeButton />
      <CursorEffect />
      <StackScroll />
      <WhatsAppChat/>
    </>
  );
}