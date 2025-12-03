const userSchema = require('../model/userModel');
const bcrypt = require('bcrypt');
const saltround = 10;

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


const loadLogin = (req, res) => {
    const message = req.query.message;
    res.render('user/login', {message});
}

const logIn = async (req, res) => {
    try {
        const {username, password} = req.body;
        const user = await userSchema.findOne({username});
        if(!user) return res.redirect('login?message=User does not exist');

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.redirect('login?message=Incorrect password');
        const useremail = await userSchema.findOne({username})
        req.session.user = true;
        req.session.username = username;
        req.session.email = useremail.email;

        res.render('user/userHome', { username: req.session.username, email : req.session.email });
    } catch (error) {
        res.redirect('login?message=Something Went Wrong');
    }
    
}



const loadSignUp = (req, res) => {
    res.render('user/signUp')
}

const loadHome = (req, res) => {
    res.render('user/userHome', {username: req.session.username, email: req.session.email});
}

const logout = (req, res) => {
    req.session.user = null;
    res.redirect('login?message=Logged Out');
}




module.exports = {
    loadLogin,
    loadSignUp,
    logIn,
    loadHome,
    logout,
};