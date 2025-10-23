import React, { useState } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";
import { addNewUser, loginUser } from "../../api/userApi";
import { useToast } from "../../components/toast/ToastProvider";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { setErrorMessage, setSuccessMessage } = useToast();
  const { login } = useAuth();

  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addNewUser(form);
      // auto-login after register
      const res = await loginUser({ username: form.username, password: form.password });
      const { user, token } = res.data.data;
      login(user, token);
      setSuccessMessage("Account created successfully. Welcome!");
      navigate("/quizzes");
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || "Registration failed";
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-vh-100 d-flex align-items-center" style={{ backgroundColor: "#f5f9fc" }}>
      <Container className="d-flex justify-content-center">
        <Card className="shadow-sm p-4" style={{ maxWidth: 520, borderRadius: "1rem" }}>
          <h3 className="mb-3">Create account</h3>
          <Form onSubmit={onSubmit}>
            <Form.Group className="mb-3" controlId="regUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control
                name="username"
                type="text"
                value={form.username}
                onChange={onChange}
                autoComplete="username"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="regEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                required
              />
            </Form.Group>
            <Form.Group className="mb-4" controlId="regPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                name="password"
                type="password"
                value={form.password}
                onChange={onChange}
                autoComplete="new-password"
                required
              />
            </Form.Group>
            <Button type="submit" variant="dark" className="w-100" disabled={loading}>
              {loading ? "Creating..." : "Create account"}
            </Button>
            <p className="mt-3 mb-0 text-center">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </Form>
        </Card>
      </Container>
    </section>
  );
}
