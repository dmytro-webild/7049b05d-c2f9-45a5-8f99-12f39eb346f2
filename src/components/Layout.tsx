import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="hairlines">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Grand Hotel"
          cta={{
            text: "Reserve a suite",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="hairlines">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Grand Hotel"
          email="stay@grandhotel.com"
          address={[
            "742 Grand Avenue",
            "City Center"
          ]}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Suites",
                  href: "#services"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Reservations",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "Arrival & FAQ",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Hotel Overview",
                  href: "#metrics-plus-count"
                },
                {
                  text: "Guest Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Legal & Media",
              links: [
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 Grand Hotel. All rights reserved."
          toTopText="To top"
          phone=""
        />
      </footer>
    </div>
  );
}
