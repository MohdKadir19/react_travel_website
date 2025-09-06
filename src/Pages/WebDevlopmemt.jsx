import React from "react";
import Breadcrumb from "../components/UI/Breadcrumb";
import Explore from "../components/UI/Explore";

const WebDevlopmemt = () => {
  return (
    <>
      <section className="bg-breadcrumb">
        <Breadcrumb
          title="Web Development"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
      </section>
      <section className="web">
        <div className="container">
          <div className="row">
            <div className="col-12">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta,
              ea officia aut dolor laboriosam beatae numquam vel tempore debitis
              voluptates praesentium veniam sint minima labore! Possimus sint,
              minima error ea, vero repellendus veritatis accusantium magnam
              nulla magni quia officiis quas sunt! Facere perferendis nihil
              distinctio culpa. Iste nihil doloremque facilis debitis similique
              possimus consequuntur impedit nostrum nisi soluta fuga nam
              temporibus, labore quidem distinctio. Optio saepe impedit aliquam
              rerum explicabo delectus reiciendis illo modi beatae laudantium,
              quaerat sed quisquam consequuntur velit! Pariatur veniam facilis
              reiciendis reprehenderit. Eveniet dolorum quis sapiente,
              perspiciatis laboriosam, quae soluta obcaecati, in quisquam
              voluptatibus enim. Debitis!
            </div>
          </div>
        </div>
      </section>
      <section className="explore bg-theme">
        <Explore />
      </section>
    </>
  );
};

export default WebDevlopmemt;
