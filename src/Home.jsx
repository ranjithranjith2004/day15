import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const goToProfile = () => {
    navigate("/profile/Ranjith/25");
  };

  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={goToProfile}>
        Go to Profile
      </button>
    </div>
  );
}

export default Home;
