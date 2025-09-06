import React, { useState } from "react";
import ContactInfo from "../components/UI/ContactInfo";
import Explore from "../components/UI/Explore";
import Breadcrumb from "../components/UI/Breadcrumb";
import Testimonials from "../components/testimonials/Testimonials";

const Contact = () => {
  document.title = "Contact Us | My Website";
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.fname ||
      !formData.lname ||
      !formData.email ||
      !formData.message
    ) {
      alert("Please fill out all fields!");
      return;
    }
    console.log(formData);
    setSubmitted(true);
    setFormData({
      fname: "",
      lname: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <section className="bg-breadcrumb">
        <Breadcrumb
          title="Contact Us"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
      </section>
      <section className="contact">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              {submitted ? (
                <div
                  className="alert alert-success d-flex align-items-center"
                  role="alert"
                >
                  <div>Thank you! Your message has been sent.</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="row">
                    <div className="col-12 col-md-6">
                      <div className="form-group mb-3">
                        <label className="text-black mb-2">First name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="fname"
                          onChange={handleChange}
                          value={formData.fname}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group mb-3">
                        <label className="text-black mb-2">Last name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="lname"
                          onChange={handleChange}
                          value={formData.lname}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group mb-3">
                    <label className="text-black mb-2">Email address</label>
                    <input
                      type="text"
                      className="form-control"
                      name="email"
                      onChange={handleChange}
                      value={formData.email}
                    />
                  </div>
                  <div className="form-group mb-4">
                    <label className="text-black mb-2">Message</label>
                    <textarea
                      type="text"
                      className="form-control"
                      cols={30}
                      rows={5}
                      name="message"
                      onChange={handleChange}
                      value={formData.message}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-custom">
                    Send Message
                  </button>
                </form>
              )}
            </div>
            <div className="col-lg-5 ms-auto">
              <div className="quick-contact-item d-flex align-items-center mb-4">
                <ContactInfo Iconsize="large" textSize="large" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-light testimonials">
        <Testimonials />
      </section>
      <section className="explore bg-theme">
        <Explore />
      </section>
    </>
  );
};

export default Contact;
