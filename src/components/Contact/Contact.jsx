import React from "react";
import "./Contact.css";
import msg from "/msg.png";
import mail from "/mail.png";
import phone from "/phone.png";
import location from "/location.png";
import rightarr from "/rightarr.png";

const Contact = () => {

     const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "5ec9bd7d-7f0d-40a6-9422-3e4a0edaa41d");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };



  return (
    <div className="contact">
      <div className="contact-col">
        <h3>Send us a message <img src={msg} alt="" /></h3>
        <p>Feel free to reach out through contact form or find our contact
          information below. Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.</p>
          <ul>
            <li><img src={mail} alt="" /> Contact@Vishurajput.dev</li>
            <li><img src={phone} alt="" /> +1 123-456-7890</li>
            <li><img src={location} alt="" /> 77 Massachusetts Ave, Cambridge <br />MA 01239, United States</li>
          </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
            <label >Your Name</label>
            <input type="text" name="name" placeholder="Enter your name" required/>
            <label>Phone Number</label>
            <input type="tel" name="phone" placeholder="Enter your phone number" required/>
            <label>Write your message here</label>
            <textarea name="message" rows="6" placeholder="Enter your mesage" required></textarea>
            <button type="submit" className="btn dark-btn">Submit Now <img src={rightarr}
             alt="" /></button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
