export const siteConfig = {
  companyName: "Teqbot Engineering Works",
  tagline: "Precision CNC Laser Cutting & CNC Router Solutions",
  
  // Official Contact Information
  contact: {
    primaryPhone: "9917381455",
    primaryPhoneDisplay: "+91 99173 81455",
    secondaryPhone: "8979598851",
    secondaryPhoneDisplay: "+91 89795 98851",
    
    email: "Lovinkhan1711@gmail.com",
    emailDisplay: "Lovinkhan1711@gmail.com",
    
    // Address
    address: "Near Photo Chungi, C.R.P.F Gate No. 1, C.R.P.F Colony, Rampur, Uttar Pradesh",
    shortAddress: "Photo Chungi, CRPF Colony, Rampur, U.P.",
    
    // Operating Hours
    workingHours: "Monday - Saturday: 9:00 AM - 8:00 PM | Sunday: Closed",
    
    // WhatsApp Configuration (Using primary 9917381455 number in +91 format)
    whatsappNumber: "919917381455",
    whatsappMessage: "Hello Teqbot Engineering Works, I would like to inquire about your CNC Laser Cutting & Router services.",
    
    // Google Maps Configuration (Unchanged Rampur CRPF Gate location)
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Near%20Photo%20Chungi%2C%20C.R.P.F%20Gate%20No.%201%2C%20C.R.P.F%20Colony%2C%20Rampur%2C%20Uttar%20Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Near+Photo+Chungi+CRPF+Gate+No+1+Rampur+Uttar+Pradesh"
  },

  // Key business highlights
  highlights: [
    {
      id: "precision",
      title: "High Precision Cutting",
      description: "Accurate CNC cutting with clean edges across metals, MDF, and wooden materials."
    },
    {
      id: "jali-specialist",
      title: "Jali & Architectural Cutting",
      description: "Specialized in Steel, Iron, and MDF jali designs for home interiors and architectural facades."
    },
    {
      id: "3d-carving",
      title: "3D Door & Wall Panel Carving",
      description: "Custom 3D CNC door, bed, and wall panel carving with intricate depth and fine finishing."
    },
    {
      id: "quality",
      title: "Reliable Local Service",
      description: "Direct engineering support in Rampur with fast order processing and competitive pricing."
    }
  ],

  // ACTUAL SERVICES ONLY:
  // 1. CNC Laser Cutting
  // 2. Steel Jali Cutting
  // 3. Iron Jali Cutting
  // 4. MDF Jali Cutting
  // 5. 3D Door Cutting
  // 6. 3D Bed Cutting
  // 7. 3D Wall Panel Cutting
  // 8. CNC Router Services
  services: [
    {
      id: "cnc-laser-cutting",
      title: "CNC Laser Cutting",
      shortDesc: "High-precision laser cutting for sheet metals and precision engineering components.",
      description: "Precision CNC fiber laser cutting for clean metal profiles, custom shapes, and structural parts with tight tolerances and minimal thermal distortion.",
      image: "/images/laser-cutting.jpg",
      features: ["Clean Burr-Free Edges", "Precision Vector Contour Cutting", "High Repeatability"],
      icon: "Flame"
    },
    {
      id: "steel-jali-cutting",
      title: "Steel Jali Cutting",
      shortDesc: "Custom stainless steel and mild steel jali panels for balconies, gates, and partitions.",
      description: "Laser-cut steel jali screens with intricate geometric, floral, and modern architectural patterns for residential and commercial spaces.",
      image: "/images/jali-cutting.jpg",
      features: ["Custom Pattern Designs", "Weather Resistant Finish", "Structural Partition Jali"],
      icon: "Shield"
    },
    {
      id: "iron-jali-cutting",
      title: "Iron Jali Cutting",
      shortDesc: "Durable iron jali cutting for main gates, window grills, and heavy decorative screens.",
      description: "Heavy-duty iron jali cutting engineered for strength and security, customized to your exact window, door, or gate dimensions.",
      image: "/images/precision-parts.jpg",
      features: ["Heavy Duty Iron Plates", "Custom Gate & Window Grills", "High Structural Strength"],
      icon: "Layers"
    },
    {
      id: "mdf-jali-cutting",
      title: "MDF Jali Cutting",
      shortDesc: "Intricate MDF decorative jali for temple pooja rooms, ceiling panels, and room dividers.",
      description: "Precision MDF jali cutting for interior design applications, temple mandir screens, false ceiling accents, and wall partitions.",
      image: "/images/3d-carving.jpg",
      features: ["Smooth Cut Edges", "Pooja Room & Partition Screens", "Paint & Polish Ready"],
      icon: "Grid"
    },
    {
      id: "3d-door-cutting",
      title: "3D Door Cutting",
      shortDesc: "3D CNC carved wooden and MDF main entrance doors and internal flush door designs.",
      description: "3D CNC door carving service providing elegant textures, traditional carvings, and modern wave pattern designs for doors.",
      image: "/images/3d-carving.jpg",
      features: ["Deep 3D Relief Carving", "Custom Door Sizes", "Solid Wood & MDF Doors"],
      icon: "Maximize"
    },
    {
      id: "3d-bed-cutting",
      title: "3D Bed Cutting",
      shortDesc: "Custom 3D carved bed headboards, footboards, and decorative bedroom furniture panels.",
      description: "Intricate 3D carving for bed backrests and headboards, adding luxury carved patterns to custom furniture.",
      image: "/images/3d-carving.jpg",
      features: ["Custom Furniture Carving", "Headboard & Footboard Panels", "Fine Artistic Detailing"],
      icon: "Layers"
    },
    {
      id: "3d-wall-panel-cutting",
      title: "3D Wall Panel Cutting",
      shortDesc: "Decorative 3D wave and geometric wall panels for living rooms, offices, and feature walls.",
      description: "3D CNC carved MDF and wooden wall panels that create stunning textured feature walls for homes, showrooms, and offices.",
      image: "/images/3d-carving.jpg",
      features: ["Textured Feature Walls", "Wave & Diamond Patterns", "Seamless Panel Joining"],
      icon: "Layout"
    },
    {
      id: "cnc-router-services",
      title: "CNC Router Services",
      shortDesc: "Multi-axis CNC router cutting & engraving for Wood, MDF, Acrylic, WPC, and ACP sheets.",
      description: "Heavy-duty CNC router services for 2D profile cutting, 3D carving, slotting, and engraving on non-ferrous sheet materials.",
      image: "/images/hero-laser.jpg",
      features: ["Wood, MDF, WPC & ACP Cutting", "2D Profile & 3D Engraving", "Signage & Cabinet Routing"],
      icon: "Settings"
    }
  ],

  // Materials Capability List
  materials: [
    {
      id: "steel-iron",
      name: "Mild Steel & Iron",
      code: "MS / Wrought Iron",
      description: "Strong, durable metal sheets ideal for structural jalis, main entrance gates, window security grills, and industrial panels.",
      benefits: ["High Structural Strength", "Cost-Effective Metal", "Ideal for Exterior Jalis"],
      applications: ["Main Entrance Gates", "Window Grills & Balconies", "Industrial Plates"]
    },
    {
      id: "ss",
      name: "Stainless Steel (SS)",
      code: "SS 304 / SS 202",
      description: "Corrosion-resistant steel processed with precision laser cutting for premium, rust-free architectural jali screens and decorative fittings.",
      benefits: ["Rust & Corrosion Free", "Aesthetic Metallic Finish", "Long-Lasting Durability"],
      applications: ["Modern Facades & Partitions", "Pooja Room Screens", "Commercial Elevation"]
    },
    {
      id: "mdf-wood",
      name: "MDF & Solid Wood",
      code: "MDF / HDMR / Teak / Pine",
      description: "Versatile wooden materials engineered for smooth 3D door carving, bed headboards, interior jalis, and 3D wall feature panels.",
      benefits: ["Smooth Carving Detail", "Paint & Polish Friendly", "Rich Interior Aesthetic"],
      applications: ["3D Carved Doors", "Bed Headboards", "Pooja Mandir Jalis"]
    },
    {
      id: "acp-wpc",
      name: "ACP, WPC & Acrylic",
      code: "ACP / WPC / Acrylic Sheets",
      description: "Weatherproof and lightweight sheets cut on CNC routers for outdoor signage, exterior cladding jalis, and illuminated panels.",
      benefits: ["100% Waterproof (WPC/ACP)", "Lightweight & Durable", "Vibrant Finish"],
      applications: ["Outdoor Elevation Jalis", "Signage & Lettering", "Partition Screens"]
    }
  ],
  materialCapabilityNote: "Note: Custom design patterns, sheet thicknesses, and sizing depend on your vector drawing and material choice. Contact us directly for drawing verification.",

  // Why Choose Us
  whyChooseUs: [
    {
      title: "Precision CNC & Laser Accuracy",
      desc: "Tight cutting tolerances ensuring sharp vector contours on steel, iron, wood, and MDF."
    },
    {
      title: "Jali & 3D Carving Expertise",
      desc: "Specialized in intricate architectural jali cutting and deep 3D door/wall carving."
    },
    {
      title: "Dual Fiber Laser & CNC Router",
      desc: "Equipped to handle both metal sheet laser cutting and non-metal CNC router projects under one roof."
    },
    {
      title: "Custom Sizing & CAD Nesting",
      desc: "Bring your custom vector designs (DXF/DWG/PDF) or choose from our extensive jali catalog."
    },
    {
      title: "Transparent Local Pricing",
      desc: "Direct factory rates in Rampur with clear material and cutting cost breakdown."
    },
    {
      title: "Dedicated Local Support",
      desc: "Friendly consultation, quick turnaround, and reliable delivery for local and regional orders."
    }
  ],

  // 5-Step Process
  processSteps: [
    {
      step: "01",
      title: "Share Design / Drawing",
      desc: "Provide your vector drawing (DXF/DWG/PDF) or select a jali/3D pattern from our catalog."
    },
    {
      step: "02",
      title: "Material & Sizing Check",
      desc: "Select Steel, Iron, MDF, Wood, or ACP along with your required sheet thickness and size."
    },
    {
      step: "03",
      title: "Cost Quotation",
      desc: "We calculate exact cutting time and material yield to provide a fair, transparent price."
    },
    {
      step: "04",
      title: "CNC / Laser Cutting",
      desc: "High-precision cutting executes your jali, door design, or metal component cleanly."
    },
    {
      step: "05",
      title: "Quality Inspection & Pickup",
      desc: "Thorough edge and surface check followed by safe handoff or local delivery."
    }
  ],

  // Gallery items
  gallery: [
    {
      id: 1,
      title: "Intricate Steel Jali Cutting Panel",
      category: "Steel & Iron Jali",
      image: "/images/jali-cutting.jpg",
      description: "Laser cut steel architectural jali screen with clean geometric patterns."
    },
    {
      id: 2,
      title: "3D Carved Wooden Door Panel",
      category: "3D Door & Wall",
      image: "/images/3d-carving.jpg",
      description: "Custom 3D CNC carved door pattern with deep artistic relief details."
    },
    {
      id: 3,
      title: "CNC Laser Cut Sheet Metal Component",
      category: "CNC Laser Cutting",
      image: "/images/laser-cutting.jpg",
      description: "High-precision laser cutting on metal plate with smooth edges."
    },
    {
      id: 4,
      title: "Decorative MDF Partition Jali",
      category: "MDF Jali",
      image: "/images/3d-carving.jpg",
      description: "MDF jali screen cut for pooja room and interior space division."
    },
    {
      id: 5,
      title: "Iron Jali Main Gate Design",
      category: "Steel & Iron Jali",
      image: "/images/precision-parts.jpg",
      description: "Heavy iron jali panel cut for residential main entrance gate."
    },
    {
      id: 6,
      title: "3D CNC Carved Wall Feature Panel",
      category: "3D Door & Wall",
      image: "/images/3d-carving.jpg",
      description: "Textured 3D wave wall panel carved on CNC router."
    }
  ]
};
