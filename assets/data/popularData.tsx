const popularData = [
  {
    id: "1",
    image: require("../images/pizza1.png"), 
    title: "Primavera Pizza",
    weight: "540 g",
    rating: "5.0",
    ingredients: [
      {
        id: "1",
        name: "ham",
        image: require("../images/ham.png"),
      },
      {
        id: "2",
        name: "tomato", 
        image: require("../images/tomato.png"),
      },
      {
        id: "3",
        name: "cheese",
        image: require("../images/cheese.png"),
      },
      {
        id: "4",
        name: "garlic",
        image: require("../images/garlic.png"),
      },
    ],
  },
  {
    id: "2",
    image: require("../images/pizza2.png"), 
    title: "Vegetarian Pizza",
    weight: "450 g",
    rating: "4.8",
  },
  {
    id: "3",
    image: require("../images/pizza3.png"), 
    title: "Pepperoni Pizza",
    weight: "450 g",
    rating: "4.0",
  },

];
export default popularData;