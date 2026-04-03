import React from 'react';

const ActionForm = () => {

    const actionHandlerForm = (formData) => {

        console.log(formData.get("name"));
        console.log(formData.get("email"));
        
    }

    return (
        <form action={actionHandlerForm}>
        <input
          type="text"
          placeholder="Enter your name "
          className="p-2 rounded-lg border-green-300 border mt-6"
          name="name"
          required
        />
        <br />
        <input
          type="email"
          placeholder="Enter your email"
          className="p-2 rounded-lg border-green-300 border mt-6"
          name="email"
          required
        />
        <br />
        <input
          type="submit"
          value="Submit"
          className="p-2 rounded-lg bg-green-600 mt-6 text-white"
        />
      </form>
    );
};

export default ActionForm;