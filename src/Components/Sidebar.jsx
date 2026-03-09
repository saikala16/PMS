import { useNavigate } from "react-router-dom";

const Sidebar = () => {

  const navigate = useNavigate();

  return (
    <div>

      <div onClick={() => navigate("/dashboard")}>
        Dashboard
      </div>

      <div onClick={() => navigate("/students")}>
        Students
      </div>

    </div>
  );
};

export default Sidebar;