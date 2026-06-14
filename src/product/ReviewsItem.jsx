import React, { useContext } from "react";
import { ProductContexts } from "../Contexts/ProductContexts";
import { Row } from "react-bootstrap";

const ReviewsItem = () => {
  const details = useContext(ProductContexts);
  const reviews = details.reviews || []; // تأكد إنها مصفوفة

  return (
    <div>
      {reviews.length === 0 ? (
        <p>No Comments</p>
      ) : (
        reviews.map((item, index) => (
          <div key={index} className="p-3 mb-3 bg-gray-100 rounded-lg">
            <Row>
                <img className="col-2 img-comm" src="\Profile2.png" alt="" />
                <div className="row col-10">
                    <div className="col-12">{item.reviewerName}</div>
                   <div className="col-12 email-comm">{item.reviewerEmail}</div>
                </div>
            </Row>
            
            <div className="text-yellow-500"> {item.comment}</div>
            <div className="text-yellow-500">rating: {item.rating}</div>
            <div className="email-comm">date: {item.date}</div>
            <div className="border-buttom-det"></div>
          </div>
        ))
      )}
    </div>
  );
};

export default ReviewsItem;