const Products = () => {
    return (
      <section id="products" className="py-5 text-center">
        <div className="container">
          <h2 className="mb-5">Our Products</h2>
  
          <div className="row">
            <div className="col-md-4">
              <div className="card p-3">
                <img 
                  src="https://jamesandco.in/wp-content/uploads/2024/09/105.png"
                  className="product-img" 
                  alt="iphone 13"
                />
                <h5 className="mt-3">iPhone 13</h5>
                <p>Budget friendly</p>
              </div>
            </div>
  
            <div className="col-md-4">
              <div className="card p-3">
                <img 
                  src="https://aspireinnovate.in/cdn/shop/files/pink_1080x1080.png?v=1746624392"
                  className="product-img" 
                  alt="iphone 15"
                />
                <h5 className="mt-3">iPhone 15</h5>
                <p>Balanced performance</p>
              </div>
            </div>
  
            <div className="col-md-4">
              <div className="card p-3">
                <img 
                  src="https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/317434_0_iUBrKWxfg.png?updatedAt=1757529567127"
                  className="product-img" 
                  alt="iphone 17 pro"
                />
                <h5 className="mt-3">iPhone 17 Pro</h5>
                <p>Ultimate flagship</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default Products;