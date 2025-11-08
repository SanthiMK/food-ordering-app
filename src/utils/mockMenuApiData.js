const mockMenuApiData = {
  status: true,
  message: "Restaurant Menu fetched successfully",
  data: {
    cards: [
      {},
      {},
      {
        card: {
          card: {
            info: {
              id: "123456",
              name: "Pizza Paradise",
              cloudinaryImageId: "d2ae7deef8fe5a14d8091621b6cf4fd8",
              locality: "MG Road",
              areaName: "Central District",
              costForTwo: "₹400 for two",
              costForTwoMessage: "₹400 for two",
              cuisines: ["Pizza", "Italian", "Fast Food"],
              avgRating: 4.3,
              avgRatingString: "4.3",
              totalRatingsString: "10K+ ratings",
              sla: {
                deliveryTime: 30,
                lastMileTravel: 3.5,
                lastMileTravelString: "3.5 km",
                slaString: "30 mins",
              },
            },
          },
        },
        groupedCard: {
          cardGroupMap: {
            REGULAR: {
              cards: [
                {
                  card: {
                    card: {
                      "@type":
                        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                      title: "Recommended",
                      itemCards: [
                        {
                          card: {
                            info: {
                              id: "item_001",
                              name: "Margherita Pizza",
                              category: "Pizza",
                              description:
                                "Classic delight with 100% real mozzarella cheese, fresh tomatoes, and basil",
                              imageId:
                                "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 29900,
                              defaultPrice: 29900,
                            },
                          },
                        },
                        {
                          card: {
                            info: {
                              id: "item_002",
                              name: "Pepperoni Pizza",
                              category: "Pizza",
                              description:
                                "American classic with spicy pepperoni slices and extra cheese",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 39900,
                            },
                          },
                        },
                        {
                          card: {
                            info: {
                              id: "item_003",
                              name: "Veggie Supreme",
                              category: "Pizza",
                              description:
                                "Loaded with fresh vegetables including bell peppers, onions, tomatoes, and olives",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 34900,
                              defaultPrice: 34900,
                            },
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  card: {
                    card: {
                      "@type":
                        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                      title: "Specialty Pizzas",
                      itemCards: [
                        {
                          card: {
                            info: {
                              id: "item_004",
                              name: "BBQ Chicken Pizza",
                              category: "Pizza",
                              description:
                                "Grilled chicken with tangy BBQ sauce, onions, and cheese",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 44900,
                            },
                          },
                        },
                        {
                          card: {
                            info: {
                              id: "item_005",
                              name: "Hawaiian Pizza",
                              category: "Pizza",
                              description:
                                "Tropical delight with ham, pineapple, and mozzarella cheese",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 42900,
                              defaultPrice: 42900,
                            },
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  card: {
                    card: {
                      "@type":
                        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                      title: "Beverages",
                      itemCards: [
                        {
                          card: {
                            info: {
                              id: "item_006",
                              name: "Coca Cola",
                              category: "Beverages",
                              description: "Chilled 500ml Coca Cola",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 5900,
                              defaultPrice: 5900,
                            },
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
      },
      {},
      {
        groupedCard: {
          cardGroupMap: {
            REGULAR: {
              cards: [
                {},
                {
                  card: {
                    card: {
                      "@type":
                        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                      title: "Recommended",
                      itemCards: [
                        {
                          card: {
                            info: {
                              id: "item_01",
                              name: "Margherita Pizza",
                              category: "Pizza",
                              description:
                                "Classic delight with 100% real mozzarella cheese, fresh tomatoes, and basil",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 29900,
                              defaultPrice: 29900,
                            },
                          },
                        },
                        {
                          card: {
                            info: {
                              id: "item_02",
                              name: "Pepperoni Pizza",
                              category: "Pizza",
                              description:
                                "American classic with spicy pepperoni slices and extra cheese",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 39900,
                            },
                          },
                        },
                        {
                          card: {
                            info: {
                              id: "item_03",
                              name: "Veggie Supreme",
                              category: "Pizza",
                              description:
                                "Loaded with fresh vegetables including bell peppers, onions, tomatoes, and olives",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 34900,
                              defaultPrice: 34900,
                            },
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  card: {
                    card: {
                      "@type":
                        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                      title: "Specialty Pizzas",
                      itemCards: [
                        {
                          card: {
                            info: {
                              id: "item_04",
                              name: "BBQ Chicken Pizza",
                              category: "Pizza",
                              description:
                                "Grilled chicken with tangy BBQ sauce, onions, and cheese",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 44900,
                            },
                          },
                        },
                        {
                          card: {
                            info: {
                              id: "item_05",
                              name: "Hawaiian Pizza",
                              category: "Pizza",
                              description:
                                "Tropical delight with ham, pineapple, and mozzarella cheese",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 42900,
                              defaultPrice: 42900,
                            },
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  card: {
                    card: {
                      "@type":
                        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
                      title: "Beverages",
                      itemCards: [
                        {
                          card: {
                            info: {
                              id: "item_06",
                              name: "Coca Cola",
                              category: "Beverages",
                              description: "Chilled 500ml Coca Cola",
                              imageId: "adbafbed-5ef8-4f81-b36f-8d8da0553c6d_a95c6d97-4fd1-4bf2-a09b-a3efaaa5dbd1",
                              price: 5900,
                              defaultPrice: 5900,
                            },
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
      },
    ],
  },
};

export default mockMenuApiData;
