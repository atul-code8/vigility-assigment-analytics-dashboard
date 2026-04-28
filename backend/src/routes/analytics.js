const express = require('express');
const { Op, fn, col } = require('sequelize');
const FeatureClick = require('../models/FeatureClick');
const User = require('../models/User');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { dateStart, dateEnd, ageGroup, gender } = req.query;

    const whereClause = {};
    const userWhereClause = {};

    if (dateStart && dateEnd) {
      whereClause.timestamp = {
        [Op.between]: [new Date(dateStart), new Date(dateEnd)]
      };
    } else if (dateStart) {
      whereClause.timestamp = { [Op.gte]: new Date(dateStart) };
    } else if (dateEnd) {
      whereClause.timestamp = { [Op.lte]: new Date(dateEnd) };
    }

    if (gender && gender !== 'All') {
      userWhereClause.gender = gender;
    }

    if (ageGroup && ageGroup !== 'All') {
      if (ageGroup === '<18') {
        userWhereClause.age = { [Op.lt]: 18 };
      } else if (ageGroup === '>40') {
        userWhereClause.age = { [Op.gt]: 40 };
      } else if (ageGroup === '18-40') {
        userWhereClause.age = { [Op.between]: [18, 40] };
      }
    }

    // Get total clicks grouped by feature name
    const totalClicks = await FeatureClick.findAll({
      where: whereClause,
      attributes: [
        ['feature_name', 'featureName'],
        [fn('COUNT', col('FeatureClick.id')), 'clickCount']
      ],
      include: [{
        model: User,
        where: userWhereClause,
        attributes: []
      }],
      group: ['feature_name'],
      raw: true
    });

    // Get daily clicks grouped by feature and date
    const clicksDaily = await FeatureClick.findAll({
      where: whereClause,
      attributes: [
        [fn('DATE', col('timestamp')), 'date'],
        ['feature_name', 'featureName'],
        [fn('COUNT', col('FeatureClick.id')), 'count']
      ],
      include: [{
        model: User,
        where: userWhereClause,
        attributes: []
      }],
      group: [fn('DATE', col('timestamp')), 'feature_name'],
      order: [[fn('DATE', col('timestamp')), 'ASC']],
      raw: true
    });

    res.json({
      totalClicks: totalClicks.map(item => ({
        featureName: item.featureName,
        clickCount: parseInt(item.clickCount, 10)
      })),
      clicksDaily: clicksDaily.map(item => ({
        date: item.date,
        featureName: item.featureName,
        count: parseInt(item.count, 10)
      }))
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
