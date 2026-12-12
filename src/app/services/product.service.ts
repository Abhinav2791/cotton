import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    // 1. Medical Earbuds & Swabs
    {
      id: 1,
      name: "Sterile Medical Earbuds (100 Pcs)",
      category: "Medical Earbuds & Swabs",
      price: 65,
      imageUrl: "assets/cotton-products/gallery_medical_earbuds_1791628207084.jpg",
      description: "Gamma-sterilized medical cotton buds with pure absorbent cotton tips and paper sticks."
    },
    {
      id: 2,
      name: "Double-Tipped Cotton Buds (Jar of 200)",
      category: "Medical Earbuds & Swabs",
      price: 95,
      imageUrl: "assets/cotton-products/gallery_medical_earbuds_1791628207084.jpg",
      description: "100% pure cotton tipped applicators for clinic examination and hygiene."
    },
    {
      id: 3,
      name: "Sterile Wooden Applicator Swabs (6-Inch)",
      category: "Medical Earbuds & Swabs",
      price: 120,
      imageUrl: "assets/cotton-products/wooden-applicator-swabs.jpg",
      description: "Long wooden stem cotton swabs for clinical throat sampling and topical medication."
    },
    {
      id: 4,
      name: "Diagnostic Microbiology Swabs (Pack of 50)",
      category: "Medical Earbuds & Swabs",
      price: 180,
      imageUrl: "assets/cotton-products/wooden-applicator-swabs.jpg",
      description: "Individually wrapped sterile cotton swabs for laboratory specimen collection."
    },
    {
      id: 5,
      name: "Baby Safety Earbuds (Pouch of 100)",
      category: "Medical Earbuds & Swabs",
      price: 85,
      imageUrl: "assets/cotton-products/gallery_medical_earbuds_1791628207084.jpg",
      description: "Bulb-shaped safety tips designed to prevent deep insertion for pediatric care."
    },
    {
      id: 6,
      name: "Alcohol Prep Swabs (Box of 200)",
      category: "Medical Earbuds & Swabs",
      price: 150,
      imageUrl: "assets/cotton-products/alcohol-prep-swabs.jpg",
      description: "Pre-saturated 70% Isopropyl Alcohol swab pads for aseptic skin preparation."
    },
    {
      id: 7,
      name: "Povidone-Iodine Swabsticks (25 Pcs)",
      category: "Medical Earbuds & Swabs",
      price: 210,
      imageUrl: "assets/cotton-products/wooden-applicator-swabs.jpg",
      description: "Antiseptic surgical scrub swabsticks for pre-operative patient skin prep."
    },
    {
      id: 8,
      name: "ENT Precision Pointed Cotton Swabs (100 Pcs)",
      category: "Medical Earbuds & Swabs",
      price: 110,
      imageUrl: "assets/cotton-products/gallery_medical_earbuds_1791628207084.jpg",
      description: "Conical micro-tip cotton swabs for delicate ENT clinics and ophthalmology."
    },
    {
      id: 9,
      name: "Flexible Shaft Medical Buds (300 Pcs)",
      category: "Medical Earbuds & Swabs",
      price: 135,
      imageUrl: "assets/cotton-products/gallery_medical_earbuds_1791628207084.jpg",
      description: "Hypoallergenic break-resistant cotton buds for general hospital ward usage."
    },
    {
      id: 10,
      name: "Long Stem Surgical Applicators (8-Inch)",
      category: "Medical Earbuds & Swabs",
      price: 175,
      imageUrl: "assets/cotton-products/wooden-applicator-swabs.jpg",
      description: "Sterile extra-long surgical cotton swabs for operating room wound care."
    },

    // 2. Absorbent Cotton Rolls
    {
      id: 11,
      name: "Hospital Absorbent Cotton Roll (500g IP)",
      category: "Absorbent Cotton Rolls",
      price: 260,
      imageUrl: "assets/cotton-products/gallery_cotton_wool_1791628193320.jpg",
      description: "100% natural virgin cotton wool, high absorbency, compliant with IP standards."
    },
    {
      id: 12,
      name: "Surgical Absorbent Cotton Roll (100g IP)",
      category: "Absorbent Cotton Rolls",
      price: 60,
      imageUrl: "assets/cotton-products/gallery_cotton_wool_1791628193320.jpg",
      description: "Sterilized bleached white cotton wool roll for surgical incisions and wound padding."
    },
    {
      id: 13,
      name: "Absorbent Cotton Wool IP (200g)",
      category: "Absorbent Cotton Rolls",
      price: 115,
      imageUrl: "assets/cotton-products/gallery_cotton_wool_1791628193320.jpg",
      description: "High liquid retention medical cotton for clinic dressing trays and minor surgery."
    },
    {
      id: 14,
      name: "Zig-Zag Pure Cotton Pleats (500g)",
      category: "Absorbent Cotton Rolls",
      price: 285,
      imageUrl: "assets/cotton-products/zigzag-cotton-wool.jpg",
      description: "Convenient accordion folded medical cotton for quick, lint-free dispensing."
    },
    {
      id: 15,
      name: "Zig-Zag Surgical Cotton Pleats (100g)",
      category: "Absorbent Cotton Rolls",
      price: 75,
      imageUrl: "assets/cotton-products/zigzag-cotton-wool.jpg",
      description: "Compact zigzag folded pure cotton wool for doctor consultation tables and OPD."
    },
    {
      id: 16,
      name: "Dental Cotton Rolls No. 2 (1000 Pcs)",
      category: "Absorbent Cotton Rolls",
      price: 340,
      imageUrl: "assets/cotton-products/gallery_dental_rolls_1791628249725.jpg",
      description: "Braided non-linting cylindrical absorbent cotton rolls for oral fluid isolation."
    },
    {
      id: 17,
      name: "Diagnostic Grade Cotton Roll (50g)",
      category: "Absorbent Cotton Rolls",
      price: 35,
      imageUrl: "assets/cotton-products/gallery_cotton_wool_1791628193320.jpg",
      description: "Pure bleached cotton wool for clinical diagnostic laboratories and specimen handling."
    },
    {
      id: 18,
      name: "Orthopedic Under-Cast Cotton Padding (15cm)",
      category: "Absorbent Cotton Rolls",
      price: 90,
      imageUrl: "assets/cotton-products/cotton-crepe-bandage.jpg",
      description: "Cushioning pure cotton padding for application beneath orthopedic plaster casts."
    },
    {
      id: 19,
      name: "Non-Sterile Clinic Cotton Wool (400g)",
      category: "Absorbent Cotton Rolls",
      price: 210,
      imageUrl: "assets/cotton-products/gallery_cotton_wool_1791628193320.jpg",
      description: "High-bulk bleached cotton wool for general clinic hygiene and patient care."
    },
    {
      id: 20,
      name: "Bulk Hospital Cotton Wool (1kg Pack)",
      category: "Absorbent Cotton Rolls",
      price: 490,
      imageUrl: "assets/cotton-products/gallery_cotton_wool_1791628193320.jpg",
      description: "Institutional jumbo pack of absorbent cotton wool for hospital surgical departments."
    },

    // 3. Cotton Balls & Pre-Cut Pads
    {
      id: 21,
      name: "Sterile Absorbent Cotton Balls (100 Pcs)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 80,
      imageUrl: "assets/cotton-products/gallery_cotton_balls_1791628235697.jpg",
      description: "Uniform weight pure cotton balls, EO sterilized for antiseptic skin preparation."
    },
    {
      id: 22,
      name: "Clinic Cotton Balls Dispensary Pack (500 Pcs)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 160,
      imageUrl: "assets/cotton-products/gallery_cotton_balls_1791628235697.jpg",
      description: "Soft fluffy pure white cotton balls for routine medical clean-up and dispensary use."
    },
    {
      id: 23,
      name: "Sterile Pre-Cut Cotton Eye Pads (50 Pcs)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 220,
      imageUrl: "assets/cotton-products/cotton-eye-pads.jpg",
      description: "Ergonomic oval-shaped absorbent cotton eye dressings with sealed edges."
    },
    {
      id: 24,
      name: "Medical Wound Cleansing Rounds (80 Pcs)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 95,
      imageUrl: "assets/cotton-products/cotton-eye-pads.jpg",
      description: "Stitched-edge dual-sided pure cotton pads for dermatology and topical disinfectant swab application."
    },
    {
      id: 25,
      name: "Dental Cotton Pellets Dispenser (3000 Pcs)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 275,
      imageUrl: "assets/cotton-products/gallery_dental_rolls_1791628249725.jpg",
      description: "Miniature pre-rolled cotton pellets for endodontic cavity drying and medicament application."
    },
    {
      id: 26,
      name: "Antiseptic Skin Scrub Cotton Balls (50 Pouches)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 190,
      imageUrl: "assets/cotton-products/gallery_cotton_balls_1791628235697.jpg",
      description: "Dense medical grade cotton balls in individual blister packs for surgical aseptic scrub."
    },
    {
      id: 27,
      name: "Post-Op Heavy Cotton Dressing Pad (20 Pcs)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 240,
      imageUrl: "assets/cotton-products/cotton-eye-pads.jpg",
      description: "Highly absorbent sterile cotton fluff pad enclosed in soft non-woven cover."
    },
    {
      id: 28,
      name: "Hemostatic Pure Cotton Pellets (100 Pcs)",
      category: "Cotton Balls & Pre-Cut Pads",
      price: 310,
      imageUrl: "assets/cotton-products/gallery_dental_rolls_1791628249725.jpg",
      description: "Fast-clotting sterile cotton pellets for minor surgical and dental bleeding control."
    },

    // 4. Surgical Cotton & Gauze
    {
      id: 29,
      name: "Sterile Gauze Swabs 10x10cm (12-Ply, 100 Pcs)",
      category: "Surgical Cotton & Gauze",
      price: 195,
      imageUrl: "assets/cotton-products/gallery_gauze_swabs_1791628221329.jpg",
      description: "100% woven medical cotton gauze sponges with tucked-in edges to prevent loose threads."
    },
    {
      id: 30,
      name: "Hospital Cotton Gauze Than Roll (100m)",
      category: "Surgical Cotton & Gauze",
      price: 850,
      imageUrl: "assets/cotton-products/gallery_gauze_swabs_1791628221329.jpg",
      description: "Hospital standard bleached white cotton gauze fabric for custom surgical dressings."
    },
    {
      id: 31,
      name: "Cotton Crepe Bandage (10cm x 4m)",
      category: "Surgical Cotton & Gauze",
      price: 85,
      imageUrl: "assets/cotton-products/cotton-crepe-bandage.jpg",
      description: "Heavy-duty pure woven cotton elastic support bandage with finished edges."
    },
    {
      id: 32,
      name: "Cotton Crepe Bandage (15cm x 4m)",
      category: "Surgical Cotton & Gauze",
      price: 110,
      imageUrl: "assets/cotton-products/cotton-crepe-bandage.jpg",
      description: "Wide cotton compression bandage providing optimal joint support and post-trauma care."
    },
    {
      id: 33,
      name: "X-Ray Detectable Cotton Sponges (50 Pcs)",
      category: "Surgical Cotton & Gauze",
      price: 320,
      imageUrl: "assets/cotton-products/gallery_gauze_swabs_1791628221329.jpg",
      description: "Radio-opaque barium sulfate thread embedded in surgical cotton gauze for OT safety."
    },
    {
      id: 34,
      name: "Laparotomy Abdominal Cotton Swab (30x30cm)",
      category: "Surgical Cotton & Gauze",
      price: 420,
      imageUrl: "assets/cotton-products/gallery_gauze_swabs_1791628221329.jpg",
      description: "Pre-washed 100% cotton abdominal swab with blue loop for deep surgical cavity absorbency."
    },
    {
      id: 35,
      name: "Rolled Cotton Gauze Bandages (Pack of 12)",
      category: "Surgical Cotton & Gauze",
      price: 140,
      imageUrl: "assets/cotton-products/cotton-crepe-bandage.jpg",
      description: "Individually wrapped pure cotton roller bandages for primary wound dressing retention."
    },
    {
      id: 36,
      name: "Cotton Tubular Stockinette (10cm x 20m)",
      category: "Surgical Cotton & Gauze",
      price: 380,
      imageUrl: "assets/cotton-products/cotton-crepe-bandage.jpg",
      description: "Seamless 100% cotton knit tubular bandage for under-cast protection and skin coverage."
    }
  ];

  private categories: Category[] = [
    { name: 'Medical Earbuds & Swabs' },
    { name: 'Absorbent Cotton Rolls' },
    { name: 'Cotton Balls & Pre-Cut Pads' },
    { name: 'Surgical Cotton & Gauze' }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getCategories(): Category[] {
    return this.categories;
  }

  sortProductsByPrice(order: 'asc' | 'desc'): Product[] {
    return this.products.sort((a, b) => {
      if (order === 'asc') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });
  }

  filterProductsByCategory(category: string): Product[] {
    if (!category || category === 'All Products' || category.toLowerCase() === 'all') {
      return this.products;
    }
    return this.products.filter(product => product.category.toLowerCase() === category.toLowerCase());
  }
}

