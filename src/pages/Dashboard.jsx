import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function Dashboard() {

  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  const loggedInUser = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const response =
          await API.get("/products");

        setProducts(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchProducts();

  }, []);

  const handleViewReview = (productId) => {

    if (loggedInUser.role === "admin") {

      navigate(`/admin/product/${productId}`);

    } else {

      navigate(`/product/${productId}`);

    }

  };

  return (
    <div className="dashboard-container">

      <Navbar />

      <h1 className="dashboard-title">
        Products Up For Sale
      </h1>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>View Review</th>
          </tr>
        </thead>
        <tbody>

          {
            products.map((product) => (

              <tr
                key={product.prod_id}
              >

                <td>{product.sr_no}</td>

                <td>{product.prod_id}</td>

                <td>{product.prod_name}</td>

                <td>

                  <button className="view-btn"
                    onClick={() =>
                      handleViewReview(
                        product.prod_id
                      )
                    }
                  >
                    View Review
                  </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default Dashboard;