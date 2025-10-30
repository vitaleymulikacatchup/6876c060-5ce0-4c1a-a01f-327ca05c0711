"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Star, Bed, Sparkles, MessageSquare, Users, Award } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            {"name": "Rooms", "id": "rooms"},
            {"name": "Amenities", "id": "amenities"},
            {"name": "About", "id": "about"},
            {"name": "Reviews", "id": "reviews"},
            {"name": "Contact", "id": "contact"}
          ]}
          brandName="Grand Azure Hotel"
          logoAlt="Grand Azure Hotel Logo"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Experience Luxury Beyond Compare"
          description="Indulge in world-class hospitality at Grand Azure Hotel, where every detail is crafted for your perfect stay"
          tag="5-Star Luxury"
          tagIcon={Star}
          buttons={[
            {"text": "Book Your Stay", "href": "contact"},
            {"text": "Explore Rooms", "href": "rooms"}
          ]}
          imageSrc="https://images.pexels.com/photos/1755288/pexels-photo-1755288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury hotel lobby with modern elegant interior"
          imagePosition="right"
          fixedMediaHeight={true}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Grand Azure Hotel"
          description={[
            "Located in the heart of the city's most prestigious district, Grand Azure Hotel represents the pinnacle of luxury hospitality.",
            "Our commitment to exceptional service and attention to detail has made us the preferred choice for discerning travelers worldwide."
          ]}
          buttons={[
            {"text": "Learn More", "href": "amenities"}
          ]}
          showBorder={true}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardOne
          title="Luxury Accommodations"
          description="Choose from our collection of elegantly appointed rooms and suites"
          tag="Featured Rooms"
          tagIcon={Bed}
          products={[
            {
              "id": "1",
              "name": "Deluxe Ocean View",
              "price": "$299/night",
              "imageSrc": "https://images.pexels.com/photos/31817153/pexels-photo-31817153.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Deluxe room with ocean view and luxury bedding"
            },
            {
              "id": "2",
              "name": "Executive Suite",
              "price": "$599/night",
              "imageSrc": "https://images.pexels.com/photos/14917460/pexels-photo-14917460.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Executive suite with separate living area"
            },
            {
              "id": "3",
              "name": "Presidential Suite",
              "price": "$1299/night",
              "imageSrc": "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Presidential suite with panoramic city views"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardOne
          title="World-Class Amenities"
          description="Experience unparalleled comfort with our premium facilities and services"
          tag="Amenities"
          tagIcon={Sparkles}
          features={[
            {
              "title": "Azure Spa & Wellness",
              "description": "Rejuvenate your body and mind with our full-service spa featuring therapeutic treatments",
              "imageSrc": "https://images.pexels.com/photos/6957079/pexels-photo-6957079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Luxury spa treatment room with modern amenities"
            },
            {
              "title": "Signature Restaurant",
              "description": "Savor exquisite cuisine crafted by world-renowned chefs in our award-winning restaurant",
              "imageSrc": "https://images.pexels.com/photos/2291636/pexels-photo-2291636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Elegant fine dining restaurant interior"
            },
            {
              "title": "Infinity Pool Deck",
              "description": "Relax by our stunning infinity pool with panoramic views of the city skyline",
              "imageSrc": "https://images.pexels.com/photos/2149421/pexels-photo-2149421.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Infinity pool with city skyline views"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardThree
          title="Guest Experiences"
          description="Discover what our guests say about their exceptional stays"
          tag="Reviews"
          tagIcon={MessageSquare}
          testimonials={[
            {
              "id": "1",
              "name": "Sarah",
              "handle": "@sarah_travels",
              "testimonial": "Absolutely stunning hotel! The service was impeccable and the ocean view from our suite was breathtaking. Will definitely return.",
              "imageSrc": "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of Sarah"
            },
            {
              "id": "2",
              "name": "Michael",
              "handle": "@mike_business",
              "testimonial": "Perfect for business trips. The executive lounge and meeting facilities exceeded all expectations. Professional staff throughout.",
              "imageSrc": "https://images.pexels.com/photos/3777565/pexels-photo-3777565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of Michael"
            },
            {
              "id": "3",
              "name": "Elena",
              "handle": "@elena_luxury",
              "testimonial": "The spa treatments were divine and the restaurant's cuisine was world-class. Every detail was perfect for our anniversary.",
              "imageSrc": "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of Elena"
            },
            {
              "id": "4",
              "name": "David",
              "handle": "@david_explorer",
              "testimonial": "From the moment we arrived, we felt like royalty. The concierge team arranged everything perfectly for our city exploration.",
              "imageSrc": "https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of David"
            },
            {
              "id": "5",
              "name": "Maria",
              "handle": "@maria_lifestyle",
              "testimonial": "The attention to detail is remarkable. From the luxury linens to the personalized service, everything exceeded our expectations.",
              "imageSrc": "https://images.pexels.com/photos/3184420/pexels-photo-3184420.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of Maria"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Our Dedicated Team"
          description="Meet the professionals committed to making your stay exceptional"
          tag="Team"
          tagIcon={Users}
          members={[
            {
              "id": "1",
              "name": "James Mitchell",
              "role": "General Manager",
              "imageSrc": "https://images.pexels.com/photos/3770106/pexels-photo-3770106.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of James Mitchell, General Manager"
            },
            {
              "id": "2",
              "name": "Sophie Chen",
              "role": "Guest Relations",
              "imageSrc": "https://images.pexels.com/photos/6474521/pexels-photo-6474521.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of Sophie Chen, Guest Relations Manager"
            },
            {
              "id": "3",
              "name": "Marco Rodriguez",
              "role": "Executive Chef",
              "imageSrc": "https://images.pexels.com/photos/6937428/pexels-photo-6937428.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "imageAlt": "Portrait of Marco Rodriguez, Executive Chef"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted Hospitality Network"
          description="Part of the world's most prestigious hotel partnerships"
          tag="Partners"
          tagIcon={Award}
          logos={[
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/17394906/pexels-photo-17394906.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
          speed={35}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Reserve Your Stay"
          description="Contact our reservations team to book your luxury experience at Grand Azure Hotel"
          inputs={[
            {"name": "name", "type": "text", "placeholder": "Full Name", "required": true},
            {"name": "email", "type": "email", "placeholder": "Email Address", "required": true},
            {"name": "phone", "type": "tel", "placeholder": "Phone Number", "required": false},
            {"name": "checkin", "type": "date", "placeholder": "Check-in Date", "required": true},
            {"name": "checkout", "type": "date", "placeholder": "Check-out Date", "required": true}
          ]}
          textarea={{
            "name": "message",
            "placeholder": "Special requests or preferences...",
            "rows": 4,
            "required": false
          }}
          buttonText="Submit Reservation"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              "title": "Accommodations",
              "items": [
                {"label": "Deluxe Rooms", "href": "rooms"},
                {"label": "Executive Suites", "href": "rooms"},
                {"label": "Presidential Suite", "href": "rooms"}
              ]
            },
            {
              "title": "Services",
              "items": [
                {"label": "Spa & Wellness", "href": "amenities"},
                {"label": "Fine Dining", "href": "amenities"},
                {"label": "Concierge", "href": "contact"},
                {"label": "Event Planning", "href": "contact"}
              ]
            },
            {
              "title": "Information",
              "items": [
                {"label": "About Us", "href": "about"},
                {"label": "Guest Reviews", "href": "reviews"},
                {"label": "Contact", "href": "contact"},
                {"label": "Location", "href": "contact"}
              ]
            }
          ]}
          copyrightText="© 2025 Grand Azure Hotel. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}