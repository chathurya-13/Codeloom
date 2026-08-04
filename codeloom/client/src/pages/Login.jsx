import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loginUser = async () => {
    if (!email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Details",
        text: "Please enter Email and Password",
      });
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);

await Swal.fire({
  title: "🎉 Welcome to CodeLoom",
  text: "Login Successful",
  icon: "success",
  background: "#4E342E",
  color: "#fff",
  confirmButtonColor: "#B22222",
});

window.location.href = "/home";
    } catch (error) {
      Swal.fire({
        title: "Login Failed",
        text: "Invalid Email or Password",
        icon: "error",
        confirmButtonColor: "#B22222",
      });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#2C1810,#4E342E,#6D4C41,#3E2723)",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "35px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 30px rgba(0,0,0,.5)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#FFE0B2",
            marginBottom: "10px",
          }}
        >
          🍫 CodeLoom
        </h1>

        <p
          style={{
            color: "white",
            marginBottom: "25px",
          }}
        >
          Learn • Practice • Build • Succeed
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "10px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <div
          style={{
            color: "white",
            textAlign: "left",
            marginBottom: "20px",
          }}
        >
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
            style={{ width: "auto", marginRight: "8px" }}
          />
          Show Password
        </div>

        <button
          onClick={loginUser}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "30px",
            background: "#B22222",
            color: "white",
            fontSize: "18px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "0.3s",
          }}
        >
          Login
        </button>

        <p
          style={{
            color: "#FFE0B2",
            marginTop: "20px",
            fontSize: "14px",
          }}
        >
          Your Personal Programming Learning Platform 🚀
        </p>
      </div>
    </div>
  );
}

export default Login;