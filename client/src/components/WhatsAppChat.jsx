// import { useState } from 'react';

// const PHONE = '917735123532'; // country code 91 + your number, no + or spaces
// const NAME = 'Aniruddha Samal';

// export default function WhatsAppChat() {
//   const [open, setOpen] = useState(false);
//   const [text, setText] = useState('');

//   const send = (e) => {
//     e.preventDefault();
//     const message = text.trim() || 'Hello! I saw your portfolio.';
//     window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
//     setText('');
//   };

//   return (
//     <div className="wa">
//       {open && (
//         <div className="wa__box">
//           <div className="wa__head">
//             <div>
//               <strong>{NAME}</strong>
//               <small>Message me on WhatsApp</small>
//             </div>
//             <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
//           </div>
//           <div className="wa__body">
//             <p>Hi 👋 How can I help you?</p>
//           </div>
//           <form className="wa__form" onSubmit={send}>
//             <input
//               value={text}
//               onChange={(e) => setText(e.target.value)}
//               placeholder="Type a message…"
//               aria-label="Your message"
//             />
//             <button type="submit" aria-label="Send">➤</button>
//           </form>
//         </div>
//       )}
//       <button type="button" className="wa__toggle" onClick={() => setOpen(!open)} aria-label="Open WhatsApp chat">
//         💬
//       </button>
//     </div>
//   );
// }

import { useState } from 'react';
import myPhoto from '../../photo/me.jpg';
import { FaWhatsapp } from 'react-icons/fa';

const PHONE = '917735123532'; // country code 91 + your number
const EMAIL = 'aniruddhasamal321@gmail.com';
const NAME = 'Aniruddha Samal';

export default function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');

  const message = text.trim() || 'Hello! I saw your portfolio.';
  const gmailLink =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}` +
    `&su=${encodeURIComponent('Message from your portfolio')}` +
    `&body=${encodeURIComponent(message)}`;

  const send = (e) => {
    e.preventDefault();
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    setText('');
  };

  return (
    <div className="wa">
      {open && (
        <div className="wa__box">
          <div className="wa__head">
            <div className="wa__profile">
              <img src={myPhoto} alt={NAME} />
              <div>
                <strong>{NAME}</strong>
                <small>MERN Stack Developer</small>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </div>
          <div className="wa__body">
            <p>Hi 👋 How can I help you?</p>
          </div>
          <form className="wa__form" onSubmit={send}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a message…"
              aria-label="Your message"
            />
            <button type="submit" aria-label="Send on WhatsApp">➤</button>
          </form>
          <a className="wa__gmail" href={gmailLink} target="_blank" rel="noreferrer">
            ✉ Send by Gmail instead
          </a>
        </div>
      )}
     
        <button type="button" className="wa__toggle" onClick={() => setOpen(!open)} aria-label="Open WhatsApp chat">
            <FaWhatsapp />
        </button>
    </div>
  );
}