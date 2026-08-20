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
                <span className="logo-plate">
                    <img src={src} alt={alt} />
                </span>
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

    .logo-plate {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: #050505;
        border-radius: 12px;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
        overflow: hidden;
    }

    img {
        display: block;
        width: 100%;
        height: auto;
        object-fit: contain;
    }

    &.horizontal {
        .logo-plate {
            padding: 0.35rem 0.55rem;
            max-width: 176px;
        }

        img {
            max-height: 36px;
            width: auto;
        }

        @media screen and (max-width: 600px) {
            .logo-plate {
                max-width: 140px;
                padding: 0.28rem 0.45rem;
            }

            img {
                max-height: 30px;
            }
        }
    }

    &.stacked {
        .logo-plate {
            padding: 0.65rem 0.85rem 0.75rem;
            max-width: 160px;
        }

        img {
            max-height: 132px;
            width: auto;
        }

        @media screen and (max-width: 600px) {
            .logo-plate {
                max-width: 128px;
                padding: 0.5rem 0.65rem 0.55rem;
            }

            img {
                max-height: 108px;
            }
        }
    }
`;

export default Logo;
