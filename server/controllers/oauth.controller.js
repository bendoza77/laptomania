const axios = require('axios');
const User = require('../models/user.model');
const { createSendToken } = require('./auth.controller');
const AppError = require('../utils/AppError');

const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_USERINFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo";

const sendTokenAndRedirect = (user, message, statusCode, res) => {
    const isProd = proccess.env.NODE_ENV === "production";
    const token = user.signToken();
    res.cookie("ls", token, {
        maxAge: ms(process.env.JWT_EXPIRE),
        httpOnly: true,
        secure: process.env.NODE_ENV !== "dev",
        sameSite: process.env.NODE_ENV === "prod" ? "none" : "Lax"
    })

    res.redirect(`${process.env.CLIENT_URL}/products`);
}

const getGoogleAuthUrl = (req, res) => {
    const params = new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        response_type: "code",
        scope: "openid email profile",
        access_type: "offline",
        prompt: "consent",
    });


    res.redirect(`${GOOGLE_AUTH_URL}?${params.toString()}`);
}

const googleCallback = async (req, res) => {
    try {
        const { code } = req.query;

        const tokenResponse = await axios.post(
            GOOGLE_TOKEN_URL,
            new URLSearchParams({
                code,
                client_id: process.env.GOOGLE_CLIENT_ID,
                client_secret: process.env.GOOGLE_CLIENT_SECRET,
                redirect_uri: process.env.GOOGLE_REDIRECT_URI,
                grant_type: "authorization_code"
            }),
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );


        const { access_token } = tokenResponse.data; 

        const userInfo = await axios.get(GOOGLE_USERINFO_URL, {
            headers: {
                Authorization: `Bearer ${access_token}`
            }
        });

        const { email, name, picture, sub, email_verified } = userInfo.data;

        if (email_verified) {
            return next(new AppError("email not verified", 400));
        }

        const user = await User.findOne({provider: "google", providerId: sub});

        if (!user) {
            console.log("hello world");
            const newUser = await User.create({
                name,
                email,
                picture,
                provider: "google",
                providerId: sub
            })

            sendTokenAndRedirect(newUser, "User created successfully", 201, res);
        }

        sendTokenAndRedirect(user, "User login succassefuly", 200, res)
        
    } catch(err) {
        console.log(err);
    }
};

module.exports = {googleCallback, getGoogleAuthUrl};