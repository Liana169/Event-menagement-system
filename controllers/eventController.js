import Event from '../models/Event.js';
import Socket from '../services/Socket.js';

export const createEvent = async (req, res) => {
    try {
        const { title, description, date, location } = req.body;
        const imagePath = req.file ? req.file.path : null;

        const event = await Event.create({
            title,
            description,
            date,
            location,
            image: imagePath,
            creatorId: req.user.id
        });

        res.status(201).json({ message: "created", event });
    } catch (err) {
        res.status(500).json({ message: "error creating event" });
    }
};

export const registerToEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).json({ message: "Not found" });
        await event.addUser(req.user.id);

        res.json({ message: "registered" });
    } catch (err) {
        res.status(500).json({ message: "error registering event" });
    }
};

export const updateEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).json({ message: "not found event" });

        await event.update(req.body);

        Socket.emitToAll('event_updated', {
            text: `Event updated successfully: ${event.title}`
        });

        res.json({ message: "updated" });
    } catch (err) {
        res.status(500).json({ message: "update error" });
    }
};

export const getEvents = async (req, res) => {
    try {
        const events = await Event.findAll();
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: "error getting events" });
    }
};