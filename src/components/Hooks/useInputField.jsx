import React, { useState } from "react";

const useInputField = (defaultValue) => {
  const [fieldValue, setFieldValue] = useState(defaultValue);

  const handlerOnChange = (e) => {
    {
      setFieldValue(e.target.value);
    }
  };

  return [fieldValue, handlerOnChange];
};

export default useInputField;
