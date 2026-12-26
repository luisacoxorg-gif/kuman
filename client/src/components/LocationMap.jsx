import { useState } from 'react';

const PLACE = '20.33798528494811, 85.80732429264431';
const LABEL = 'Bhubaneswar, Odisha';

export default function LocationMap() {
  // The map only loads when tapped, so the page opens faster on phones
  const [show, setShow] = useState(false);
  const query = encodeURIComponent(PLACE);

  return (
    <div style={{ marginTop: 24 }}>
      <p>📍 {LABEL}</p>

      {show ? (
        <iframe
          title="My location"
          src={`https://maps.google.com/maps?q=${query}&z=15&output=embed`}
          width="100%"
          height="220"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ border: 0, borderRadius: 16, marginTop: 10 }}
        />
      ) : (
        <button type="button" className="map-placeholder" onClick={() => setShow(true)}>
          🗺️ Tap to load the map
        </button>
      )}

      <a
        className="link-arrow"
        href={`https://www.google.com/maps/search/?api=1&query=${query}`}
        target="_blank"
        rel="noreferrer"
      >
        Open in Maps ↗
      </a>
    </div>
  );
}
