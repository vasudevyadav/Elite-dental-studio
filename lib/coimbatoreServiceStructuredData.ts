import type { ServiceStructuredData } from "./serviceStructuredData";

// Coimbatore service schemas supplied in the Elite Dental Studio schema document.
export const coimbatoreServiceStructuredData: Record<string, ServiceStructuredData> = {
  "root-canal-treatment-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/endodontics-1-scaled.webp",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore",
        name: "Root Canal Treatment in Coimbatore | Elite Dental Studio",
        description:
          "Looking for root canal treatment in Coimbatore? Get expert endodontic care at Elite Dental Studio to treat tooth infections and preserve your natural teeth.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/endodontics-1-scaled.webp",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id":
          "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore#procedure",
        name: "Root Canal Treatment in Coimbatore",
        alternateName: "Endodontics",
        description:
          "Root canal treatment can save your natural tooth instead of losing it to extraction. The endodontics team at Elite Dental Studio confirms the infection with a proper clinical check and X-ray before any treatment begins.",
        url: "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/endodontics-1-scaled.webp",
        bodyLocation: "Tooth",
        howPerformed:
          "Clinical Check: Dentist examines the tooth and surrounding gum. X-Ray Diagnosis: Confirms the extent of infection inside the tooth. Pulp Removal: Infected pulp is carefully removed from the tooth. Canal Cleaning: Root canals are cleaned and shaped thoroughly. Filling and Sealing: Tooth is filled and sealed to prevent reinfection. Crown Placement: A crown or filling restores strength and function.",
        preparation:
          "X-ray and clinical check confirm infection before any procedure starts. The area is numbed before the procedure.",
        followup:
          "Mild soreness or sensitivity for a few days is normal and manageable. Avoid biting hard foods on the treated tooth until the crown is placed. Keep the area clean and attend your follow-up visit. Report swelling or discomfort that worsens after the first day.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/root-canal-treatment-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How painful is root canal treatment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Modern root canal treatment is generally comfortable, since the area is numbed before the procedure. Some mild soreness is normal for a few days after, and this fades with time.",
            },
          },
          {
            "@type": "Question",
            name: "How long does root canal treatment take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most cases are completed in one or two visits, depending on the tooth and the extent of infection. Your endodontist confirms the number of visits after your X-ray.",
            },
          },
          {
            "@type": "Question",
            name: "Can a root canal-treated tooth get infected again?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's uncommon but possible if the seal is compromised or hygiene is poor. Regular checkups and good oral care help protect the treated tooth long-term.",
            },
          },
          {
            "@type": "Question",
            name: "Is root canal treatment better than extraction?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Root canal treatment saves your natural tooth, while extraction removes it. Your dentist recommends the right option after checking the extent of damage.",
            },
          },
          {
            "@type": "Question",
            name: "How long does a root canal-treated tooth typically last?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "With proper oral hygiene, a treated tooth can last up to 10 years. Your dentist can guide you on care to help it last longer.",
            },
          },
        ],
      },
    ],
  },
  "dental-implants-treatment-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/dental-implant-scaled.webp",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id":
          "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore",
        name: "Dental Implants Treatment in Coimbatore | Elite Dental Studio",
        description:
          "If you're missing one or more teeth, dental implants treatment in Coimbatore replaces the root itself, not just the visible tooth. Our expert prosthodontics and implantology team checks your gum health, bone support and bite first.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/dental-implant-scaled.webp",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id":
          "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore#procedure",
        name: "Dental Implants Treatment in Coimbatore",
        description:
          "Dental implants treatment replaces the root itself, not just the visible tooth. The prosthodontics and implantology team checks your gum health, bone support and bite first. Single tooth, multiple teeth or full mouth solutions are available.",
        url: "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/dental-implant-scaled.webp",
        bodyLocation: "Jawbone",
        howPerformed:
          "Consultation and Assessment: X-ray, bone check and treatment planning. Bone Grafting, If Needed: Added support followed by a healing period. Implant Placement: Titanium post placed under local anaesthesia. Osseointegration: Implant bonds with jawbone over 3 to 6 months. Abutment Placement: Connector piece attached once healing is confirmed. Crown Fitting: Final crown or prosthesis placed and adjusted. Total treatment typically spans 4 to 9 months from placement to final restoration.",
        preparation:
          "Gum health, bone support and bite are checked first. Bone support is checked by X-ray before recommending implant type or bone grafting. Patients with lower bone density may need bone grafting first, confirmed after your X-ray.",
        followup:
          "Mild swelling or soreness for three to five days is normal. Most patients return to regular activities within one to two days. Oral hygiene around the implant site matters throughout healing. Your dentist confirms healing progress before the final crown is placed. Scheduled review appointments continue through the 3 to 6 month osseointegration period.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://elitedentalstudio.co.in/service/dental-implants-treatment-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is dental implant surgery painful?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Placement is done under local anaesthesia, so you shouldn't feel pain during the procedure. Mild soreness or swelling afterward is normal and manageable with proper aftercare.",
            },
          },
          {
            "@type": "Question",
            name: "How long do dental implants last?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "With proper oral hygiene and regular check-ups, implants can remain functional for many years. Your dentist checks the implant and crown at every follow-up.",
            },
          },
          {
            "@type": "Question",
            name: "Can I get implants if I have bone loss in my jaw?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Bone loss doesn't automatically rule out implants. A bone grafting procedure is often done first, your dentist confirms feasibility after checking your X-ray.",
            },
          },
          {
            "@type": "Question",
            name: "How many visits does dental implant treatment usually take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most cases involve three to four visits over 4 to 9 months, covering assessment, placement, healing review and final crown fitting.",
            },
          },
          {
            "@type": "Question",
            name: "Is dental implant treatment suitable for everyone?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Patients with uncontrolled diabetes, active gum disease or certain medications may need careful assessment. Your dentist checks your full history before recommending treatment.",
            },
          },
        ],
      },
    ],
  },
  "best-orthodontist-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Best-Orthodontist-in-Coimbatore-copy.png",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Race Course",
          "Town Hall",
          "Gandhipuram",
          "Peelamedu",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore",
        name: "Best Orthodontist in Coimbatore | Elite Dental Studio",
        description:
          "If you're searching for an orthodontist in Coimbatore or for an orthodontic clinic in Coimbatore, book your appointment with our expert dentists at Elite Dental Studio. We plan your treatment after a full bite and X-ray assessment.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Best-Orthodontist-in-Coimbatore-copy.png",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id": "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore#procedure",
        name: "Orthodontic Treatment in Coimbatore",
        description:
          "Treatment is planned after a full bite and X-ray assessment, with the right option recommended from fixed braces, removable appliances, headgear, twin block therapy, rapid maxillary expansion or clear aligners. Digital X-rays and structured diagnostic planning are used before any treatment begins, so your plan is based on your actual bite and jaw alignment.",
        url: "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Best-Orthodontist-in-Coimbatore-copy.png",
        bodyLocation: "Teeth and jaw",
        howPerformed:
          "Your first visit is a consultation, where the orthodontist checks your bite, jaw alignment and X-rays to confirm the right treatment path. This assessment decides whether braces, aligners or an appliance-based option suits your case. Once your plan is confirmed, you begin active treatment with scheduled review visits. Your orthodontist tracks progress and adjusts the plan as your teeth or jaw responds.",
        preparation:
          "A complete bite and X-ray assessment is carried out before recommending treatment.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/best-orthodontist-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I know if I need an orthodontist in Coimbatore?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "If you have crowded teeth, gaps, an overbite, underbite or crossbite, an orthodontist can assess whether treatment will help. A bite and X-ray check confirms the right option for your case.",
            },
          },
          {
            "@type": "Question",
            name: "What is the difference between braces and clear aligners?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Braces use fixed wires and brackets, while clear aligners are removable trays. Your orthodontist recommends one based on your bite, budget and lifestyle needs.",
            },
          },
          {
            "@type": "Question",
            name: "How long does orthodontic treatment usually take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Treatment time depends on the case and the method used, ranging from several months to a few years for complex corrections. Your orthodontist gives a clearer timeline after your assessment.",
            },
          },
          {
            "@type": "Question",
            name: "Is orthodontic treatment suitable for adults, not just children?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Adults can get orthodontic treatment at any age, provided their gums and jawbone are healthy enough to support tooth movement.",
            },
          },
          {
            "@type": "Question",
            name: "Does orthodontic treatment hurt?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mild discomfort or pressure is common for a few days after adjustments or a new aligner. This fades as your teeth and jaw adjust to the change.",
            },
          },
        ],
      },
    ],
  },
  "invisalign-treatment-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Clear-Aligners-in-Coimbatore-copy-1.png",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Race Course",
          "Town Hall",
          "Gandhipuram",
          "Peelamedu",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore",
        name: "Invisalign Treatment in Coimbatore | Elite Dental Studio",
        description:
          "Get Invisalign treatment in Coimbatore at Elite Dental Studio. Consult certified orthodontists for customised clear aligners and a straighter, confident smile.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Clear-Aligners-in-Coimbatore-copy-1.png",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id":
          "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore#procedure",
        name: "Invisalign Treatment in Coimbatore",
        alternateName: "Clear Aligners",
        description:
          "Certified Invisalign orthodontists check your bite and take a 3D digital scan before your custom aligners are made. Invisalign trays are worn 20 to 22 hours a day, with treatment completing in 6 to 18 months. EMI options for Invisalign in Coimbatore are available. Concerns treated include crowded teeth, gaps between teeth, overbite, underbite, crossbite and mild open bite. Severe bite problems may need braces or a combined approach, confirmed only after an in-person check.",
        url: "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Clear-Aligners-in-Coimbatore-copy-1.png",
        bodyLocation: "Teeth",
        howPerformed:
          "Your first visit is a consultation, where the orthodontist checks your teeth, bite and smile goals, then takes a 3D digital scan instead of a traditional mould. This scan plans exactly how your teeth will move, tray by tray. Once your custom aligners are ready, you wear each set for the prescribed number of days before switching to the next. Review appointments track your progress, and a retainer holds your results in place after the final tray.",
        preparation:
          "Your bite, tooth position and smile goals are checked before any aligner is made, and a 3D digital scan is taken.",
        followup:
          "Review appointments track your progress, and a retainer holds your results in place after the final tray.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/invisalign-treatment-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much does Invisalign cost in Coimbatore?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Cost depends on how much your teeth need to move and how long treatment takes. EMI options help spread the cost of Invisalign treatment in Coimbatore. Our orthodontist gives an exact estimate after checking your teeth and bite.",
            },
          },
          {
            "@type": "Question",
            name: "Is there an Invisalign clinic near me in Coimbatore?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Elite Dental Studio has a clinic in R.S. Puram, Coimbatore. Our orthodontics team assesses your case and plans Invisalign near me at this location.",
            },
          },
          {
            "@type": "Question",
            name: "How many months does Invisalign treatment usually take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most cases of Invisalign in Coimbatore take 6 to 18 months, depending on how much your teeth need to move. Our orthodontist gives a clearer timeline after your scan.",
            },
          },
          {
            "@type": "Question",
            name: "Does Invisalign hurt more than braces?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Invisalign usually feels less painful, since it has no wires or brackets. Mild pressure for two to three days after each new tray fades as your teeth adjust.",
            },
          },
          {
            "@type": "Question",
            name: "Can adults get Invisalign treatment at any age?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Invisalign works well for most adults. Our orthodontist checks your gum health and bite before confirming you are a good candidate.",
            },
          },
        ],
      },
    ],
  },
  "clear-aligners-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/close-up-dentist-instruments-scaled.jpg",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id": "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore",
        name: "Clear Aligners in Coimbatore | Clear Dental Aligners",
        description:
          "Elite Dental Studio offers clear aligners in Coimbatore at our RS Puram dental clinic, with our expert orthodontists checking your bite and tooth position in person before any tray is made. Your clear aligners treatment plan is built around your actual case, and not a generic size for all.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/close-up-dentist-instruments-scaled.jpg",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id": "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id": "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id": "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore#procedure",
        name: "Clear Aligners in Coimbatore",
        description:
          "A removable, custom-fit tray with fewer clinic visits and no wires or brackets to manage day to day. Each aligner is made from your own scan, and aligners are typically switched every two weeks at home. Clear aligners suit mild to moderate crowding, gaps between teeth and mild bite issues such as overbite, underbite or crossbite in early stages, for adults and teens once permanent teeth have erupted. Severe or complex bite problems may still need braces, confirmed only after an in-person check.",
        url: "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/close-up-dentist-instruments-scaled.jpg",
        bodyLocation: "Teeth",
        howPerformed:
          "Initial Consultation: Orthodontist checks your bite and tooth position. Digital Scan: A precise scan replaces the traditional dental mould. Custom Tray Design: Aligners are made specifically for your case. Sequential Wear: Each tray is worn for the prescribed period. Progress Reviews: Scheduled visits track how your teeth are moving. Retainer Phase: A retainer holds your results after the final tray.",
        preparation:
          "A full diagnostic check with bite and X-ray assessment is carried out before any treatment plan.",
        followup:
          "Scheduled visits track how your teeth are moving, and a retainer holds your results after the final tray.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/clear-aligners-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much do clear aligners cost in Coimbatore?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Cost depends on how complex your case is and how many aligners your treatment needs. Our orthodontist at Elite Dental Studio gives an exact estimate after checking your teeth and bite.",
            },
          },
          {
            "@type": "Question",
            name: "Can I eat with clear aligners on?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Aligners should be removed before eating to avoid damage and food getting trapped against your teeth. Our team will guide you on care and cleaning at your first visit.",
            },
          },
          {
            "@type": "Question",
            name: "How long does clear aligner treatment usually take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most cases take 6 months to 2 years, depending on how much your teeth need to move. Our orthodontist gives a clearer timeline after your scan at our Coimbatore clinic.",
            },
          },
          {
            "@type": "Question",
            name: "Are clear aligners better than braces?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Aligners suit patients who want a discreet, removable option. Braces may still suit more complex cases. Our orthodontist recommends the right option for your clear aligners treatment in Coimbatore after checking your bite.",
            },
          },
          {
            "@type": "Question",
            name: "Is Invisalign different from other clear aligners?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Invisalign is a specific branded clear aligner system. Other clear aligners may use different materials or planning technology. Our orthodontist can explain which option suits your case during your consultation.",
            },
          },
        ],
      },
    ],
  },
  "dental-braces-treatment-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/orthodontics-2-scaled.webp",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id":
          "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore",
        name: "Dental Braces Treatment in Coimbatore | Elite Dental Studio",
        description:
          "Get dental braces treatment in Coimbatore at Elite Dental Studio. Explore personalised orthodontic care to correct misaligned teeth and bite issues. Book your consultation today for a healthier smile!",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/orthodontics-2-scaled.webp",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id":
          "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore#procedure",
        name: "Dental Braces Treatment in Coimbatore",
        description:
          "If you have crowded, gapped or misaligned teeth, dental braces treatment can correct your bite over a planned period. Options include fixed braces, removable appliances, headgear, twin block and rapid maxillary expansion (RME). Braces may be recommended for crowded teeth, gaps between teeth, overbite or underbite, crossbite and jaw growth concerns. Severe bite problems may need a combination of these, confirmed only after an in-person check.",
        url: "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/orthodontics-2-scaled.webp",
        bodyLocation: "Teeth and jaw",
        howPerformed:
          "Consultation: Bite, jaw alignment and X-rays checked first. Treatment Selection: Right braces type confirmed for your case. Fitting: Braces or appliance fitted and adjusted for comfort. Active Treatment: Scheduled visits to tighten or adjust as needed. Progress Reviews: Orthodontist tracks movement throughout treatment. Retention Phase: A retainer holds results once braces come off.",
        preparation:
          "Bite, jaw alignment and X-rays are checked first. Your orthodontist confirms the right treatment only after a full bite and X-ray check.",
        followup: "A retainer holds results once braces come off.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/dental-braces-treatment-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How long does dental braces treatment usually take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Treatment time depends on your case, ranging from several months to a few years for complex corrections. Your orthodontist gives a clearer timeline after your assessment.",
            },
          },
          {
            "@type": "Question",
            name: "Are braces suitable for adults, not just children?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Adults can get braces at any age, provided their gums and jawbone are healthy enough to support tooth movement.",
            },
          },
          {
            "@type": "Question",
            name: "What's the difference between fixed braces and removable appliances?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Fixed braces stay in place throughout treatment, while removable appliances can be taken out. Your orthodontist recommends the right option based on your case.",
            },
          },
          {
            "@type": "Question",
            name: "Does wearing braces hurt?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mild discomfort or pressure is common for a few days after adjustments. This fades as your teeth and jaw adjust to the change.",
            },
          },
          {
            "@type": "Question",
            name: "Will I need a retainer after braces come off?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Usually, yes. A retainer helps hold your teeth in their new position after active treatment ends.",
            },
          },
        ],
      },
    ],
  },
  "teeth-whitening-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Cosmetic-4-scaled.webp",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id": "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore",
        name: "Teeth Whitening in Coimbatore | Elite Dental Studio",
        description:
          "Are you looking for teeth whitening treatment for yellow or stained teeth? Years of tea, coffee or tobacco use can leave stains that make you hesitant to smile freely in photos or conversations.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Cosmetic-4-scaled.webp",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id": "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id": "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id": "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore#procedure",
        name: "Teeth Whitening in Coimbatore",
        description:
          "Teeth whitening treatment for yellow or stained teeth. Dentists check your teeth and gums first, then confirm a whitening approach that visibly brightens your smile. Whitening suits most patients with surface staining, such as from tea, coffee or tobacco, or age-related yellowing, but a dental check confirms if you are a good fit. Whitening is not suitable for everyone, and your dentist confirms this after checking your teeth.",
        url: "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Cosmetic-4-scaled.webp",
        bodyLocation: "Teeth",
        howPerformed:
          "Dental Check-Up: Your dentist checks teeth and gums before treatment. Staining Assessment: Your dentist identifies the type and cause of staining. Bleaching Application: A bleaching agent is applied to break down stains. Gum Protection: Your gums are shielded to keep treatment safe. Method Confirmation: Your dentist confirms the right approach for your case.",
        preparation:
          "Your teeth and gums are checked before treatment begins. Whitening is only recommended after ruling out decay or gum issues.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/teeth-whitening-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is teeth whitening in Coimbatore safe for my enamel?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, when done under dentist supervision. Your dentist checks your teeth first to confirm whitening is safe for your specific case.",
            },
          },
          {
            "@type": "Question",
            name: "How long do teeth whitening results usually last?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "This varies by person, depending on your diet, oral hygiene and habits like smoking or drinking tea and coffee. Your dentist can guide you on maintaining results.",
            },
          },
          {
            "@type": "Question",
            name: "Does teeth whitening hurt?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mild sensitivity is common for a short period after treatment. Your dentist will advise you on managing this if it occurs.",
            },
          },
          {
            "@type": "Question",
            name: "Can everyone get teeth whitening treatment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Whitening isn't suitable if you have untreated decay, gum disease or certain dental restorations. Your dentist confirms your suitability at your teeth whitening clinic in Coimbatore consultation.",
            },
          },
          {
            "@type": "Question",
            name: "What is the difference between in-office and at-home whitening?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Both use a bleaching agent, but in-office treatment is supervised directly by your dentist. Your dentist can explain which option suits your needs for teeth whitening in Coimbatore.",
            },
          },
        ],
      },
    ],
  },
  "cosmetic-dentist-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Cosmetic-Dentistry-copy.png",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id": "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore",
        name: "Cosmetic Dentist in Coimbatore | Elite Dental Studio",
        description:
          "Looking for a cosmetic dentist in Coimbatore? Elite Dental Studio offers teeth whitening, dental veneers and smile designing to enhance your smile. Book your consultation today for personalised dental care!",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Cosmetic-Dentistry-copy.png",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id": "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id": "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id": "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore#procedure",
        name: "Cosmetic Dentistry in Coimbatore",
        alternateName: "Cosmetic Dentist in Coimbatore",
        description:
          "Treatment for stained, chipped, gapped or unevenly shaped teeth using whitening, veneers, bonding or gum contouring, chosen based on your case. Treatments offered: Professional Teeth Whitening (brightens natural teeth, does not change crowns or veneers); Dental Veneers (thin covers that improve shape, colour or minor gaps); Composite Bonding (tooth-coloured repair for chips, gaps or shape concerns); Tooth Contouring (small reshaping of tooth edges for a balanced look); Gum Contouring (shapes the gum line for a more even smile); Smile Designing (a planned combination of the above for a full smile update). Your dentist confirms which treatments suit your case at your consultation.",
        url: "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Cosmetic-Dentistry-copy.png",
        bodyLocation: "Teeth and gums",
        preparation:
          "Your dentist checks your teeth and gums first, then confirms the right treatment and gives you a specific cost estimate at consultation. Gum and tooth health is confirmed before any cosmetic treatment. Active gum disease or decay is addressed before any cosmetic work begins.",
        followup:
          "Teeth whitening may cause temporary sensitivity for a few days. Veneers need a short adjustment period as you get used to the new surface. Bonding is usually completed the same day, with minimal downtime. Results vary by treatment, and your dentist explains realistic timelines at consultation.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/cosmetic-dentist-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does a cosmetic dentist actually treat?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A cosmetic dentist addresses tooth colour, shape, size, position and gum line concerns, using treatments like whitening, veneers, bonding or contouring, depending on your case.",
            },
          },
          {
            "@type": "Question",
            name: "Will teeth whitening change my old crowns or fillings?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Whitening lightens natural tooth colour and surface stains only. Crowns, fillings and veneers keep their original shade.",
            },
          },
          {
            "@type": "Question",
            name: "How long do veneers or bonding usually last?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Veneers can last several years with proper care, while bonding may need touch-ups sooner. Your dentist explains realistic timelines for your specific treatment.",
            },
          },
          {
            "@type": "Question",
            name: "Can I combine more than one cosmetic treatment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Many patients combine whitening with veneers, bonding or contouring for a fuller result. Your cosmetic dentist in Coimbatore plans this based on your smile goals.",
            },
          },
          {
            "@type": "Question",
            name: "Is cosmetic treatment suitable if I have gum disease?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No, not until it's treated first. Active gum disease or decay is addressed before any cosmetic work begins.",
            },
          },
        ],
      },
    ],
  },
  "smile-makeover-treatment-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Cosmetic-4-scaled.webp",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id":
          "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore",
        name: "Smile Makeover Treatment in Coimbatore | Elite Dental Studio",
        description:
          "Stained, chipped or uneven teeth can hold your smile back. Smile makeover treatment in Coimbatore fixes this with one coordinated plan. The cosmetic dentistry team at Elite Dental Studio first checks your tooth colour, shape, symmetry and gum line.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Cosmetic-4-scaled.webp",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id":
          "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore#procedure",
        name: "Smile Makeover Treatment in Coimbatore",
        description:
          "A smile makeover is a broader, coordinated approach, not one single procedure treated as the whole solution. The cosmetic dentistry team first checks your tooth colour, shape, symmetry and gum line, then plans the right mix for your case, from teeth whitening and dental veneers to composite bonding, gum contouring or tooth contouring. Smile makeover suits stained or discoloured teeth, chipped or unevenly shaped teeth, small gaps between teeth, an uneven or excessive gum line, and old, unnatural-looking restorations. Active gum disease, decay or bite problems are treated first, before any cosmetic work begins.",
        url: "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Cosmetic-4-scaled.webp",
        bodyLocation: "Teeth and gums",
        howPerformed:
          "Clinical Assessment: Teeth, gums and bite checked before any planning. Smile Analysis: Tooth colour, shape, size and gum line reviewed. Treatment Combination: Right mix of whitening, veneers or bonding decided. Sequencing and Timeline: Order and number of visits explained upfront. Treatment Delivery: Each step carried out as planned and reviewed. Long-Term Guidance: Maintenance advice given to protect your results.",
        preparation:
          "Teeth and gums are confirmed healthy before any cosmetic work begins. Plans are matched to your facial structure, not a generic look.",
        followup:
          "Teeth whitening may cause temporary sensitivity for a few days. Veneers need a short adjustment period as you get used to the new surface. Gum contouring usually heals within one to two weeks. Results vary by treatment, and your dentist explains realistic timelines at consultation. Whitening results fade over time depending on diet and habits; veneers last many years but may need eventual replacement.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/smile-makeover-treatment-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is smile makeover the same as teeth whitening?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Whitening is one possible part of a smile makeover, which is a broader, coordinated plan that may include veneers, bonding or gum contouring depending on your case.",
            },
          },
          {
            "@type": "Question",
            name: "How long do dental veneers last?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Porcelain veneers typically last 10 to 15 years with proper care. Composite veneers last 5 to 7 years before needing repair or replacement.",
            },
          },
          {
            "@type": "Question",
            name: "Can I get a smile makeover if I have gum disease?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Active gum disease, decay or bite problems must be treated first. Our team checks your gum and tooth health before planning any cosmetic treatment.",
            },
          },
          {
            "@type": "Question",
            name: "Will smile makeover treatment need multiple visits?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It depends on what your plan includes. Some treatments are completed in one visit, others like veneers or full smile designing need multiple appointments.",
            },
          },
          {
            "@type": "Question",
            name: "Are smile makeover results permanent?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Not for every treatment. Whitening results fade over time, veneers last many years but may eventually need replacement. Your dentist explains realistic timelines at consultation.",
            },
          },
        ],
      },
    ],
  },
  "laser-dental-clinic-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/LASER-DENTSITRY-copy-1.png",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore",
        name: "Laser Dental Clinic in Coimbatore | Elite Dental Studio",
        description:
          "If you need precise, focused treatment for your gums, our laser dental clinic in Coimbatore offers laser-assisted care for selected gum and soft tissue conditions. Elite Dental Studio's periodontics team checks your gums first.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/LASER-DENTSITRY-copy-1.png",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id":
          "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore#procedure",
        name: "Laser Dental Treatment in Coimbatore",
        alternateName: "Laser Dentistry",
        description:
          "Laser-assisted care for selected gum and soft tissue conditions, offered by the periodontics team. Not every condition needs this approach, and your dentist confirms whether laser treatment suits your case. Laser procedures available: Laser-Assisted Gum Treatment (supports gum pocket care with greater precision); Gingivectomy (removes or reshapes excess gum tissue where needed); Gum Depigmentation (reduces dark gum pigmentation in suitable cosmetic cases); Frenectomy (treats tongue tie or lip tie, common in children); Laser-Assisted Soft Tissue Care (used for selected ulcers or soft tissue growths). Your dentist may recommend laser support for deeper gum pockets, excess gum tissue, dark gum pigmentation, tongue tie or lip tie, or selected soft tissue growths. Each procedure is planned only after your dentist confirms your condition and treatment goals.",
        url: "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/LASER-DENTSITRY-copy-1.png",
        bodyLocation: "Gums and soft tissue",
        preparation:
          "Your gums are checked first, and your dentist confirms if laser is the right approach. Soft tissue growths are diagnosed and confirmed before laser treatment.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/laser-dental-clinic-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is laser gum treatment better than conventional treatment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Not always, it depends on your case. Laser offers more precision in selected situations, but your dentist confirms if it's the right approach for your condition.",
            },
          },
          {
            "@type": "Question",
            name: "Is laser frenectomy suitable for children?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, in selected cases. Our periodontics specialist checks the child's condition first, and coordinates with our pediatric dentistry team if needed.",
            },
          },
          {
            "@type": "Question",
            name: "Does laser treatment mean no discomfort at all?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sensation varies by procedure and patient. Your dentist explains what to expect for your specific treatment during your consultation.",
            },
          },
          {
            "@type": "Question",
            name: "How is laser gum depigmentation different from other whitening treatments?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Gum depigmentation targets dark gum pigmentation, not tooth colour. It's a separate cosmetic procedure from teeth whitening.",
            },
          },
          {
            "@type": "Question",
            name: "Do all gum conditions need laser treatment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Your dentist checks your condition and confirms whether laser or a conventional approach suits your case better.",
            },
          },
        ],
      },
    ],
  },
  "best-dental-crown-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Restorative-Dentistry-copy.png",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore",
        name: "Dental Crown in Coimbatore | Elite Dental Studio",
        description:
          "Get dental crowns in Coimbatore at Elite Dental Studio. Restore damaged or weakened teeth with customised dental crowns. Book your appointment today!",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Restorative-Dentistry-copy.png",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id": "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore#procedure",
        name: "Dental Crown in Coimbatore",
        description:
          "If a tooth is weak, broken, heavily filled or has had root canal treatment, a dental crown protects it with a custom-fit cap. Crown shape and shade are matched to your surrounding teeth. A crown is recommended for a weak or fractured tooth, a root canal treated tooth, a heavily filled tooth, a badly worn or chipped tooth, or as support for a bridge. Your dentist evaluates and confirms if a crown, filling or another option suits your case. Your first consultation and OPG scan are free.",
        url: "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/09/Restorative-Dentistry-copy.png",
        bodyLocation: "Tooth",
        howPerformed:
          "Clinical Check: Tooth strength, gum health and bite reviewed. Tooth Preparation: Damaged tooth reshaped to hold the crown. Post and Core, If Needed: Added support for badly broken teeth. Impression or Digital Scan: Used to create your custom crown. Temporary Crown: Fitted while your permanent crown is made. Final Fitting: Permanent crown checked, adjusted and cemented in place.",
        preparation:
          "Your tooth and gum condition are checked first. Tooth strength and gum health are confirmed before crown placement.",
        followup:
          "Mild sensitivity is common and can last a few days to two weeks. Avoid very hard or sticky foods until you're fully adjusted. A slight change in bite feel is normal in the first few days. Report ongoing pain, looseness or a crown that feels high on biting.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://elitedentalstudio.co.in/service/best-dental-crown-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How long does getting a dental crown take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most cases involve two visits, one for preparation and impression, another for the final fit. A temporary crown protects your tooth in between.",
            },
          },
          {
            "@type": "Question",
            name: "Will my crown match my other teeth?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Crown shape and shade are matched to your surrounding teeth for a natural appearance.",
            },
          },
          {
            "@type": "Question",
            name: "Is sensitivity normal after getting a dental crown?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, mild sensitivity is common and can last a few days to two weeks in some patients. Your dentist can advise if it continues longer.",
            },
          },
          {
            "@type": "Question",
            name: "Can a crown be placed on a tooth that already had a filling?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Heavily filled teeth often need a crown once there isn't enough natural structure left to hold a filling securely.",
            },
          },
          {
            "@type": "Question",
            name: "What happens if I don't get a crown on a weakened tooth?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The tooth stays at higher risk of fracturing under normal chewing. Your dentist can explain the risk based on your specific case.",
            },
          },
        ],
      },
    ],
  },
  "best-wisdom-teeth-removal-in-coimbatore": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://elitedentalstudio.co.in/#organization",
        name: "Elite Dental Studio",
        url: "https://elitedentalstudio.co.in/",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        foundingDate: "2020",
        description:
          "Elite Dental Studio dental clinic in Calicut, Kochi, Kannur and Coimbatore offers a comprehensive set of oral healthcare services.",
        award: "FAMDENT Excellence in Dentistry Awards - Clinic of the Year 2026",
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9048611911",
          contactType: "emergency",
          areaServed: "IN",
        },
        subOrganization: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": ["Dentist", "MedicalBusiness"],
        "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        name: "Elite Dental Studio - Coimbatore",
        url: "https://elitedentalstudio.co.in/coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Maxillofacial-scaled.webp",
        logo: "https://elitedentalstudio.co.in/navbar/elite-dental-logo.webp",
        telephone: "+91-9633694999",
        medicalSpecialty: "Dentistry",
        parentOrganization: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "First Floor, Alankar Building, Diwan Bahadur Rd, opposite Tanishq, R.S. Puram",
          addressLocality: "Coimbatore",
          addressRegion: "Tamil Nadu",
          postalCode: "641002",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0092346,
          longitude: 76.9504735,
        },
        hasMap: "https://maps.app.goo.gl/aLQEArD1RVjUyrEe6",
        areaServed: [
          "R.S. Puram",
          "Saibaba Colony",
          "Town Hall",
          "Gandhipuram",
          "Selvapuram",
          "Vadavallu",
          "Brookfields Mall",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:30",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/elitedentalstudio1",
          "https://www.instagram.com/elitedental_studio/",
          "https://www.youtube.com/channel/UCOfybkaXV4UoBAE0bjGIkVQ",
        ],
        availableService: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id":
          "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore#webpage",
        url: "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore",
        name: "Wisdom Teeth Removal in Coimbatore | Elite Dental Studio",
        description:
          "If your wisdom tooth keeps causing pain, swelling or infection, wisdom teeth removal in Coimbatore can resolve it. It stops the problem before it affects the teeth next to it. Our oral surgery team at Elite Dental Studio confirms the tooth's exact position with an X-ray first.",
        inLanguage: "en-IN",
        primaryImageOfPage:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Maxillofacial-scaled.webp",
        isPartOf: {
          "@type": "WebSite",
          name: "Elite Dental Studio",
          url: "https://elitedentalstudio.co.in/",
        },
        publisher: {
          "@id": "https://elitedentalstudio.co.in/#organization",
        },
        about: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore#procedure",
        },
        mainEntity: {
          "@id":
            "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore#procedure",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id":
          "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore#procedure",
        name: "Wisdom Teeth Removal in Coimbatore",
        description:
          "Wisdom teeth removal resolves a wisdom tooth that keeps causing pain, swelling or infection, and stops the problem before it affects the teeth next to it. The oral surgery team confirms the tooth's exact position with an X-ray first, then decides whether your case needs a simple extraction or a surgical approach. Treatment is done under local anaesthesia. Removal is recommended for an impacted tooth, recurring infection, untreatable decay, damage to an adjacent tooth, or a tooth contributing to crowding. Not every wisdom tooth needs removal, and your dentist confirms this after an X-ray.",
        url: "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore",
        image:
          "https://cms.elitedentalstudio.co.in/wp-content/uploads/2026/08/Maxillofacial-scaled.webp",
        bodyLocation: "Wisdom tooth",
        howPerformed:
          "Clinical Check: Dentist examines the gum and tooth position. X-Ray or CBCT Scan: Confirms tooth position and nearby nerves. Case Assessment: Decides between simple extraction or surgical removal. Local Anaesthesia: Administered before the procedure begins. Tooth Removal: Simple cases completed in one visit. Aftercare Guidance: Instructions given for a smooth recovery.",
        preparation:
          "Tooth position and nearby nerves are checked by X-ray or CBCT scan before any procedure.",
        followup:
          "Mild swelling or discomfort for a few days is normal. Most cases show initial healing within five to seven days. Avoid hard or hot foods immediately after the procedure. Follow your dentist's aftercare instructions to avoid complications. Report unusual pain, bleeding or swelling that worsens after the first day.",
        provider: {
          "@id": "https://elitedentalstudio.co.in/coimbatore#dentist",
        },
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://elitedentalstudio.co.in/service/best-wisdom-teeth-removal-in-coimbatore#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is wisdom teeth removal painful?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The procedure is done under local anaesthesia, so you shouldn't feel pain during removal. Some swelling or discomfort afterward is normal and manageable.",
            },
          },
          {
            "@type": "Question",
            name: "How long does recovery take after wisdom teeth removal?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most cases show initial healing within five to seven days. Your dentist gives specific aftercare guidance based on your case.",
            },
          },
          {
            "@type": "Question",
            name: "Do all wisdom teeth need to be removed?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Removal is recommended only when the tooth is impacted, infected, decayed or affecting nearby teeth. Your dentist confirms this after an X-ray.",
            },
          },
          {
            "@type": "Question",
            name: "Is wisdom teeth removal done in one visit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Simple cases are usually completed in one visit. Impacted cases may need a minor surgical approach, confirmed after your X-ray.",
            },
          },
          {
            "@type": "Question",
            name: "What happens if an impacted wisdom tooth is left untreated?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It can cause recurring infection, decay or crowding that affects nearby teeth. Your dentist can advise on timing after checking your X-ray.",
            },
          },
        ],
      },
    ],
  },
};
