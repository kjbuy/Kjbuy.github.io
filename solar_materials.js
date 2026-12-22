const allProducts = [
  {
    name: "300W Velmax Solar Flood Light with Separate Panel",
    image: "300w_Velmax_flood_light_with_seperate_panel.PNG",
    price: 65000,
    rating: "",
    description: "300W Velmax solar LED flood light supplied with a separate solar panel for flexible outdoor mounting and bright security lighting in homes and businesses."
  },
  {
    name: "GZ Sony Dual Lens Camera",
    image: "gz_sony_dual_lens_camera.PNG",
    price: 60000,
    rating: "",
    description: "GZ Sony dual-lens security camera designed for reliable wide-angle surveillance and monitoring of homes and businesses."
  },
  {
    name: "Deye 6kVa Hybrid Solar Inverter",
    image: "deye_6kva_hybrid_inverter.JPG",
    price: 975000,
    rating: "",
    description: "Deye 6kva hybrid solar inverter designed to integrate solar panels, battery storage and utility grid power. It provides intelligent energy management, allowing users to make effective use of available solar energy while maintaining a reliable electricity supply for homes and businesses."
  },
  {
    name: "Deye 5.12kWh Lithium-Ion Solar Battery",
    image: "deye_5_12kwh_lithium_battery.PNG",
    price: 580000,
    rating: "",
    description: "Deye 5.12kWh lithium-ion battery designed for efficient solar energy storage and reliable backup power. It stores electricity generated from solar panels or other compatible charging sources for use when needed. Suitable for compatible hybrid inverter systems, with provision for expandable storage through parallel connection of compatible batteries."
  },
  {
    name: "Deye 6kva Hybrid Inverter + 5.12kWh Lithium Battery Bundle",
    image: "deye_6kva_inverter_5_12kwh_battery_package.JPG",
    price: 1550000,
    rating: "",
    description: "Complete Deye solar power package featuring a 6kW hybrid solar inverter and a 5.12kWh lithium-ion battery. This combination provides an integrated solution for solar power conversion and energy storage. The inverter manages power from compatible solar panels, battery storage and utility supply, while the lithium battery stores energy for backup use. Ideal for residential and small commercial solar installations."
  },
  {
    name: "itel 4kVA 24V Hybrid Solar Inverter",
    image: "itel4kva.PNG",
    price: 390000,
    rating: "",
    description: "itel 4kVA 24V hybrid solar inverter designed for reliable power conversion, solar charging and home or office backup electricity."
  },
  {
    name: "itel 2.56kWh 24V Lithium Battery",
    image: "itelbat2500.PNG",
    price: 550000,
    rating: "",
    description: "itel 2.56kWh (100Ah, 25.6V) wall-mounted LiFePO4 lithium battery built for compatible 24V inverter systems and long-lasting backup power."
  },
  {
    name: "itel 4kVA Hybrid Inverter + 2.56kWh Lithium Battery Bundle",
    image: "itelBatInv2500:4000.PNG",
    price: 920000,
    rating: "",
    description: "Complete itel backup power combo featuring a 4kVA 24V hybrid inverter and a 2.56kWh LiFePO4 lithium battery for homes and small businesses."
  },
  {
    name: "Cola 3600 Plus Solar Power Station",
    image: "cola3600plus.JPG",
    price: 920000,
    rating: "",
    description: "Cola 3600 Plus portable solar power station designed for reliable backup electricity in homes and businesses."
  },
  {
    name: "550W Jinko Solar Panel",
    image: "jinko550.PNG",
    price: 110000,
    rating: "",
    description: "550W Jinko solar panel for high-capacity solar power generation and residential or commercial installations."
  },
  {
    name: "Meco 1kWh 300W Solar Power Station",
    image: "meco1kwh300.JPG",
    price: 245000,
    rating: "",
    description: "Meco portable solar power station featuring 1kWh battery capacity and 300W rated output. Suitable for lighting, routers, laptops and other compatible devices."
  },
  {
    name: "Itel 500W Power Tank",
    image: "itel500.PNG",
    price: 285000,
    rating: "",
    description: "500W Itel portable power tank for convenient electricity supply and backup power."
  },
  {
    name: "Taico 500W Solar Generator",
    image: "taico500.JPG",
    price: 510000,
    rating: "",
    description: "Taico 500W portable solar generator designed for convenient electricity supply, solar charging and backup power."
  },
  {
    name: "500W Cola Solar Power Tank",
    image: "cola500.PNG",
    price: 295000,
    rating: "",
    description: "500W Cola portable power tank for everyday power needs and backup electricity."
  },
  {
    name: "Cola 1000 Neo Solar Power Station",
    image: "cola1000neo.JPG",
    price: 270000,
    rating: "",
    description: "Cola 1000 Neo portable solar power station for convenient home backup electricity and powering compatible devices."
  },
  {
    name: "650W Jinko Solar Panel",
    image: "jinko650.PNG",
    price: 125000,
    rating: "",
    description: "650W Jinko solar panel for high-power solar installations."
  },
  {
    name: "Kingon 300W Solar Generator with 2 Panels",
    image: "kingon300.JPG",
    price: 260000,
    rating: "",
    description: "Kingon 300W portable solar generator supplied with two solar panels for solar charging and backup electricity."
  },
  {
    name: "Meco 2kWh 500W Solar Power Station",
    image: "meco2kwh500.JPG",
    price: 520000,
    rating: "",
    description: "Meco portable solar power station with 2kWh battery capacity and 500W rated output for compatible household electronics and appliances."
  },
  {
    name: "400W Jinko Solar Panel",
    image: "400w_jinko.PNG",
    price: 69000,
    rating: "",
    description: "400W Jinko solar panel suitable for residential and commercial solar installations."
  },
  {
    name: "Cola 2000 Solar Power Station",
    image: "cola2000.JPG",
    price: 555000,
    rating: "",
    description: "Cola 2000 portable solar power station designed to provide convenient backup electricity for homes, offices and compatible electrical appliances. Suitable for everyday power needs and solar charging applications."
  },
  {
    name: "EcoFlow Power Tank",
    image: "ecoflow.PNG",
    price: 340000,
    rating: "",
    description: "EcoFlow portable power station for convenient electricity and backup power."
  },
  {
    name: "Cola 1000 Pro Solar Power Station",
    image: "cola1000pro.JPG",
    price: 265000,
    rating: "",
    description: "Cola 1000 Pro portable power station for backup electricity, lighting and compatible electronic devices."
  },
  {
    name: "300W PX Solar Panel",
    image: "px300.PNG",
    price: 65000,
    rating: "",
    description: "300W PX solar panel for solar electricity generation and residential applications."
  },
  {
    name: "Meco 1kWh 500W Solar Power Station",
    image: "meco1kwh500.JPG",
    price: 265000,
    rating: "",
    description: "Meco portable solar power station featuring 1kWh battery capacity and 500W rated output for compatible electronics and small appliances."
  },
  {
    name: "63A POSMITH DC Circuit Breaker",
    image: "posmith63.PNG",
    price: 9500,
    rating: "",
    description: "63A POSMITH DC circuit breaker for overcurrent protection in suitable DC electrical installations."
  },
  {
    name: "Cola 3600 Solar Power Station",
    image: "cola3600.JPG",
    price: 790000,
    rating: "",
    description: "Cola 3600 portable solar power station designed for larger backup electricity requirements in homes and businesses."
  },
  {
    name: "150W Jinko Solar Panel",
    image: "jinko150.PNG",
    price: 45000,
    rating: "",
    description: "150W Jinko solar panel for solar electricity generation and small solar installations."
  },
  {
    name: "Cola 1000 Plus Solar Power Station",
    image: "cola1000plus.JPG",
    price: 280000,
    rating: "",
    description: "Cola 1000 Plus portable power station for powering compatible household electronics, lighting and essential devices."
  },
  {
    name: "3000W Cola Solar Power Tank",
    image: "cola3000.PNG",
    price: 720000,
    rating: "",
    description: "3000W Cola portable power tank for backup electricity and portable power applications."
  },
  {
    name: "1000W Itel Power Tank",
    image: "itel1000.PNG",
    price: 295000,
    rating: "",
    description: "1000W Itel portable power tank for convenient electricity and backup supply."
  },
  {
    name: "1000W Cola Solar Power Tank",
    image: "colasolar1000.PNG",
    price: 230000,
    rating: "",
    description: "1000W Cola portable power tank for convenient electricity supply and backup power."
  },
  {
    name: "2000W Cola Solar Power Tank",
    image: "cola2000.JPG",
    price: 580000,
    rating: "",
    description: "2000W Cola portable power tank for convenient electricity supply and backup power."
  },
  ...electricalProducts
];
