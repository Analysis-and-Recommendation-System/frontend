import request from '../utils/request'

export const login = (username: string, password: string) => {
  return request({
    url: '/user/login',
    method: 'post',
    params: { username, password }
  })
}

export const register = (username: string, password: string, nickname: string, email: string) => {
  return request({
    url: '/user/register',
    method: 'post',
    params: { username, password, nickname, email }
  })
}

export const getUserInfo = () => {
  return request({
    url: '/user/userInfo',
    method: 'get'
  })
}

export const updateUser = (data: any) => {
  return request({
    url: '/user/update',
    method: 'put',
    data
  })
}

export const updateAvatar = (avatarUrl: string) => {
  return request({
    url: '/user/updateAvatar',
    method: 'patch',
    data: { avatarUrl }
  })
}

export const updatePwd = (oldPwd: string, newPwd: string, rePwd: string) => {
  return request({
    url: '/user/updatePwd',
    method: 'patch',
    data: { old_pwd: oldPwd, new_pwd: newPwd, re_pwd: rePwd }
  })
}
