export interface Product {
    id: string
    name: string
    price: number
    category: string
    description: string
    image: string
    fullDescription?: string
    specs?: Record<string, string>
    features?: string[]
    colors?: string[]
    sizes?: string[]
}

export const PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Urban Graphic Tee",
        price: 55,
        category: "Shirts",
        description: "Bold graphic tee featuring contemporary street art design",
        image: "/images/p1.png",
        fullDescription: "Make a statement with our Urban Graphic Tee. Featuring a high-quality print of contemporary street art, this tee is a wearable masterpiece.",
        specs: {
            "Material": "100% Cotton",
            "Fit": "Oversized",
            "Care": "Machine Wash Cold"
        },
        features: [
            "High-quality digital print",
            "Soft combed cotton",
            "Ribbed crew neck",
            "Tagless label"
        ],
        colors: ["Black", "White"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "2",
        name: "Tech Fleece Joggers",
        price: 80,
        category: "Bottoms",
        description: "Modern joggers with tech fleece construction for warmth and style",
        image: "/images/p2.png",
        fullDescription: "The perfect blend of performance and style. Our Tech Fleece Joggers keep you warm without the bulk, featuring a sleek silhouette.",
        specs: {
            "Material": "Tech Fleece",
            "Fit": "Slim Tapered",
            "Care": "Machine Wash Cold"
        },
        features: [
            "Thermal insulation",
            "Articulated knees",
            "Zippered tech pocket",
            "Elastic cuffs"
        ],
        colors: ["Grey", "Black"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "3",
        name: "Varsity Bomber Jacket",
        price: 150,
        category: "Outerwear",
        description: "Classic varsity style bomber with premium patches and embroidery",
        image: "/images/p3.png",
        fullDescription: "A timeless classic reimagined. The Varsity Bomber Jacket features premium wool blend body and faux leather sleeves.",
        specs: {
            "Material": "Wool Blend / Faux Leather",
            "Fit": "Regular",
            "Care": "Dry Clean Only"
        },
        features: [
            "Chenille patches",
            "Quilted lining",
            "Snap button closure",
            "Striped ribbing"
        ],
        colors: ["Navy/Cream"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "4",
        name: "Signature Cap",
        price: 45,
        category: "Accessories",
        description: "Structured 6-panel cap with 3D embroidered logo",
        image: "/images/p4.png",
        fullDescription: "Top off your look with our Signature Cap. Featuring a structured crown and a pre-curved visor for the perfect fit.",
        specs: {
            "Material": "Cotton Twill",
            "Fit": "Adjustable",
            "Care": "Spot Clean"
        },
        features: [
            "3D embroidery",
            "Adjustable strapback",
            "Ventilation eyelets",
            "Moisture-wicking sweatband"
        ],
        colors: ["Black", "Red"],
        sizes: ["One Size"]
    }
]
