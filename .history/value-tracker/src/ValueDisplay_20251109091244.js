import React, { useEffect, useRef } from "react";

function ValueDisplay({ value }) {
  const previousValue = useRef("");

  useEffect(() => {
    previousValue.current = value;
  }, [value]);

  return (
    <div>
      <p><strong>Текущее значение:</strong> {value}</p>
      <p><strong>Предыдущее значение:</strong> {previousValue.current}</p>
    </div>
  );
}

export default ValueDisplay;
