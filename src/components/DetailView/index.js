import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./index.css";

const DetailView = () => {
  const { id } = useParams();
  const [userDetails, setUserDetails] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUserDetails(data));
  }, [id]);

  if (userDetails.length === 0) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  const { name, phone, email, username, website, company, address } =
    userDetails;

  return (
    <div className="detailsUser">
      <p>Name: {name}</p>
      <p>Contact: {phone}</p>
      <p>email: {email}</p>
      <p>User Name: {username}</p>
      <p>Website: {website}</p>
      <h3>Company Details</h3>
      <p>Company Name: {company.name}</p>
      <p>Catch Prase: {company.catchPhrase}</p>
      <p>Bs: {company.bs}</p>
      <h3>User Address</h3>
      <p>City: {address.city}</p>
      <p>Street: {address.street}</p>
      <p>Suite: {address.suite}</p>
      <p>Zipcode: {address.zipcode}</p>
      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  );
};

export default DetailView;
