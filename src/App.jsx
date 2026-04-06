import WeatherApp from "./weather/WeatherApp";

function App() {
  /* const [user, setUser] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getUserData = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://randomuser.me/api/");
        const user = await res.json();
        console.log(user);
        setUser(user.results[0]);
      } catch (error) {
        console.error("Error fetching user data:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    getUserData();
  }, []); */

  return (
    <>
      {/* {loading && <div>Loading...</div>}
      {error && <div>{error}</div>}
      <div>{user?.gender} </div>
      <div>{user?.email}</div> */}
      <WeatherApp />
    </>
  );
}

export default App;
