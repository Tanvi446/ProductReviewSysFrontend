import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import "../styles/productpage.css";
import API from "../api/api";

function CustomerProductPage() {
  const { id } = useParams();

  const loggedInUser = JSON.parse(localStorage.getItem("user"));

  const [product, setProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reviewToReport, setReviewToReport] = useState(null);

  const [newReview, setNewReview] = useState({
    product_id: id,
    user_id: "",
    username: "",
    rating: "",
    review_text: "",
  });

  const [reviews, setReviews] = useState([]);

  const fetchReviews = useCallback(async () => {
    try {
      const response = await API.get(`/reviews/product/${id}`);
      setReviews(response.data);
    } catch (error) {
      console.log(error);
    }
  }, [id]);

  const handleAddReview = async () => {
    if (!newReview.product_id.trim()) {
      alert("Product ID is required");
      return;
    }

    if (isNaN(Number(newReview.product_id))) {
      alert("Product ID must be a number");
      return;
    }

    if (!newReview.user_id.trim()) {
      alert("User ID is required");
      return;
    }

    if (isNaN(Number(newReview.user_id))) {
      alert("User ID must be a number");
      return;
    }

    if (!newReview.username.trim()) {
      alert("Username is required");
      return;
    }

    if (!newReview.rating) {
      alert("Rating is required");
      return;
    }

    const rating = Number(newReview.rating);

    if (rating < 1 || rating > 5) {
      alert("Rating must be between 1 and 5");
      return;
    }

    if (newReview.review_text.length > 1000) {
      alert("Review text cannot exceed 1000 characters");
      return;
    }

    try {
      await API.post("/reviews", newReview);

      await fetchReviews();

      toast.success("Review Successfully Added", {
        position: "top-right",
        autoClose: 2000,
      });

      setShowModal(false);

      setNewReview({
        product_id: id,
        user_id: "",
        username: "",
        rating: "",
        review_text: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdateReview = async () => {
    try {
      await API.put(`/reviews/${editingReviewId}`, newReview);

      await fetchReviews();

      toast.success("Review Edited Successfully", {
        position: "top-right",
        autoClose: 2000,
      });

      setShowModal(false);

      setIsEditMode(false);

      setEditingReviewId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteReview = async () => {
    try {
      await API.delete(`/reviews/${reviewToDelete}`);

      await fetchReviews();

      toast.success("Review Deleted Successfully", {
        position: "top-right",
        autoClose: 2000,
      });

      setShowDeleteModal(false);

      setReviewToDelete(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleReportReview = async () => {
    try {
      await API.put(`/reviews/report/${reviewToReport}`);

      await fetchReviews();

      toast.success("Review Reported Successfully", {
        position: "top-right",
        autoClose: 2000,
      });

      setShowReportModal(false);

      setReviewToReport(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditClick = (review) => {
    setIsEditMode(true);

    setEditingReviewId(review.review_id);

    setNewReview({
      product_id: review.product_id,

      user_id: review.user_id,

      username: review.username,

      rating: review.rating,

      review_text: review.review_text,
    });

    setShowModal(true);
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

    fetchProduct();
    fetchReviews();
  }, [id, fetchReviews]);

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

  return (
    <div className="product-page">
      <Navbar showBackButton={true} />

      <h1 className="product-title">Customer Product Page</h1>
      <div className="product-card">
        <h2>{product.prod_name}</h2>

        <p>Price: ₹{product.price}</p>

        <p>Seller: {product.seller}</p>

        <p>Items Sold: {product.items_sold}</p>

        <p>Average Rating: {averageRating}</p>

        <div className="product-actions">
          <div className="star-rating">
            {"★".repeat(filledStars)}
            {"☆".repeat(5 - filledStars)}
          </div>

          <button
            className="add-review-btn"
            onClick={() => {
              setIsEditMode(false);

              setEditingReviewId(null);

              setNewReview({
                product_id: id,
                user_id: "",
                username: "",
                rating: "",
                review_text: "",
              });

              setShowModal(true);
            }}
          >
            Add Review
          </button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Add Review</h2>

            <input
              type="text"
              placeholder="User ID"
              value={newReview.user_id}
              onChange={(e) =>
                setNewReview({
                  ...newReview,
                  user_id: e.target.value,
                })
              }
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Username"
              value={newReview.username}
              onChange={(e) =>
                setNewReview({
                  ...newReview,
                  username: e.target.value,
                })
              }
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Product ID"
              value={newReview.product_id}
              onChange={(e) =>
                setNewReview({
                  ...newReview,
                  product_id: e.target.value,
                })
              }
            />

            <br />
            <br />

            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rating (1-5)"
              value={newReview.rating}
              onChange={(e) =>
                setNewReview({
                  ...newReview,
                  rating: e.target.value,
                })
              }
            />

            <br />
            <br />

            <textarea
              placeholder="Review Text"
              value={newReview.review_text}
              onChange={(e) =>
                setNewReview({
                  ...newReview,
                  review_text: e.target.value,
                })
              }
            />

            <br />
            <br />

            <div className="modal-buttons">
              <button
                onClick={isEditMode ? handleUpdateReview : handleAddReview}
              >
                {isEditMode ? "Edit Review" : "Add Review"}
              </button>

              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Are you sure you want to delete?</h2>

            <div className="modal-buttons">
              <button onClick={handleDeleteReview}>Yes</button>

              <button
                className="close-button"
                onClick={() => setShowDeleteModal(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {showReportModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Are you sure you want to report this review?</h2>

            <div className="modal-buttons">
              <button onClick={handleReportReview}>Yes</button>

              <button
                className="close-button"
                onClick={() => setShowReportModal(false)}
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
            <th>Edit</th>
            <th>Delete</th>
            <th>Report</th>
          </tr>
        </thead>

        <tbody>
          {reviews.map((review) => (
            <tr key={review.review_id}>
              <td>{review.review_id}</td>

              <td>{review.username}</td>

              <td>{review.rating}</td>

              <td>{review.review_text}</td>

              <td>
                <button
                  disabled={loggedInUser.userId !== review.user_id}
                  onClick={() => handleEditClick(review)}
                >
                  Edit
                </button>
              </td>

              <td>
                <button
                  disabled={loggedInUser.userId !== review.user_id}
                  onClick={() => {
                    setReviewToDelete(review.review_id);

                    setShowDeleteModal(true);
                  }}
                >
                  Delete
                </button>
              </td>

              <td>
                <button
                  onClick={() => {
                    setReviewToReport(review.review_id);

                    setShowReportModal(true);
                  }}
                >
                  Report
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerProductPage;
