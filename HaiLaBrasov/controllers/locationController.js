const Location = require("../models/Location");
const Review = require("../models/Review");

// const getLocations = async (req, res) => {
//   const locations = await Location.find({});
//   return res.status(200).json(locations);
// };

const getLocations = async (req, res) => {
  try {
    let { name, category } = req.query;
    let query = {};

    if (name) {
      const diacriticsPattern = name
        .replace(/a/g, "[aăâ]")
        .replace(/s/g, "[sș]")
        .replace(/t/g, "[tț]")
        .replace(/i/g, "[iî]")
        .replace(/A/g, "[AĂÂ]")
        .replace(/S/g, "[SȘ]")
        .replace(/T/g, "[TȚ]")
        .replace(/I/g, "[IÎ]");

      query.name = { $regex: diacriticsPattern, $options: "i" };
    }

    if (category) {
      const categoryPattern = category
        .replace(/a/g, "[aăâ]")
        .replace(/s/g, "[sș]")
        .replace(/t/g, "[tț]")
        .replace(/i/g, "[iî]")
        .replace(/A/g, "[AĂÂ]")
        .replace(/S/g, "[SȘ]")
        .replace(/T/g, "[TȚ]")
        .replace(/I/g, "[IÎ]");

      query.category = { $regex: `^${categoryPattern}$`, $options: "i" };
    }

    const locations = await Location.find(query);
    return res.status(200).json(locations);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

const getSpecificLocation = async (req, res) => {
  const locationId = req.params.id;
  const location = await Location.findById(locationId);
  const reviews = await Review.find({ parentId: locationId })
    .populate("userId", "name")
    .sort({ createdAt: -1 });

  if (!location)
    return res
      .status(404)
      .send("Aceasta locatie nu exista/nu se afla in baza de date");
  return res.status(200).json({ location, reviews });
};

module.exports = { getLocations, getSpecificLocation };
