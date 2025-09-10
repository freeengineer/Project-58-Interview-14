import React, { useEffect, useState } from "react";
import axios from "axios";
import "./app/globals.css";

function App() {
  return <Pagination />;
}

const Pagination = () => {
  //KODUNUZ BURAYA EKLENECEK
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://randomuser.me/api?results=19");
        const cleaned = res.data.results.map((user) => ({
          name: `${user.name.first} ${user.name.last}`,
          age: user.dob.age,
          email: user.email,
        }));
        setUsers(cleaned);
        setLoading(false);
      } catch (err) {
        console.error("Veri hatası:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Yükleniyor </p>;

  return <Pages content={users} itemsPerPage={itemsPerPage} />;
};

const Pages = ({ content, itemsPerPage }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(content.length / itemsPerPage);

  const handleClick = (pageNum) => {
    setCurrentPage(pageNum);
  };

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = content.slice(indexOfFirst, indexOfLast);

  return (
    <div className="box">
      <ul>
        {currentItems.map((user, index) => (
          <li key={index}>
            <strong>{user.name}</strong> | Yaş: {user.age} | Email: {user.email}
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "30px" }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handleClick(page)}
            style={{
              marginRight: "10px",
              padding: "5px 12px",
              backgroundColor: page === currentPage ? "#007bff" : "#e0e0e0",
              color: page === currentPage ? "#fff" : "#000",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
