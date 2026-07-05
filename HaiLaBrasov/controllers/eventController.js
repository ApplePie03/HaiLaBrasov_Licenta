const Event = require("../models/Event");
const Review = require("../models/Review");

const createEvent = async (req, res) => {
  const { name, description, category, date, images, eventLocation } = req.body;

  if (req.user.role !== "Organizator")
    return res
      .status(403)
      .json({ message: "Acces interzis, nu esti organizator" });

  if (!name || !description || !date || !eventLocation)
    return res
      .status(400)
      .json({ message: "Furnizati toate datele necesare!" });

  try {
    const event = await Event.create({
      name,
      description,
      category: category || [],
      date,
      images: images || [],
      eventLocation,
      organizer: req.user._id,
    });

    res.status(201).json({ event });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const getEvents = async (req, res) => {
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
      query.category = category;
    }

    const events = await Event.find(query);
    return res.status(200).json(events);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const getEventById = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);
    const reviews = await Review.find({ parentId: eventId }).populate(
      "userId",
      "name"
    );

    if (!event) {
      return res.status(404).json({ message: "Evenimentul nu exista" });
    }

    return res.status(200).json({ event, reviews });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const updateEvent = async (req, res) => {
  try {
    const user = req.user;
    const eventId = req.params.id;
    const searchedEvent = await Event.findById(eventId);

    if (!searchedEvent)
      return res.status(404).json({ message: "Evenimentul nu exista" });

    if (user.role !== "Organizator")
      return res.status(403).json({
        message: "Nu aveti permisiunile necesare pentru a modifica acest event",
      });

    if (user._id.toString() !== searchedEvent.organizer.toString())
      return res
        .status(403)
        .json({ message: "Acest eveniment nu va apartine" });

    const updatedEvent = await Event.findByIdAndUpdate(eventId, req.body, {
      new: true,
      runValidators: true,
    });
    return res.status(200).json(updatedEvent);
  } catch (e) {
    res.status(400).json({ message: `${e.message}` });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const user = req.user;
    const eventId = req.params.id;
    const searchedEvent = await Event.findById(eventId);

    if (!searchedEvent)
      return res.status(404).json({ message: "Evenimentul nu exista" });

    if (
      user.role !== "Organizator" ||
      user._id.toString() !== searchedEvent.organizer.toString()
    )
      return res.status(403).json({ message: "Acces interzis" });

    await Review.deleteMany({ parentId: eventId });
    await Event.findByIdAndDelete(eventId);

    res.status(200).json({ message: "Stergere cu succes" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
