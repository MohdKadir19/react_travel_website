import React from "react";
import Title from "./Title";

const Breadcrumb = ({ title, subtitle }) => {
  return (
    <>
      <Title
        textColor="light"
        fontSize="lg"
        title={title}
        subtitle={subtitle}
      />
    </>
  );
};

export default Breadcrumb;
