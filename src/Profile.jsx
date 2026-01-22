import { useParams } from "react-router-dom";

function Profile() {
  const { name, age } = useParams();

  return (
    <div>
      <h2>Profile Page</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

export default Profile;
