import "./App.css";
import logoSvg from "./images/logo.svg";
import computerSvg from "./images/image-computer.png";
import devices from "./images/image-devices.png";
import blacklistSvg from "./images/icon-blacklist.svg";
import textSvg from "./images/icon-text.svg";
import previewSvg from "./images/icon-preview.svg";
import hamburgerMenuSvg from "./images/menu-outline.svg";
import menuCloseSvg from "./images/close-outline.svg";

import googleLogo from "./images/logo-google.png";
import ibmLogo from "./images/logo-ibm.png";
import microsoftLogo from "./images/logo-microsoft.png";
import hpLogo from "./images/logo-hp.png";
import vectorLogo from "./images/logo-vector-graphics.png";

import facebookLogo from "./images/icon-facebook.svg";
import instaLogo from "./images/icon-instagram.svg";
import twitterLogo from "./images/icon-twitter.svg";

import { useState } from "react";
import { useMediaQuery } from "react-responsive";

export default function App() {
  const isMobile = useMediaQuery({
    query: "(max-width: 576px)",
  });

  return (
    <main>
      <Navigation isMobile={isMobile} />
      <Hero />
      <Snippets />
      <Features />
      <AccessAnywhere />
      <SuperCharge />
      <References />
      <CTA />
      <Footer />
    </main>
  );
}

function Navigation({ isMobile }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleMenuBtn() {
    setIsMenuOpen(!isMenuOpen);
  }

  function handleNavLink(e) {
    e.preventDefault(); // prevent default anchor behavior if it's a link
    const targetId = e.currentTarget.getAttribute("href")?.replace("#", "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const offset = 100;
      const topPosition =
        targetElement.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: topPosition,
        behavior: "smooth",
      });
    }
  }

  return (
    <header>
      {isMobile ? (
        <div className={`nav ${isMenuOpen ? "bg-gray-300" : ""}`}>
          {isMobile && (
            <img
              src={isMenuOpen ? menuCloseSvg : hamburgerMenuSvg}
              alt="navigation button"
              className="w-10 cursor-pointer hover:opacity-50"
              onClick={handleMenuBtn}
            />
          )}
          {isMobile && isMenuOpen && (
            <div className="nav__links">
              <a href="#features" className="nav__link" onClick={handleNavLink}>
                Features
              </a>
              <a href="#access" className="nav__link" onClick={handleNavLink}>
                Access
              </a>
              <a
                href="#supercharge"
                className="nav__link"
                onClick={handleNavLink}
              >
                Supercharge
              </a>
              <a
                href="#references"
                className="nav__link"
                onClick={handleNavLink}
              >
                References
              </a>
            </div>
          )}
        </div>
      ) : (
        <div className="nav">
          <div className="nav__links">
            <a href="#features" className="nav__link" onClick={handleNavLink}>
              Features
            </a>
            <a href="#access" className="nav__link" onClick={handleNavLink}>
              Access
            </a>
            <a
              href="#supercharge"
              className="nav__link"
              onClick={handleNavLink}
            >
              Supercharge
            </a>
            <a href="#references" className="nav__link" onClick={handleNavLink}>
              References
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <img src={logoSvg} alt="Logo" className="hero__logo" />
        <h3>A history of everything you copy</h3>
        <p>
          Clipboard allows you to track and organize everything you copy.
          Instantly access your clipboard on all your devices.
        </p>
        <Buttons />
      </div>
    </section>
  );
}
function Buttons() {
  return (
    <div className="button-container">
      <a href="-" className="hero__button bg-strongCyan">
        Download for iOS
      </a>
      <a href="-" className="hero__button">
        Download for Mac
      </a>
    </div>
  );
}

function Snippets() {
  return (
    <section>
      <div className="container ">
        <h3>Keep track of your snippets.</h3>
        <p className="mb-24 text-xl leading-9">
          Clipboard instantly stores any item you copy in the cloud, meaning you
          can access you snippets immediately on all your devices. Our Mac and
          iOS apps will help you organize everything.
        </p>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features">
      <div className="container mb-20">
        <div className="features__wrapper">
          <div className="md:w-1/2">
            <img
              src={computerSvg}
              alt="computer"
              className="md:absolute top-0 right-[50%]"
            />
          </div>
          <div className="features__item-container">
            <FeaturesItem headingContent={"Quick Search"}>
              Easily search your snippets by content, category, web adress,
              application, and more.
            </FeaturesItem>
            <FeaturesItem headingContent={"iCloud Sync"}>
              Instantly saves and syncs snippets across al your devices.
            </FeaturesItem>
            <FeaturesItem headingContent={"Completely History"}>
              Retrieve any snippets from the first moment you started using the
              app.
            </FeaturesItem>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesItem({ headingContent, children }) {
  return (
    <div role="item">
      <h5>{headingContent}</h5>
      <p className="max-w-md text-grayishBlue">{children}</p>
    </div>
  );
}

function AccessAnywhere() {
  return (
    <section id="access">
      <div className="container ">
        <h3>Access Clipboard Anywhere</h3>
        <p className="mb-24 text-xl leading-9">
          Whether you`re on the go, or at your computer, you can access all your
          Clipboard snippets in a few simple clicks.
        </p>

        <img src={devices} alt="a tablet and phone" className="mx-auto" />
      </div>
    </section>
  );
}

function SuperCharge() {
  return (
    <section id="supercharge">
      <div className="container">
        <h3>Supercharge your work flow</h3>
        <p className="mb-16  leading-9">
          We`ve got the tools to boost your productivity.
        </p>

        <div className="supercharge__item-container">
          <SuperchargeItem
            headingContent={"Create Blacklists"}
            imgUrl={blacklistSvg}
          >
            Easily search your snippets by content, category, web address,
            application, and more.
          </SuperchargeItem>
          <SuperchargeItem
            headingContent={"Plain Text Snippets"}
            imgUrl={textSvg}
          >
            Remove unwated formatting from copied text for a consistent look.
          </SuperchargeItem>
          <SuperchargeItem headingContent={"Sneak Preview"} imgUrl={previewSvg}>
            Quick preview of all snippets on your Clipboard for easy access.
          </SuperchargeItem>
        </div>
      </div>
    </section>
  );
}

function SuperchargeItem({ imgUrl, headingContent, children }) {
  return (
    <div className="supercharge__item">
      <img src={imgUrl} alt="section icon" className="mb-6" />
      <h5>{headingContent}</h5>
      <p className="max-w-md text-xl ">{children}</p>
    </div>
  );
}

function References() {
  return (
    <section id="references">
      <div className="references__container">
        <img src={googleLogo} alt="google" />
        <img src={ibmLogo} alt="ibm" />
        <img src={microsoftLogo} alt="microsoft" />
        <img src={hpLogo} alt="HP" />
        <img src={vectorLogo} alt="Vector Graphics" />
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section>
      <div className="container my-20">
        <h3>Clipboard for iOS and MacOS</h3>
        <p className="max-w-md text-xl">
          Available for free on the App Store. Download for Mac or iOS, sync
          with iCloud and you`re ready to start adding to your clipboard.
        </p>
        <Buttons />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-50">
      <div className="container my-0">
        <div className="footer__wrapper">
          <img src={logoSvg} alt="clipboard logo" className="scale-50" />

          <div className="footer__wrapper flex-1 mb-10 gap-6 md:mb-0 mb:gap-0 text-grayishBlue">
            <div className="footer__menu-container">
              <div className="flex flex-col gap-4 text-center md:text-left">
                <div>
                  <a href="#" className="hover:text-strongCyan">
                    FAQs
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-strongCyan">
                    Contact Us
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-4 text-center md:text-left">
                <div>
                  <a href="#" className="hover:text-strongCyan">
                    Privacy & Policy
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-strongCyan">
                    Press Kit
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-4 text-center md:text-left">
                <div>
                  <a href="#" className="hover:text-strongCyan">
                    Install Guide
                  </a>
                </div>
              </div>
            </div>

            <div className="footer__socials">
              <a href="-">
                <img
                  src={facebookLogo}
                  alt=""
                  className="hover:duration-200 ficon"
                />
              </a>
              <a href="-">
                <img
                  src={instaLogo}
                  alt=""
                  className="hover:duration-200 ficon"
                />
              </a>
              <a href="-">
                <img
                  src={twitterLogo}
                  alt=""
                  className="hover:duration-200 ficon"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
