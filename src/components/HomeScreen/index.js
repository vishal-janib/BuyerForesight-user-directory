import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./index.css";

const HomeScreen = () => {
  const [userInfo, setUserInfo] = useState([]);
  const [copyUserInfo, setCopy] = useState([]);
  useEffect(() => {
    const fetchUserData = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const fetchData = await response.json();
      setUserInfo(fetchData);
      setCopy(fetchData);
    };
    fetchUserData();
  }, []);

  const onChangeInput = (e) => {
    const result = copyUserInfo.filter(
      (each) =>
        each.name.toLowerCase().includes(e.target.value.toLowerCase()) ||
        each.email.toLowerCase().includes(e.target.value.toLowerCase()),
    );
    setUserInfo(result);
  };
  const sortByNameAsc = () => {
    const sorted = [...userInfo].sort((a, b) => a.name.localeCompare(b.name));
    setUserInfo(sorted);
  };
  const sortByNameDesc = () => {
    const sorted = [...userInfo].sort((a, b) => b.name.localeCompare(a.name));
    setUserInfo(sorted);
  };
  const sortByCompanyAsc = () => {
    const sorted = [...userInfo].sort((a, b) =>
      a.company.name.localeCompare(b.company.name),
    );
    setUserInfo(sorted);
  };
  const sortByCompanyDesc = () => {
    const sorted = [...userInfo].sort((a, b) =>
      b.company.name.localeCompare(a.company.name),
    );
    setUserInfo(sorted);
  };

  return (
    <div className="bg-Container">
      <h1>User Directory</h1>
      <div className="inputContainer">
        <input
          type="search"
          id="userSearch"
          placeholder="Search by your name/email"
          onChange={onChangeInput}
          className="inputEl"
        />
      </div>
      <div className="sorting">
        <h3>Sort By User Name</h3>
        <div>
          <button onClick={sortByNameAsc}>Asscending</button>
          <button onClick={sortByNameDesc}>Descending</button>
        </div>
      </div>
      <div className="sorting">
        <h3>Sort By Company Name</h3>
        <div>
          <button onClick={sortByCompanyAsc}>Asscending</button>
          <button onClick={sortByCompanyDesc}>Descending</button>
        </div>
      </div>
      <ul className="list-Container">
        {userInfo.map((each) => (
          <li className="eachCardUser" key={each.id}>
            <p>{each.name}</p>
            <p>{each.email}</p>
            <p>{each.phone}</p>
            <p>{each.company.name}</p>
            <Link to={`/details/${each.id}`}>
              <button>View Details</button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomeScreen;
