const API_URL = 'http://localhost:5000/api';

export const fetchData = async (endpoint) => {
  const res = await fetch(`${API_URL}/${endpoint}`);
  return res.json();
};

export const postData = async (endpoint, body) => {
  console.log('Posting to', endpoint, 'with body', body);
  console.log(JSON.stringify(body));
  const res = await fetch(`${API_URL}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return await res.json();
};