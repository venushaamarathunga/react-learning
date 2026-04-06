import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getUserData = async () => {
      setLoading(true);
      const res = await fetch("https://randomuser.me/api/");
      const user = await res.json();
      console.log(user);
      setUser(user.results[0]);
      setLoading(false);
    };
    getUserData();
  }, []);

  return (
    <>
      {loading && <div>Loading...</div>}
      <div>{user?.gender} </div>
      <div>{user?.email}</div>
    </>
  );
}

export default App;
