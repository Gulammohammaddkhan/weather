import React from "react";
import { FaMapLocationDot } from "react-icons/fa6";
import { SiGooglesheets } from "react-icons/si";
import { IoCalendarSharp } from "react-icons/io5";
import gateway from "@/public/Image/Gateway.png";
import marineDrive from "@/public/Image/MarineDrive.png";
import juhu from "@/public/Image/Juhu.png";

export const featuresData = [
  {
    id: 1,
    icon: <FaMapLocationDot />,
    heading: "Explore Places",
    desc: "Discover popular attractions and hidden gems",
  },
  {
    id: 2,
    icon: <SiGooglesheets />,
    heading: "Read Articles",
    desc: "Read interesting articles about places",
  },
  {
    id: 3,
    icon: <IoCalendarSharp />,
    heading: "Find Events",
    desc: "Discover upcoming events happenning in the city.",
  },
];

export const cardDetail = [
  {
    id: 1,
    image: gateway,
    heading: "Gateway of India",
    desc: "Iconic monument and a synbol of Mumbai",
  },
  {
    id: 2,
    image: marineDrive,
    heading: "Marine Drive",
    desc: "The Queen's necklace of Mumbai",
  },
  {
    id: 3,
    image: juhu,
    heading: "Juhu Beach",
    desc: "Famous beach known for its vibrant atmosphere",
  },
];
