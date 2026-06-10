exports.getRecommendations = async (req, res) => {
  try {
    const recommendations = [
      {
        product: "Wireless Mouse",
        score: 0.95,
      },
      {
        product: "Gaming Keyboard",
        score: 0.91,
      },
      {
        product: "USB-C Hub",
        score: 0.88,
      },
    ];

    res.status(200).json(recommendations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};