const  managerOnly=(req,res,next)=>{
    if(req.user.role!=='manager'){
return res.status(403).json('only manager can access')
    }
    next()
}

const employeeOnly=(req,res,next)=>{
    if(req.user.role!=='employee'){
        return res.status(403).json('only employee can access this')
    }
    next()
}

module.exports={managerOnly,employeeOnly}