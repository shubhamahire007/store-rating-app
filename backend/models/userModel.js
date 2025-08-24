const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your name.'],
      minlength: [20, 'Name must be at least 20 characters long.'],
      maxlength: [60, 'Name must not be more than 60 characters long.'],
    },
    email: {
      type: String,
      required: [true, 'Please provide your email.'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address.',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password.'],
      minlength: 8, 
      select: false, 
    },
    address: {
      type: String,
      required: [true, 'Please provide an address.'],
      maxlength: [400, 'Address must not be more than 400 characters long.'],
    },
    role: {
      type: String,
      enum: ['SYSTEM_ADMIN', 'NORMAL_USER', 'STORE_OWNER'],
      default: 'NORMAL_USER',
    },
  },
  {
    timestamps: true,
  }
);


userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);

  next();
});

module.exports = mongoose.model('User', userSchema);