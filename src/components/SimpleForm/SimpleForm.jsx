import React from "react";

const SimpleForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("click handle submit ");
    console.log(e.target.name.value);
    console.log(e.target.email.value);
    
  };

  return (
    <div>
      <form onSubmit={handleSubmit} action="">
        <input
          type="text"
          placeholder="Enter your name "
          className="p-2 rounded-lg border-red-300 border mt-6"
          name="name"
        />
        <br />
        <input
          type="email"
          placeholder="Enter your email"
          className="p-2 rounded-lg border-red-300 border mt-6"
          name="email"
        />
        <br />
        <input
          type="submit"
          value="Submit"
          className="p-2 rounded-lg bg-red-600 mt-6"
        />
      </form>
    </div>
  );
};

export default SimpleForm;
