import React from "react";

const Title = ({
  title,
  subtitle,
  align = "center",
  textColor = "dark",
  fontSize = "md",
}) => {
  const alignmentClass =
    align === "left"
      ? "text-left"
      : align === "right"
      ? "text-right"
      : "text-center";
  const fontSizeClass = fontSize === "lg" ? "display-4" : "";
  return (
    <>
      <div className="row justify-content-center">
        <div className={`col-lg-12 ${alignmentClass}`}>
          <h2
            className={`${
              textColor === "light"
                ? "text-white mb-2"
                : "section-title text-dark mb-3"
            } ${alignmentClass} ${fontSizeClass}`}
          >
            {title}
          </h2>
          <p
            className={`w-lg-50 w_100 mx-auto ${
              textColor === "light" ? "text-white" : "text-dark"
            }`}
          >
            {subtitle}
          </p>
        </div>
      </div>
    </>
  );
};

export default Title;
