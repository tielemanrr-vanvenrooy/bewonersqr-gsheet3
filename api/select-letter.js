// Node.js API demo content only
module.exports = async (req, res) => {
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ ok:true, mode:'demo' }));
};