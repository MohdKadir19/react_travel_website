import React from "react";
import { AiOutlineHome, AiOutlineMail, AiOutlinePhone } from "react-icons/ai";
import { contactInfoData } from "../../API/commanData";

const ContactInfo = ({ Iconsize = "small", textSize = "small" }) => {
  //console.log(contactInfoData[0].contact);
  const iconInfo = {
    AiOutlineHome: <AiOutlineHome />,
    AiOutlinePhone: <AiOutlinePhone />,
    AiOutlineMail: <AiOutlineMail />,
  };
  const IconsizeClass = Iconsize === "large" ? "h1 me-4" : "lead me-2";
  const textSizeClass = textSize === "large" ? "info" : "";
  const spacingClass = textSize === "large" ? "mb-5" : "";
  return (
    <>
      <ul className="list-unstyled">
        <li className={`address d-flex align-items-center ${spacingClass}`}>
          <span className={`${IconsizeClass}`}>
            {iconInfo[contactInfoData[0].contactIcon]}
          </span>
          <span className={`${textSizeClass}`}>
            {contactInfoData[0].contact}
          </span>
        </li>
        <li className={`phone d-flex align-items-center ${spacingClass}`}>
          <span className={`${IconsizeClass}`}>
            {iconInfo[contactInfoData[1].contactIcon]}
          </span>
          <a
            href={`tel:${contactInfoData[1].contact}`}
            className={`text-dark text-decoration-none ${textSizeClass}`}
          >
            {contactInfoData[1].contact}
          </a>
        </li>
        <li className="email d-flex align-items-center">
          <span className={`${IconsizeClass}`}>
            {iconInfo[contactInfoData[2].contactIcon]}
          </span>
          <a
            href={`mailto:${contactInfoData[2].contact}`}
            className={`text-dark text-decoration-none ${textSizeClass}`}
          >
            {contactInfoData[2].contact}
          </a>
        </li>
      </ul>
    </>
  );
};

export default ContactInfo;
