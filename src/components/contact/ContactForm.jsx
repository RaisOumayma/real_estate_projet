import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

const ContactForm = () => {
  const form = useRef();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_duapufn", // ← Ton SERVICE ID
        "template_4t1oqlk", // ← Ton TEMPLATE ID
        form.current,
        "dMsFDpioqgTzRo3Z9" // ← Ton PUBLIC KEY
      )
      .then(
        (result) => {
          setSent(true);
          setError(null);
          form.current.reset();
        },
        (error) => {
          setError("Erreur lors de l'envoi. Veuillez réessayer.");
        }
      );
  };

  return (
    <section className="bg-[#E4DFDC] py-12 px-4">
      <h2 className="font-cormorant cutom-taille-2  mb-6 text-center">
        ENQUIRE
      </h2>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="w-full mx-auto space-y-6 "
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="first_name"
            type="text"
            placeholder="First Name"
            className="p-3  bg-white"
            required
          />
          <input
            name="last_name"
            type="text"
            placeholder="Last Name"
            className="p-3  bg-white"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="p-3  bg-white"
            required
          />
          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            className="p-3  bg-white"
            required
          />
        </div>
        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          className="w-full p-3  bg-white h-20"
          required
        ></textarea>
        <div className="flex items-start space-x-2 font-mulish cutom-taille-11 ">
          <input type="checkbox" required className="mt-3 " />
          <label>
            I consent to have this website store my submitted information so
            they can respond to my enquiry. I have read and agree to the{" "}
            <a href="#" className="text-black underline">
              privacy policy
            </a>
            .
          </label>
        </div>
        <button
          type="submit"
          className="font-mulish cutom-taille-4 text-white  bg-[#9F7D61] px-6 py-4 "
        >
          SEND MESSAGE
        </button>

        {/* Message de confirmation */}
        {sent && (
          <p className="text-green-600 mt-4">
            Votre message a été envoyé avec succès !
          </p>
        )}
        {error && <p className="text-red-600 mt-4">{error}</p>}
      </form>
    </section>
  );
};

export default ContactForm;
