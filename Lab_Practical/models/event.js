const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema({
  eventName: { type: String, unique: true },
  location: String,
  eventDate: Date,
  description: String,
  maxParticipants: Number
});


const Event = mongoose.model('Event', eventSchema);
module.exports = Event;