import { useState, useEffect } from 'react';

// Merr të dhëna JSON nga një URL me fetch() dhe kthen { data, loading, error }.
// useEffect ekzekutohet pasi komponenti shfaqet për herë të parë (dhe kur ndryshon url).
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Gabim ${response.status} gjatë ngarkimit të të dhënave.`);
        return response.json();
      })
      .then((json) => {
        setData(json);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
