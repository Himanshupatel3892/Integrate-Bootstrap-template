const Contact = () => {
    return (
      <section id="contact" className="py-5 bg-light">
        <div className="container text-center">
          <h2>Contact Us</h2>
  
          <input className="form-control my-2" placeholder="Your Name" />
          <input className="form-control my-2" placeholder="Email" />
          <textarea className="form-control my-2" placeholder="Message"></textarea>
  
          <button className="btn btn-dark mt-3">Submit</button>
        </div>
      </section>
    );
  };
  export default Contact;