import React from "react";
import { Link } from "react-router-dom";
import logoHorizontal from "../assets/media/logo-horizontal.png";
import logoStacked from "../assets/media/logo-stacked.png";
import styled from "styled-components";

/**
 * @param {"horizontal" | "stacked"} variant
 * horizontal → navbar / dashboard header
 * stacked → login, register, footer, side drawers
 */
const Logo = ({ variant = "horizontal", to = "/", className = "" }) => {
    const src = variant === "stacked" ? logoStacked : logoHorizontal;
    const alt =
        variant === "stacked"
            ? "AdiVerse logo"
            : "AdiVerse — Job Portal";

    return (
        <Wrapper
            className={`${variant} ${className}`.trim()}
            data-variant={variant}
        >
            <Link to={to} aria-label="AdiVerse home">
                <img src={src} alt={alt} />
            </Link>
        </Wrapper>
    );
};

const Wrapper = styled.div`
    display: inline-flex;
    align-items: center;
    line-height: 0;

    a {
        display: inline-flex;
        align-items: center;
        text-decoration: none;
    }

    img {
        display: block;
        width: auto;
        height: auto;
        object-fit: contain;
        background: transparent;
    }

    &.horizontal img {
        max-height: 40px;
        max-width: 180px;

        @media screen and (max-width: 600px) {
            max-height: 32px;
            max-width: 140px;
        }
    }

    &.stacked img {
        max-height: 140px;
        max-width: 160px;

        @media screen and (max-width: 600px) {
            max-height: 112px;
            max-width: 128px;
        }
    }
`;

export default Logo;
