import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import "../styles/productpage.css";
import API from "../api/api";

function AdminProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showHideModal, setShowHideModal] = useState(false);
  const [reviewToHide, setReviewToHide] = useState(null);

  const fetchReviews = async () => {
    try {
      const response = await API.get(`/reviews/admin/product/${id}`);

      setReviews(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchReviews = async () => {
      try {
        const response = await API.get(`/reviews/admin/product/${id}`);
        setReviews(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
    fetchReviews();
  }, [id]);
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(2)
      : 0;

  const filledStars = Math.floor(averageRating);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  const handleHideReview = async () => {
    try {
      await API.put(`/reviews/hide/${reviewToHide}`);

      await fetchReviews();

      toast.success("Review Hidden Successfully", {
        position: "top-right",

        autoClose: 2000,
      });

      setShowHideModal(false);

      setReviewToHide(null);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="product-page">
      <Navbar showBackButton={true} />
      <h1 className="product-title">Admin Product Page</h1>

      <div className="product-card">
        <h2>{product.prod_name}</h2>

        <p>Price: ₹{product.price}</p>

        <p>Seller: {product.seller}</p>

        <p>
          Items Sold:
          {product.items_sold}
        </p>

        <p>
          Average Rating:
          {averageRating}
        </p>

        <div className="product-actions">
          <div className="star-rating">
            {"★".repeat(filledStars)}
            {"☆".repeat(5 - filledStars)}
          </div>
        </div>
      </div>

      {showHideModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Are you sure you want to hide this review?</h2>

            <div className="modal-buttons">
              <button onClick={handleHideReview}>Yes</button>

              <button
                className="close-button"
                onClick={() => setShowHideModal(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      <h2
        style={{
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        Reviews
      </h2>

      <table className="review-table">
        <thead>
          <tr>
            <th>Review ID</th>

            <th>Username</th>

            <th>Rating</th>

            <th>Review Text</th>

            <th>Status</th>

            <th>Hide</th>
          </tr>
        </thead>

        <tbody>
          {reviews.map((review) => (
            <tr
              key={review.review_id}
              className={review.status === "Reported" ? "reported-row" : ""}
            >
              <td>{review.review_id}</td>

              <td>{review.username}</td>

              <td>{review.rating}</td>

              <td>{review.review_text}</td>

              <td>{review.status}</td>

              <td>
                <button
                  onClick={() => {
                    setReviewToHide(review.review_id);

                    setShowHideModal(true);
                  }}
                >
                  Hide
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProductPage;
