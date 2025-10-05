module.exports = function validateOrder(req, res, next){
  const { firstName, lastName, address } = req.body;
  if (!firstName || !lastName || !address) return res.status(400).json({ error: 'firstName, lastName and address are required' });
  next();
};
