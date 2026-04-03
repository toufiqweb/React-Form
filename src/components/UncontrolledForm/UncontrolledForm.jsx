import React, { useRef } from "react";

const UncontrolledForm = () => {
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const handlerFormSubmit = (e) => {
    e.preventDefault();

    console.log(emailRef.current.value);
    const email = emailRef.current.value ;
    const password = passwordRef.current.value ;

    console.log(email , password);
    
  };

  return (
    <div>
      <form onSubmit={handlerFormSubmit}>
        <input
        ref={emailRef}
          type="email"
          placeholder="enter your email"
          className="p-2 rounded-lg border-blue-300 border mt-6"
        />
        <br />
        <input
        ref={passwordRef}
          type="password"
          placeholder="enter your password"
          className="p-2 rounded-lg border-blue-300 border mt-6"
        />
        <br />
        <input
          type="submit"
          value="submit"
          className="p-2 rounded-lg bg-blue-600 mt-6 text-white"
        />
      </form>
    </div>
  );
};

export default UncontrolledForm;
