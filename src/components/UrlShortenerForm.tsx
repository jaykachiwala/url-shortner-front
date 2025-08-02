import { useState } from 'react';
import api from '../api';

function UrlShortenerForm() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShortUrl('');

    try {
      const res = await api.post('/api/shorten', { longUrl });
      setShortUrl(res.data.shortUrl);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    alert('Copied!');
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="Enter long URL"
          className="border p-2 w-full rounded mb-4"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Shorten
        </button>
      </form>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      {shortUrl && (
        <div className="mt-4">
          <p className="mb-2">Short URL:</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={shortUrl}
              readOnly
              className="border p-2 w-full rounded"
            />
            <button
              onClick={copyToClipboard}
              className="bg-green-500 text-white px-3 py-2 rounded"
            >
              Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UrlShortenerForm;
