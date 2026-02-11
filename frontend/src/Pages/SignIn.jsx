import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function SignIn() {
  let navigate = useNavigate();
  let user = 1;
  useEffect(() => {
    if (user == 1) {
      navigate("/");
    }
  }, []);
  return (
    <div>
      <Link to="/">go</Link>
    </div>
  );
}
