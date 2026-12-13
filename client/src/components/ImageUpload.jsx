import { useState } from 'react';
import { api, assetUrl } from '../api/api.js';

// Upload an image to the server, or paste an image URL. Calls onChange with the URL/path.

export default function ImageUpload({ value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onFile = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onChange(await api.uploadImage(file));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="upload">
      {value && <img src={assetUrl(value)} alt="Preview" className="upload__preview" />}
      <div className="upload__row">
        <label className="btn btn--ghost upload__btn">
          {busy ? 'Uploading…' : 'Upload image'}
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={onFile} disabled={busy} hidden />
        </label>
        {value && (
          <button type="button" className="btn btn--ghost" onClick={() => onChange('')}>Remove</button>
        )}
      </div>
      <input
        placeholder="…or paste an image URL"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="status status--err">{error}</p>}
    </div>
  );
}
