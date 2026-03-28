import React from "react";

function Chart({ data }) {
  return (
    <div className="bars">
      {data.map((val, index) => (
        <div key={index} className="bar" style={{ height: `${val}px` }}>
          {val}
        </div>
      ))}
    </div>
  );
}

export default Chart;