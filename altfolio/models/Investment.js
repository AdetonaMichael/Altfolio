import mongoose from 'mongoose';

const investmentSchema = new mongoose.Schema(
  {
    assetName: {
      type: String,
      required: [true, 'Please provide an asset name'],
      trim: true,
    },
    assetType: {
      type: String,
      enum: ['Startup', 'Crypto Fund', 'Farmland', 'Collectible', 'Other'],
      required: [true, 'Please select an asset type'],
    },
    investedAmount: {
      type: Number,
      required: [true, 'Please provide invested amount'],
      min: [0, 'Amount must be positive'],
    },
    investmentDate: {
      type: Date,
      required: [true, 'Please provide investment date'],
    },
    currentValue: {
      type: Number,
      required: [true, 'Please provide current value'],
      min: [0, 'Value must be positive'],
    },
    description: {
      type: String,
      trim: true,
    },
    owners: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
      },
    ],
    createdBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);


investmentSchema.virtual('return').get(function () {
  return this.currentValue - this.investedAmount;
});


investmentSchema.virtual('returnPercentage').get(function () {
  return ((this.currentValue - this.investedAmount) / this.investedAmount) * 100;
});

export default mongoose.model('Investment', investmentSchema);
