const { signUp } = require("../controller/userController");

const checkSession = (req, res, next) => {
    if(req.session.user){
        next();
    }else{
        res.redirect('login');
    }
}

const isLogin = (req, res, next) => {
    if(req.session.user){
        res.redirect('home');
    }else{
        next();
    }
}

const signUpMidd = async (req, res, next) => {
    try{
        const {username, email, password} = req.body;
        const user = await userSchema.findOne({username});
        if(user){
             return res.redirect('login?message=Name already exists');

        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userSchema({
            username,
            email,
            password: hashedPassword
        })
        
        await newUser.save();
        res.redirect('login?message=User created Successfully');
    }catch(error){
        res.redirect('login?message=Something Went Wrong');
    }

}

module.exports = {
    checkSession,
    isLogin,
    signUpMidd
}


// const signUp = async (req, res) => {
//     try{
//         const {username, email, password} = req.body;
        
//         const user = await userSchema.findOne({username});        
//         if(user) return res.redirect('login?message=Name already exists');

//         const hashedPassword = await bcrypt.hash(password, saltround);

//         const newUser = new userSchema({
//             username,
//             email,
//             password: hashedPassword
//         })

//         await newUser.save();
//         res.redirect('login?message=User created Successfully');

//     }catch(error){
//         res.redirect('login?message=Something Went Wrong');
//     }
// }