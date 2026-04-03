import React, { useState } from "react";

const ControlledForm = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handlerFormSubmission = (e) => {
    e.preventDefault();
    console.log(e.target.email.value);
    console.log(e.target.password.value);
    if (password.length < 6) {
      setError(" 6 characters or longer password");
    } else {
      setError("");
    }
  };
  const passwordHandlerOnChange = (e) => {
    // setPassword(e.target.email.value);

    // console.log(e.target.value);
    const newPassword = e.target.value;
    setPassword(newPassword);
    // if (password.length < 6) {
    //     setError("You need at least 6 characters");
    // } else {
    //     setError("");
    // }
  };

  return (
    <div>
      <form onSubmit={handlerFormSubmission}>
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="p-2 rounded-lg border-yellow-300 border mt-6"
          name="email"
        />
        <br />
        <input
          type="password"
          placeholder="Enter your password"
          name="password"
          onChange={passwordHandlerOnChange}
          defaultValue={password}
          required
          className="p-2 rounded-lg border-yellow-300 border mt-6"
        />
        <br />
        <input
          type="submit"
          value="submit"
          className="p-2 rounded-lg bg-yellow-600 mt-6 text-white"
        />
      </form>
      <p className="text-red-500">
        <small>{error}</small>
      </p>
    </div>
  );
};

export default ControlledForm;
