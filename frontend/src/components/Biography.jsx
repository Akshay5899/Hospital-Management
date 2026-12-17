import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
            ZeeCare Medical Institute is a patient-focused healthcare provider
            offering coordinated medical, diagnostic, surgical, and rehabilitative
            services. Our physicians, nurses, and support teams work together to
            provide attentive and dependable care at every stage of treatment.
          </p>
          <p>
            We combine modern facilities with clear communication, respectful
            service, and evidence-based care. Each patient receives a personalized
            plan designed around their health needs and long-term well-being.
          </p>
          <p>
            From routine checkups and specialist consultations to emergency support,
            ZeeCare is committed to making quality healthcare accessible and reassuring.
          </p>
        </div>
      </div>
    </>
  );
};

export default Biography;
