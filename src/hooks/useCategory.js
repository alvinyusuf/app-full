import useLogin from "./useLogin";

export default function useCategory() {
  const { fetchWithAuth } = useLogin();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const createCategory = async (payload) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.success) {
        setError(response.message || 'Failed to create category');
        throw new Error(response.message || 'Failed to create category');
      }

      setCategories((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to create category');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithAuth('/api/categories');
      setCategories(response.data);
      return response.data;
    } catch (error) {
      setError(error.message || 'Failed to fetch categories');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { createCategory, getCategories };
}