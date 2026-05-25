import React, { useState } from "react";
import styles from "./Login.module.css";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className={styles["login-wrapper"]}>
      <div className={styles["login-card"]}>
        <h2 className={styles["login-title"]}>Welcome Back</h2>
        <form onSubmit={submitHandler}>
          <div className={styles["input-group"]}>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles["login-input"]}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className={styles["input-group"]}>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles["login-input"]}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className={styles["login-btn"]}>
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
