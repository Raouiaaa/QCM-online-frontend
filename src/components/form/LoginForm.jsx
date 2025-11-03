// import { useState } from "react";
// import { Form, Button } from "react-bootstrap";
// import { loginUser } from "../../api/userApi";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext"; 
// import { useToast } from "../toast/ToastProvider";

// function LoginForm() {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const { setErrorMessage } = useToast();

//   const [userInfo, setUserInfo] = useState({ username: "", password: "" });

//   const handleLogin = async () => {
//     try {
//       const response = await loginUser(userInfo);

//       if (response.data?.success) {
//         const {user, token} = response.data.data; // { id, username, score }
//         login(user, token);
//         navigate("/quizzes");
//       } else {
//         setErrorMessage(response.data?.message || "Login failed. Please try again.");
//       }
//     } catch (err) {
//       const backendMessage =
//         err?.response?.data?.message ||
//         err?.response?.data?.error ||
//         "An unexpected error occurred. Please try again.";
//       setErrorMessage(backendMessage);
//     }
//   };

//   return (
//     <Form>
//       <div className="d-flex align-items-center mb-3 pb-1">
//         <span className="h1 fw-bold mb-0">Login</span>
//       </div>

//       <h5 className="fw-normal mb-3 pb-3" style={{ letterSpacing: "1px" }}>
//         Sign into your account
//       </h5>

//       <Form.Group className="mb-4" controlId="formUsername">
//         <Form.Label>Username</Form.Label>
//         <Form.Control
//           type="text"
//           className="form-control-lg"
//           value={userInfo.username}
//           onChange={(e) => setUserInfo({ ...userInfo, username: e.target.value })}
//           autoComplete="username"
//         />
//       </Form.Group>

//       <Form.Group className="mb-4" controlId="formPassword">
//         <Form.Label>Password</Form.Label>
//         <Form.Control
//           type="password"
//           className="form-control-lg"
//           value={userInfo.password}
//           onChange={(e) => setUserInfo({ ...userInfo, password: e.target.value })}
//           autoComplete="current-password"
//         />
//       </Form.Group>

//       <div className="pt-1 mb-4">
//         <Button variant="dark" size="lg" className="btn-block" type="button" onClick={handleLogin}>
//           Login
//         </Button>
//         <div className=" mt-3">
//         <p className="mt-3">
//           Don’t have an account?{" "}
//           <Link to="/register">Create one</Link>
//         </p>
//         </div>
//       </div>

//     </Form>
//   );
// }

// export default LoginForm;


import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { loginUser } from "../../api/userApi";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; 
import { useToast } from "../toast/ToastProvider";

function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { setErrorMessage } = useToast();

  const [userInfo, setUserInfo] = useState({ username: "", password: "" });

  const handleLogin = async () => {
    try {
      const response = await loginUser(userInfo);

      if (response.data?.success) {
        const {user, token} = response.data.data; // { id, username, score }
        login(user, token);
        navigate("/quizzes");
      } else {
        setErrorMessage(response.data?.message || "Login failed. Please try again.");
      }
    } catch (err) {
      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "An unexpected error occurred. Please try again.";
      setErrorMessage(backendMessage);
    }
  };

  return (
    <Form>
      <div className="d-flex align-items-center mb-3 pb-1">
        <span className="h1 fw-bold mb-0">Login</span>
      </div>

      <h5 className="fw-normal mb-3 pb-3" style={{ letterSpacing: "1px" }}>
        Sign into your account
      </h5>

      <Form.Group className="mb-4" controlId="formUsername">
        <Form.Label>Username</Form.Label>
        <Form.Control
          type="text"
          className="form-control-lg"
          value={userInfo.username}
          onChange={(e) => setUserInfo({ ...userInfo, username: e.target.value })}
          autoComplete="username"
        />
      </Form.Group>

      <Form.Group className="mb-4" controlId="formPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          className="form-control-lg"
          value={userInfo.password}
          onChange={(e) => setUserInfo({ ...userInfo, password: e.target.value })}
          autoComplete="current-password"
        />
      </Form.Group>

      <div className="pt-1 mb-4">
        <Button variant="dark" size="lg" className="btn-block" type="button" onClick={handleLogin}>
          Login
        </Button>
        <div className=" mt-3">
        <p className="mt-3">
          Don’t have an account?{" "}
          <Link to="/register">Create one</Link>
        </p>
        </div>
      </div>

    </Form>
  );
}

export default LoginForm;