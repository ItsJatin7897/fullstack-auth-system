import { useEffect, useState } from "react";
import Home from "./pages/Home";
import getCurrentUser from "./features/getCurrentUser";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  return <Home user={user} loading={loading} />;
}

export default App;
