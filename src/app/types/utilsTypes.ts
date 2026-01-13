import { StaticImageData } from "next/image";
import React from "react";

export type ServicesType = {
    title: string;
    description: string;
    duration: string;
    price: string;
    icon: React.ReactNode;
    linkText: string;
}

export type BrandType = {
    name: string;
    logo: StaticImageData;
}

export type ReviewType = {
    name: string;
    description: string;
    review: string;
    picture: React.ReactNode;
}