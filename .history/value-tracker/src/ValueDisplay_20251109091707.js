import React, { useEffect, useRef } from "react";

function ValueDisplay({ value }) {
  const previousValue = useRef("");

  useEffect(() => {
    previousValue.current = value;
  }, [value]);

  return (
    <div>
      <p><strong>Current value:</strong> {value}</p>
      <p><strong>Previous value:</strong> {previousValue.current}</p>
    </div>
  );
}

export default ValueDisplay;
