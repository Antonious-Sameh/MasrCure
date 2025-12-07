import React from "react";
import { Helmet } from "react-helmet";
import PageTransition from "@/components/PageTransition";
import Booking from "@/components/Booking";

const AppointmentsPage = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>Book a Home Visit - MasrCure | احجز زيارة منزلية</title>
        <meta
          name="description"
          content="Schedule your home visit with the MasrCure team. Use our easy online booking system."
        />
      </Helmet>
      <div className="pt-16">
        <Booking />
      </div>
    </PageTransition>
  );
};

export default AppointmentsPage;
