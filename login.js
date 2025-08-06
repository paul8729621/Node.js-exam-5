const kakaoLoginButton = document.querySelector('#kakao')
const naverLoginButton = document.querySelector('#naver')
const userImage = document.querySelector('img')
const userName = document.querySelector('#user_name')
const logoutButton = document.querySelector('#logout_button')

const kakaoClientId = '56cfc2afb21dac1e5df518d2c0e612b4'
const redirectURI = 'http://1.230.89.95:5500'
let kakaoAccessToken = ''

const naverClientID = 'LmqDiu1xCdaQ6qeLB5DM'
const naverClientSecert = 'XjmyCjvAc8'
const naverSecret = 'it_is_me'
let naverAccessToken = ''

kakaoLoginButton.onclick = () => {
    location.href= `https://kauth.kakao.com/oauth/authorize?client_id=${kakaoClientId}
    &redirect_uri=${redirectURI}&response_type=code`
}

window.onload = () => {
    const url = new URL(location.href)
    const urlParams = url.searchParams
    const authorizationCode = urlParams.get('code')

    axios.post('http://localhost:3000/kakao/login', {
        authorizationCode
    })
}

naverLoginButton.onclick = () => {
    location.href = `https://nid.naver.com/oauth2.0/authorize?client_id=${naverClientID}&response_type=code&redirect_uri=${redirectURI}&state=${naverSecret}`
}