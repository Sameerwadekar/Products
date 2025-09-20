import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Products({ link, ...data }) {
  let { categoryName } = useParams();
  let [products, setProducts] = useState({ products: [] });
  let [loading, setLoading] = useState(true);

  let loadingBodyStyle = {
    height: "100vh",
    position: "absolute",
    translate: "transform(-50%,-50%)",
    top: "50%",
    left: "50%",
  };

  useEffect(() => {
    link = categoryName ? link + categoryName : link;
    fetch(link)
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
          setProducts(data);
          setLoading(false);
        }, 2000);
        return data;
      });
  }, [loading]);

  return loading ? (
    <>
      <div style={loadingBodyStyle}>
        <div
          className="spinner-border text-primary"
          style={{
            height: "80px",
            width: "80px",
            borderWidth: "8px",
          }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    </>
  ) : (
    <>
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4">Our Products</h2>
        <div className="row g-4">
          {products.products.map((value, index) => {
            return (
              <div key={index} className="col-md-4 col-lg-3 col-sm-6">
                <div className="card h-100 shadow-sm border-0">
                  <img
                    className="card-img-top p-3"
                    src={value.images[0]}
                    alt={value.title}
                    height={200}
                    style={{ objectFit: "contain" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-semibold">{value.title}</h5>
                    <p className="card-text text-muted small flex-grow-1">
                      {value.description.slice(0, 80)}...
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="fw-bold text-success">
                        ${value.price}
                      </span>
                      <button className="btn btn-sm btn-primary">
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Products;
