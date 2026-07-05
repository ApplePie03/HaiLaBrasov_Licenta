const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    name: {
      required: true,
      type: String,
      minLength: 3,
      trim: true,
    },

    email: {
      required: true,
      unique: true,
      type: String,
      lowercase: true,
      trim: true,
    },

    password: {
      required: true,
      type: String,
    },

    role: {
      type: String,
      enum: ["Organizator", "Turist"],
      default: "Turist",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

userSchema.post("save", function () {
  console.log("Utilizatorul a fost salvat in baza de date");
});

module.exports = User;
