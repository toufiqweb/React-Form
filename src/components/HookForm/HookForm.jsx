import React from "react";
import useInputField from "../Hooks/UseInputField";

const HookForm = () => {

    const [email , emailOnchange] = useInputField("")
    const [password , passwordOnchange] = useInputField("")
    
    const handlerOnSubmit = (e) => {
        e.preventDefault()
        console.log("submit" , email , password);
        
    }


  return (
    <div>
      <form onSubmit={handlerOnSubmit}>
        <input
        onChange={emailOnchange}
          type="email"
          placeholder="enter your email"
          className="p-2 rounded-lg border-orange-300 border mt-6"
        />
        <br />
        <input
        onChange={passwordOnchange}
          type="password"
          placeholder="enter your password"
          className="p-2 rounded-lg border-orange-300 border mt-6"
        />
        <br />
        <input
          type="submit"
          value="submit"
          className="p-2 rounded-lg bg-orange-600 mt-6 text-white"
        />
      </form>
    </div>
  );
};

export default HookForm;
