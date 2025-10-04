import React from "react";
import { Rating, Typography, Avatar } from "@material-tailwind/react";
import { useTranslation } from "react-i18next";

export function DefaultRating() {
  return <Rating value={4} size="sm" />;
}

export function AvatarDefault() {
  return (
    <Avatar
      src="https://docs.material-tailwind.com/img/face-2.jpg"
      alt="avatar"
      className="avatar"
    />
  );
}

function Review() {
  const { t } = useTranslation();

  return (
    <div>
      <div className="mt-10">
        <DefaultRating />
        <Typography
          className="text-left text-sm mt-4 font-normal !text-gray-500"
          dangerouslySetInnerHTML={{ __html: t("review.text") }}
        />
      </div>
      <div
        className="avatar-container mt-2"
        style={{ display: "flex", alignItems: "center" }}
      >
        <AvatarDefault />
        <Typography
          className="text-left text-sm font-normal text-purple-600"
          style={{ marginLeft: "10px" }}
        >
          {t("review.author")},
        </Typography>
        <Typography
          className="text-left text-sm font-normal !text-gray-500"
          style={{ marginLeft: "2px" }}
        >
          {t("review.role")}
        </Typography>
      </div>
    </div>
  );
}

export default Review;