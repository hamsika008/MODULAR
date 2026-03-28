import { useState } from "react";

function AsyncDemo() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);


  const fetchData = () => {
    setLoading(true);

    setTimeout(() => {
      setData({
        title: "API Data Loaded",
        description: "This data was fetched asynchronously."
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="card">
      <h2 className="card-title">Async Data Fetch Demo</h2>

      <button className="primary-btn" onClick={fetchData}>
        Fetch Data
      </button>

      {loading && <p className="loading">Loading...</p>}

      {data && (
        <div className="data-box">
          <h3>{data.title}</h3>
          <p>{data.description}</p>
        </div>
      )}
    </div>
  );
}

export default AsyncDemo;