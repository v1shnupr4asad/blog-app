const jwt=require('jsonwebtoken')

function authenticateToken(req, res, next) {
    const token = req.body.token;
    try {
        const decoded = jwt.verify(token, "123random");
        req.username = decoded.username;
        next();
    } catch(err) {
        res.status(401).send({ error: "Invalid token" });
    }
}

module.exports={
    authenticateToken
}