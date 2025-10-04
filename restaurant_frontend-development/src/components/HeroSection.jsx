import React, { useState } from "react";
import { Typography } from "@material-tailwind/react";
import img1 from "../assets/homeImg1.jpg";
import img2 from "../assets/homeImg2.jpg";
import img3 from "../assets/homeImg3.jpg";
import swimPool from "../assets/swimPool.jpg";
import Review from "./Review";
import AppButton from "./AppButton";
import { useNavigate } from "react-router-dom";
import BookingTabs from "./BookingTabs";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const  { t }  = useTranslation();

  const handleBookingData = (data) => {
    setBookingData(data);
    navigate("/hotel", { state: data });
  };

  return (
    <div className="ml-10 mr-10">
      <div className="mt-19.5">
        <BookingTabs onBookingSubmit={handleBookingData} />
        <div className="flex gap-100 mt-5">
          <div className="flex-1">
            <Typography className="font-mono text-gray-500 text-left">
              {t("heroSection.luxuryResort")}
            </Typography>

            <Typography
              className="text-left font-serif mb-2"
              color="black-light"
              variant="h2"
            >
              {t("heroSection.relaxInHotel")}
            </Typography>
            <Typography
              className="text-left mt-4 font-normal !text-lg !text-gray-500"
              dangerouslySetInnerHTML={{ __html: t("heroSection.welcomeMessage") }}
            />
            <Typography
              className="ml-1 underline text-left mt-4 font-normal !text-lg text-fuchsia-950 cursor-pointer"
              onClick={() => navigate("/hotel", { state: bookingData })}
            >
              {t("heroSection.viewRooms")}
            </Typography>
            <div className="mt-4 text-left">
              <AppButton
                className="rounded-none w-35"
                title={t("heroSection.bookYourStay")}
                onClick={() => navigate("/hotel", { state: bookingData })}
              ></AppButton>
            </div>
          </div>

          <div
            className="image-stack"
            style={{ position: "relative", width: "35%" }}
          >
            <div
              className="image-stack__item image-stack__item--bottom"
              style={{
                position: "absolute",
                right: "0",
                top: "0",
                width: "60%",
                zIndex: -1,
              }}
            >
              <img
                src={img3}
                alt=""
                style={{ width: "100%", display: "block" }}
              />
            </div>
            <div
              className="image-stack__item image-stack__item--top"
              style={{
                paddingTop: "10px",
                paddingRight: "10%",
                width: "60%",
              }}
            >
              <img
                src={img1}
                alt=""
                style={{ width: "100%", display: "block" }}
              />
            </div>
            <div
              className="image-stack__item image-stack__item--top-bottom"
              style={{
                position: "relative",
                width: "60%",
                zIndex: -1,
              }}
            >
              <img
                src={img2}
                alt=""
                style={{ width: "100%", display: "block" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="mt-10 bg-[#141214]">
          <div className="flex gap-30">
            <div className="image-stack flex-1">
              <div className="h-full">
                <img src={swimPool} alt="" className="h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 p-10">
              <Typography className="font-mono text-gray-500 text-left">
                {t("heroSection.luxuryResort")}
              </Typography>

              <Typography
                className="text-left font-serif mb-2"
                color="white"
                variant="h2"
              >
                {t("heroSection.roomsWithPool")}
              </Typography>
              <Typography
                className="text-left mt-4 font-normal !text-lg !text-gray-500"
                dangerouslySetInnerHTML={{ __html: t("heroSection.poolDescription") }}
              />
              <div className="mt-4 text-left">
                <Review />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;