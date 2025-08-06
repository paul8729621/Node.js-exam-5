require('dotenv').config();

const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

const kakaoClientId = process.env.KAKAO_CLIENT_ID;
const naverClientId = process.env.NAVER_CLIENT_ID;
const redirectURI = process.env.REDIRECT_URI;
const port = process.env.PORT || 3000;

app.use(cors({
    origin: ['http://localhost:5500', 'http://1.230.89.95:5500'],
    methods: ['OPTIONS', 'POST', 'DELETE'],
}));

app.use(express.json());

app.post('/kakao/login', (req, res) => {
    const authorizationCode = req.body.authorizationCode;

    axios.post('https://kauth.kakao.com/oauth/token', 
        {
            grant_type: 'authorization_code',
            client_id: kakaoClientId,
            redirect_uri: redirectURI,
            code: authorizationCode
        },
        {
            headers: {
                'Content-type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        }
    )
    .then(response => {
        console.log(response.data);
        res.status(200).json(response.data);
    })
    .catch(error => {
        console.error('카카오 로그인 실패:', error.response?.data || error.message);
        res.status(500).json({ error: '카카오 로그인 실패' });
    });
});

app.listen(port, () => console.log(`서버 열림! 포트: ${port}`));