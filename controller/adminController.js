const { json } = require('express');
const adminSchema = require('../model/adminModel');
const userSchema = require('../model/userModel');
const bcrypt = require('bcrypt');
const {ObjectId} = require('mongodb');

const loadLogin = (req, res) => {
    const message = req.query.message;
    res.render('admin/login', {message});
};

const logIn = async (req, res) => {
    try {
        const {adminName, password} = req.body;
        const admin = await adminSchema.findOne({adminName});
        if(!admin) return res.redirect('login?message=Invalid Name Entered');
        
        const isMatch = await bcrypt.compare(password, admin.password);
        if(!isMatch) return res.redirect('login?message=Invalid password');

        req.session.admin = true;

        res.redirect('dashboard');

    } catch (error) {
        res.send(error);
    }
};

const loadDashboard = async (req, res) => {
    try {
        const admin = req.session.admin;
        
        if(!admin) return res.redirect('login')
        const users = await userSchema.find();
        const message = req.session.message;
        req.session.message = null;
        res.render('admin/dashboard',{users, message});


    } catch (error) {
        res.send(error);
    }
}

const editUser = async (req, res) => {
    try {
        const {id, username, email, password} = req.body;
        if(password){
            const hashedPassword = await bcrypt.hash(password, 10);
            await userSchema.findOneAndUpdate({_id: id},{$set: {username, email, password: hashedPassword}})
        }else{
        await userSchema.findOneAndUpdate({_id: id},{$set: {username, email}})
        }
        req.session.message = 'User Updated Successfully';
        res.redirect('dashboard');

    } catch (error) {
        res.send(error);
    }    
}

const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await userSchema.findByIdAndDelete( id);
        
        if (!user) {
            return res.send('User Not Found');
        }
        res.send('User Deleted Successfully');

    } catch (error) {
        console.log('Something went wrong:', error);
        res.send('Internal Server Error');
    }
}

const addUser = async (req, res) => {
    try {
        const {username, email, password} = req.body;
        const user = await userSchema.findOne({username});
        if(user) res.redirect('dashboard?message=Username already exists');
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userSchema({
            username,
            email,
            password: hashedPassword
        });
        await newUser.save();
        req.session.message = 'User created Successfully';
        res.redirect('dashboard');

    } catch (error) {
        res.send(error);
    }
    
}

const searchUser = async (req, res)=> {
    const data = await userSchema.find({username: {$regex: req.body.searchData} });
    if(data.length != 0){
        res.render('admin/dashboard', {users: data})        
      }else{
        req.session.message = 'User not found';
        res.redirect('dashboard');
        }
}

const logout = (req, res) => {
    req.session.admin = null;
    res.redirect('login?message=Logged Out');
}

module.exports = {
    loadLogin,
    logIn,
    loadDashboard,
    editUser,
    deleteUser,
    addUser,
    searchUser,
    logout
}