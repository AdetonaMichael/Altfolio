import Investment from '../models/Investment.js';


export const getInvestments = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'viewer') {
      query = { owners: req.user.id };
    }

    const investments = await Investment.find(query)
      .populate('owners', 'name email')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: investments.length,
      data: investments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getInvestment = async (req, res) => {
  try {
    const investment = await Investment.findById(req.params.id)
      .populate('owners', 'name email')
      .populate('createdBy', 'name email');

    if (!investment) {
      return res.status(404).json({
        success: false,
        message: 'Investment not found',
      });
    }

    const isOwner = investment.owners.some(owner => owner._id.toString() === req.user.id);
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this investment',
      });
    }

    res.status(200).json({
      success: true,
      data: investment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const createInvestment = async (req, res) => {
  try {
    const { assetName, assetType, investedAmount, investmentDate, currentValue, description, owners } = req.body;

    if (!assetName || !assetType || investedAmount === undefined || !investmentDate || currentValue === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    let ownersList = [req.user.id];
    
    if (owners && Array.isArray(owners)) {
      ownersList = [...new Set([req.user.id, ...owners])]; 
    }

    const investment = await Investment.create({
      assetName,
      assetType,
      investedAmount,
      investmentDate,
      currentValue,
      description,
      owners: ownersList,
      createdBy: req.user.id,
    });

    const populatedInvestment = await Investment.findById(investment._id)
      .populate('owners', 'name email')
      .populate('createdBy', 'name email');

    res.status(201).json({
      success: true,
      data: populatedInvestment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


export const updateInvestment = async (req, res) => {
  try {
    let investment = await Investment.findById(req.params.id);

    if (!investment) {
      return res.status(404).json({
        success: false,
        message: 'Investment not found',
      });
    }

    const isCreator = investment.createdBy.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isCreator && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this investment',
      });
    }


    const { assetName, assetType, investedAmount, investmentDate, currentValue, description, owners } = req.body;

    if (assetName !== undefined) investment.assetName = assetName;
    if (assetType !== undefined) investment.assetType = assetType;
    if (investedAmount !== undefined) investment.investedAmount = investedAmount;
    if (investmentDate !== undefined) investment.investmentDate = investmentDate;
    if (currentValue !== undefined) investment.currentValue = currentValue;
    if (description !== undefined) investment.description = description;
    if (owners !== undefined && Array.isArray(owners)) {
      investment.owners = [...new Set([req.user.id, ...owners])];
    }

    investment = await investment.save();

    const populatedInvestment = await Investment.findById(investment._id)
      .populate('owners', 'name email')
      .populate('createdBy', 'name email');

    res.status(200).json({
      success: true,
      data: populatedInvestment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


export const deleteInvestment = async (req, res) => {
  try {
    const investment = await Investment.findById(req.params.id);

    if (!investment) {
      return res.status(404).json({
        success: false,
        message: 'Investment not found',
      });
    }

    const isCreator = investment.createdBy.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isCreator && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this investment',
      });
    }

    await Investment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Investment deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getStats = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'viewer') {
      query = { owners: req.user.id };
    }

    const investments = await Investment.find(query);

    if (investments.length === 0) {
      return res.status(200).json({
        success: true,
        data: {
          totalInvested: 0,
          totalCurrentValue: 0,
          totalReturn: 0,
          returnPercentage: 0,
          numberOfInvestments: 0,
          byAssetType: {},
        },
      });
    }

    const totalInvested = investments.reduce((sum, inv) => sum + inv.investedAmount, 0);
    const totalCurrentValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
    const totalReturn = totalCurrentValue - totalInvested;
    const returnPercentage = (totalReturn / totalInvested) * 100;


    const byAssetType = investments.reduce((acc, inv) => {
      if (!acc[inv.assetType]) {
        acc[inv.assetType] = {
          count: 0,
          invested: 0,
          currentValue: 0,
        };
      }
      acc[inv.assetType].count += 1;
      acc[inv.assetType].invested += inv.investedAmount;
      acc[inv.assetType].currentValue += inv.currentValue;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: {
        totalInvested,
        totalCurrentValue,
        totalReturn,
        returnPercentage: returnPercentage.toFixed(2),
        numberOfInvestments: investments.length,
        byAssetType,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
