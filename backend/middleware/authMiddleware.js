import jwt from "jsonwebtoken";
export const allowRoles=(...allowedRoles)=>{
    return (req,res,next)=>{
        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({
                message:"You dont need to acces this resource"
            });
        }
        next();
    };

};
export const verifyToken=(req,res,next)=>{
try{
    const authHeader=req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({message:"access denied ,Token required !"});
    }
    const token=authHeader.split(" ")[1];
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    req.user=decoded;
    next();

}catch(error){
return res.status(401).json({message:"invalid or expired token"});
}
};
