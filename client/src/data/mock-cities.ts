import { City } from "@/types";

export const getMockCities = (): City[] => [
  {
    id: "c1",
    name: "Mumbai",
    imageUrl: "https://pixabay.com/get/g55215157a4c9538b79bb6516a422f862d56c188b797531820e0047ac1eabd98e8c6728c2656afaaf0cb4c8c33e5c98072972903229f00da05aca7d2dff336edb_1280.jpg",
    vehiclesCount: 150
  },
  {
    id: "c2",
    name: "Delhi",
    imageUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    vehiclesCount: 200
  },
  {
    id: "c3",
    name: "Bangalore",
    imageUrl: "https://pixabay.com/get/g89433e6edd21f7bf909ebf4fe5a6cd8a13f36b201dd3b2183d6b2c9fe22cb4a31dd12278b42b28fefe8ed05017745d3c23aacc78be2a80cd571d89e90bcc45a9_1280.jpg",
    vehiclesCount: 180
  },
  {
    id: "c4",
    name: "Hyderabad",
    imageUrl: "https://pixabay.com/get/g1ca168fdc998490ee3082f2787d30b19e391be9e1822d63f3db6318293714c7bd4747c1d202801e2d87ab1ed527c12ca23992a9f581ae705432316d580cf5e09_1280.jpg",
    vehiclesCount: 120
  }
];

export default getMockCities;
