import jwt from 'jsonwebtoken'


const authMiddleware = (req,res,next)=>{
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(401).send({error:'auth header required'});
    }
    const token = authHeader.split(' ')[1];
    if(!token) return res.status(401).send({error:'token required'});

    try{
        const user = jwt.verify(token, process.env.SECRET);
        req.user = user;
        next();

    }catch(err){
        console.log('token is invalid');
    }
}
export default authMiddleware;